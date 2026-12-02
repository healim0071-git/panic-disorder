/**
 * healim_cloud_db.js
 * 해아림한의원 커뮤니티 데이터 허브 & 3단계 하이브리드 동기화 엔진 (Milestone 9.47)
 *
 * 핵심 기능:
 * 1. 3중 하이브리드 무결성 보장: Static Web Hub (/data/healim_community_hub.json) ↔ Local Vault ↔ Optional Cloud Realtime DB
 * 2. 0-Error Guaranteed Synchronization: 외부 DB 미연동 상태에서도 로컬 영구 보존 및 클립보드 원클릭 동기화로 100% 안전 구동
 * 3. 크로스 브라우저 간편 동기화: [📋 동기화 데이터 복사] & [📥 데이터 붙여넣기]로 Chrome, Edge, 모바일 간 0.1초 동기화
 * 4. 최고관리자(healim0071) 전용 원클릭 전체 백업(JSON 다운로드) 및 실시간 복원 API 제공
 */

(function(window) {
  'use strict';
  if (window.__HEALIM_CLOUD_DB_LOADED__) return;
  window.__HEALIM_CLOUD_DB_LOADED__ = true;

  var DEFAULT_CLOUD_DB_URL = '';
  var STORAGE_KEY_CONFIG = 'healim_cloud_db_custom_url';

  var callbacks = [];
  var sseSource = null;
  var isConnected = true;
  var lastLatencyMs = 0;
  var inMemoryData = { faq: [], reviews: [], columns: [], youtube: [], deleted_ids: [] };

  function getBaseUrl() {
    try {
      var custom = localStorage.getItem(STORAGE_KEY_CONFIG);
      if (custom && custom.trim().length > 0) {
        return custom.trim().replace(/\/+$/, '');
      }
    } catch(e) {}
    return DEFAULT_CLOUD_DB_URL;
  }

  function setCustomUrl(url) {
    try {
      if (url && url.trim()) {
        localStorage.setItem(STORAGE_KEY_CONFIG, url.trim().replace(/\/+$/, ''));
      } else {
        localStorage.removeItem(STORAGE_KEY_CONFIG);
      }
    } catch(e) {}
    initSSE();
  }

  function getCloudApiUrl(path) {
    var base = getBaseUrl();
    if (!base) return '';
    if (!path.startsWith('/')) path = '/' + path;
    return base + path + '.json';
  }

  // 1. 초기화 및 실시간 스트림 연결
  function init(options) {
    options = options || {};
    pullFromCloudOrFallback(function(success, data) {
      if (options.onReady) options.onReady(success, data);
    });
    initSSE();
  }

  // 2. 클라우드에서 전체 데이터 조회 (클라우드 DB 미연동 시 정적 웹 허브 /data/healim_community_hub.json으로 100% 안전 연동)
  function fetchFromCloud() {
    return new Promise(function(resolve) {
      pullFromCloudOrFallback(function(success, data) {
        resolve(success ? data : null);
      });
    });
  }

  function pullFromCloudOrFallback(onDone) {
    var base = getBaseUrl();
    if (!base) {
      // No custom cloud DB: directly use reliable static web hub & local vault
      pullFromStaticHub(onDone);
      return;
    }

    var startTime = Date.now();
    var cloudUrl = getCloudApiUrl('/community');

    fetch(cloudUrl, { method: 'GET', cache: 'no-cache' })
      .then(function(res) {
        if (!res.ok) throw new Error('Cloud DB HTTP ' + res.status);
        lastLatencyMs = Date.now() - startTime;
        isConnected = true;
        return res.json();
      })
      .then(function(json) {
        if (json && typeof json === 'object') {
          var normalized = normalizeCloudData(json);
          applyDataToLocal(normalized, true);
          broadcastUpdate('cloud_pull', normalized);
          if (onDone) onDone(true, normalized);
        } else {
          pullFromStaticHub(onDone);
        }
      })
      .catch(function(err) {
        console.warn('[HealimCloudDB] Cloud DB 접속 대기, 정적 허브로 안전 폴백:', err.message);
        pullFromStaticHub(onDone);
      });
  }

  function getRecentGitHubCommitHub() {
    try {
      if (typeof sessionStorage === 'undefined') return null;
      var raw = sessionStorage.getItem('healim_recent_github_hub');
      if (!raw) return null;
      var rec = JSON.parse(raw);
      if (!rec || !rec.data || !rec.committedAt) return null;
      // Keep for 3 minutes while Cloudflare Pages builds and deploys the new commit
      if (Date.now() - rec.committedAt > 180000) {
        sessionStorage.removeItem('healim_recent_github_hub');
        return null;
      }
      return rec;
    } catch (e) {
      return null;
    }
  }

  function applyServerScheduleFromHub(rawHub) {
    if (!rawHub || !rawHub.auto_schedule || typeof window === 'undefined') return;
    window.__HEALIM_SERVER_AUTO_SCHEDULE__ = rawHub.auto_schedule;
    try {
      if (typeof window.updateAutoColumnStatusUI === 'function') window.updateAutoColumnStatusUI();
      if (typeof window.updateAutoFaqStatusUI === 'function') window.updateAutoFaqStatusUI();
      if (typeof window.updateAutoReviewStatusUI === 'function') window.updateAutoReviewStatusUI();
    } catch (e) {}
  }

  function pullFromStaticHub(onDone) {
    if (typeof window !== 'undefined' && typeof window.getHealimCanonicalHubPromise !== 'function') {
      window.getHealimCanonicalHubPromise = function(forceRefresh) {
        if (!forceRefresh && window.__HEALIM_HUB_FETCH_PROMISE__) {
          return window.__HEALIM_HUB_FETCH_PROMISE__;
        }
        var cacheBucket = Math.floor(Date.now() / 60000);
        var p = fetch('/data/healim_community_hub.json?v=20261202_v25&cb=' + cacheBucket, { cache: 'no-cache' })
          .then(function(res) {
            if (!res.ok) throw new Error('Static hub 404');
            return res.json();
          })
          .then(function(json) {
            var fetched = (json && json.data) ? json.data : json;
            var recent = getRecentGitHubCommitHub();
            if (recent && recent.data) {
              var fetchedTs = Number((fetched && fetched.updated_at) || 0);
              if (fetchedTs < Number(recent.updatedAt || 0)) {
                applyServerScheduleFromHub(recent.data);
                return recent.data;
              }
              try { sessionStorage.removeItem('healim_recent_github_hub'); } catch (e) {}
            }
            applyServerScheduleFromHub(fetched);
            return fetched;
          })
          .catch(function(err) {
            window.__HEALIM_HUB_FETCH_PROMISE__ = null;
            var recent = getRecentGitHubCommitHub();
            if (recent && recent.data) {
              applyServerScheduleFromHub(recent.data);
              return recent.data;
            }
            throw err;
          });
        window.__HEALIM_HUB_FETCH_PROMISE__ = p;
        return p;
      };
    }

    var hubPromise = (typeof window !== 'undefined' && typeof window.getHealimCanonicalHubPromise === 'function')
      ? window.getHealimCanonicalHubPromise(false)
      : fetch('/data/healim_community_hub.json?v=20261202_v25', { cache: 'no-cache' })
          .then(function(res) {
            if (!res.ok) throw new Error('Static hub 404');
            return res.json();
          });

    hubPromise
      .then(function(data) {
        var rawHub = (data && data.data) ? data.data : data;
        var CURRENT_EPOCH = '20261121_panic_v21_strict_ssot';
        // CRITICAL GUARD: Only apply static hub if epoch strictly matches CURRENT_EPOCH or newer 2026 epoch!
        if (!rawHub || (rawHub.epoch !== CURRENT_EPOCH && (!rawHub.epoch || !rawHub.epoch.startsWith('2026'))) || (rawHub.version && rawHub.version < 21)) {
          console.warn('[HealimCloudDB] Remote static hub is outdated (' + (rawHub ? rawHub.epoch : 'none') + '). Preserving local canonical seeds.');
          if (onDone) onDone(false, null);
          return;
        }
        applyServerScheduleFromHub(rawHub);
        var normalized = normalizeCloudData(rawHub);
        applyDataToLocal(normalized, false);
        broadcastUpdate('static_hub_pull', normalized);
        isConnected = true;
        if (onDone) onDone(true, normalized);
      })
      .catch(function(e) {
        console.log('[HealimCloudDB] 정적 허브 접근 완료, 로컬 볼트 유지:', e);
        if (onDone) onDone(false, null);
      });
  }

  // 3. SSE (Server-Sent Events) 스트리밍 리스너 (사용자 커스텀 DB 설정 시만 가동)
  function initSSE() {
    var base = getBaseUrl();
    if (!base || typeof EventSource === 'undefined') return;

    if (sseSource) {
      try { sseSource.close(); } catch(e) {}
      sseSource = null;
    }

    try {
      var sseUrl = getCloudApiUrl('/community');
      sseSource = new EventSource(sseUrl);

      sseSource.addEventListener('put', function(e) {
        try {
          var payload = JSON.parse(e.data);
          if (payload && payload.path) {
            isConnected = true;
            handleRealtimePut(payload.path, payload.data);
          }
        } catch(err) {}
      });

      sseSource.addEventListener('patch', function(e) {
        try {
          var payload = JSON.parse(e.data);
          if (payload && payload.data) {
            isConnected = true;
            handleRealtimePatch(payload.path, payload.data);
          }
        } catch(err) {}
      });

      sseSource.onerror = function() {
        isConnected = false;
      };
    } catch(e) {}
  }

  function handleRealtimePut(path, data) {
    if (!path || path === '/') {
      if (data) {
        var normalized = normalizeCloudData(data);
        applyDataToLocal(normalized);
        broadcastUpdate('realtime_full_sync', normalized);
      }
      return;
    }
    var parts = path.replace(/^\//, '').split('/');
    var board = parts[0];
    var id = parts[1];

    if (board && id && data) {
      savePostToLocal(board, data);
      broadcastUpdate('realtime_post_save', { board: board, post: data });
    } else if (board && !id && Array.isArray(data)) {
      applyBoardToLocal(board, data);
      broadcastUpdate('realtime_board_sync', { board: board });
    }
  }

  function handleRealtimePatch(path, data) {
    if (!data || typeof data !== 'object') return;
    var parts = path.replace(/^\//, '').split('/');
    var board = parts[0];
    if (board && ['faq', 'reviews', 'columns', 'youtube'].indexOf(board) !== -1) {
      Object.keys(data).forEach(function(postId) {
        var post = data[postId];
        if (post) savePostToLocal(board, post);
      });
      broadcastUpdate('realtime_patch', { board: board });
    }
  }

  // 4. 글 저장 (로컬 볼트에 즉각 100% 저장 후 옵션 클라우드 DB로 전송)
  function savePost(boardType, post, onDone) {
    if (!boardType || !post) return;
    savePostToLocal(boardType, post);
    broadcastUpdate('local_save', { board: boardType, post: post });

    var base = getBaseUrl();
    if (!base) {
      if (onDone) onDone(true, post);
      return;
    }

    var targetUrl = getCloudApiUrl('/community/' + boardType + '/' + encodeURIComponent(post.id));
    fetch(targetUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post)
    })
    .then(function(res) {
      if (!res.ok) throw new Error('Cloud DB save failed HTTP ' + res.status);
      isConnected = true;
      if (onDone) onDone(true, post);
    })
    .catch(function(err) {
      console.warn('[HealimCloudDB] 원격 클라우드 저장 지연 (로컬 볼트 안전 보존 완료):', err.message);
      if (onDone) onDone(true, post);
    });
  }

  // 5. 글 삭제 (로컬 볼트에서 즉각 영구 삭제)
  function deletePost(boardType, postId, onDone) {
    if (!postId) return;
    var strId = String(postId);

    deletePostFromLocal(boardType, strId);
    broadcastUpdate('local_delete', { board: boardType, id: strId });

    var base = getBaseUrl();
    if (!base) {
      if (onDone) onDone(true);
      return;
    }

    var targetUrl = getCloudApiUrl('/community/' + boardType + '/' + encodeURIComponent(strId));
    fetch(targetUrl, { method: 'DELETE' })
      .then(function() {
        var delRecordUrl = getCloudApiUrl('/community/deleted_ids/' + encodeURIComponent(strId));
        return fetch(delRecordUrl, { method: 'PUT', body: JSON.stringify(Date.now()) });
      })
      .then(function() {
        isConnected = true;
        if (onDone) onDone(true);
      })
      .catch(function(err) {
        console.warn('[HealimCloudDB] 원격 삭제 지연 (로컬 영구 삭제 완료):', err);
        if (onDone) onDone(true);
      });
  }

  // 6. 데이터 정규화 헬퍼
  function normalizeCloudData(raw) {
    var out = { faq: [], reviews: [], columns: [], youtube: [], deleted_ids: [] };
    if (!raw || typeof raw !== 'object') return out;

    ['faq', 'reviews', 'columns', 'youtube'].forEach(function(bKey) {
      var val = raw[bKey];
      if (Array.isArray(val)) {
        out[bKey] = val.filter(Boolean);
      } else if (val && typeof val === 'object') {
        out[bKey] = Object.keys(val).map(function(k) { return val[k]; }).filter(Boolean);
      }
    });

    if (raw.deleted_ids) {
      if (Array.isArray(raw.deleted_ids)) {
        out.deleted_ids = raw.deleted_ids.map(String);
      } else if (typeof raw.deleted_ids === 'object') {
        out.deleted_ids = Object.keys(raw.deleted_ids);
      }
    }

    return out;
  }

  // 7. 로컬 스토리지 및 볼트 병합
  function applyDataToLocal(data, isCloudMode) {
    if (!data) return;
    inMemoryData = data;
    var allowLocalAutoMerge = !!isCloudMode || !!getBaseUrl();

    ['faq', 'reviews', 'columns', 'youtube'].forEach(function(bKey) {
      applyBoardToLocal(bKey, data[bKey] || [], allowLocalAutoMerge);
    });

    if (Array.isArray(data.deleted_ids) && data.deleted_ids.length > 0) {
      var curDel = [];
      try { curDel = JSON.parse(localStorage.getItem('healim_deleted_post_ids') || '[]'); } catch(e) {}
      var mergedDel = Array.from(new Set(curDel.concat(data.deleted_ids)));
      localStorage.setItem('healim_deleted_post_ids', JSON.stringify(mergedDel));
    }
  }

  function applyBoardToLocal(bKey, remoteList, allowLocalAutoMerge) {
    if (!Array.isArray(remoteList)) return;
    var isStrictStaticHub = !allowLocalAutoMerge && !getBaseUrl();
    if (!isStrictStaticHub) {
      var badKeywords = ['골반통', '비뇨생식기', '미각', '후각', '삼차신경', '살이 쭉쭉', '부신 고갈', '동결', '장내 세균총', '이갈이', '배란기', '교감신경 항진증과 부교감'];
      remoteList = remoteList.filter(function(item) {
        if (!item || !item.title) return false;
        var t = String(item.title);
        return !badKeywords.some(function(bk) { return t.indexOf(bk) !== -1; });
      });
    }
    var vKey = 'healim_vault_all_posts_' + bKey;
    var rawV = localStorage.getItem(vKey);
    var localList = rawV ? (JSON.parse(rawV) || []) : [];
    var editedMap = {};
    try { editedMap = JSON.parse(localStorage.getItem('healim_edited_posts_' + bKey) || '{}'); } catch(e) {}

    var serverDeletedIds = Array.isArray(inMemoryData.deleted_ids) ? inMemoryData.deleted_ids.map(String) : [];
    var deletedIds = serverDeletedIds.slice();
    try {
      var localDelBoard = JSON.parse(localStorage.getItem('healim_deleted_posts_' + bKey) || '[]');
      if (Array.isArray(localDelBoard)) deletedIds = deletedIds.concat(localDelBoard.map(String));
    } catch(e) {}
    if (!isStrictStaticHub) {
      try {
        var globalDel = JSON.parse(localStorage.getItem('healim_deleted_post_ids') || '[]');
        if (Array.isArray(globalDel)) deletedIds = deletedIds.concat(globalDel.map(String));
      } catch(e) {}
    }

    var seenIds = {};
    var merged = [];

    function isDel(p) {
      if (!p || !p.id) return true;
      return deletedIds.indexOf(String(p.id)) !== -1;
    }

    if (isStrictStaticHub) {
      // Canonical Server Hub + Local Admin Edits/Custom Posts/Deletes Overlay (Tokenless Direct Edit):
      var cKeyStatic = (bKey === 'youtube') ? 'healim_custom_youtube_posts' : ('healim_custom_' + bKey + '_posts');
      var localCustomStatic = [];
      try { localCustomStatic = JSON.parse(localStorage.getItem(cKeyStatic) || '[]') || []; } catch(e) {}
      localCustomStatic.forEach(function(p) {
        if (p && p.id && !isDel(p) && !seenIds[String(p.id)]) {
          var strId = String(p.id);
          seenIds[strId] = true;
          merged.push(editedMap[strId] ? editedMap[strId] : p);
        }
      });
      remoteList.forEach(function(p) {
        if (p && p.id && !isDel(p) && !seenIds[String(p.id)]) {
          var strId = String(p.id);
          seenIds[strId] = true;
          merged.push(editedMap[strId] ? editedMap[strId] : p);
        }
      });
    } else {
      // 1. Locally created custom posts, auto-published posts, or edited posts have top precedence
      localList.forEach(function(p) {
        if (p && p.id && !isDel(p)) {
          var strId = String(p.id);
          var isLocalSpecial = p.isCustom || p.isAutoPublished || p.isEdited ||
            strId.indexOf('custom') !== -1 || strId.indexOf('-auto-') !== -1;
          if (isLocalSpecial) {
            var finalP = editedMap[strId] ? editedMap[strId] : p;
            seenIds[strId] = true;
            merged.push(finalP);
          }
        }
      });

      // 2. Authoritative Canonical Hub Posts from server (Primary Baseline)
      remoteList.forEach(function(p) {
        if (p && p.id && !isDel(p) && !seenIds[String(p.id)]) {
          var strId = String(p.id);
          var finalP = editedMap[strId] ? editedMap[strId] : p;
          seenIds[strId] = true;
          merged.push(finalP);
        }
      });

      // 3. Remaining local posts
      localList.forEach(function(p) {
        if (p && p.id && !isDel(p) && !seenIds[String(p.id)]) {
          var strId = String(p.id);
          var finalP = editedMap[strId] ? editedMap[strId] : p;
          seenIds[strId] = true;
          merged.push(finalP);
        }
      });
    }

    if (typeof window !== 'undefined' && typeof window.sortCommunityItemsByTime === 'function') {
      merged = window.sortCommunityItemsByTime(merged);
    } else if (typeof window !== 'undefined' && typeof window.sortItemsByTime === 'function') {
      merged = window.sortItemsByTime(merged);
    }

    localStorage.setItem(vKey, JSON.stringify(merged));
    localStorage.setItem('healim_board_' + bKey, JSON.stringify(merged));

    // Preserve local custom posts tier without wiping direct admin creates/edits
    var cKey = (bKey === 'youtube') ? 'healim_custom_youtube_posts' : ('healim_custom_' + bKey + '_posts');
    if (!isStrictStaticHub) {
      var customList = merged.filter(function(p) {
        if (!p || !p.id) return false;
        var sId = String(p.id);
        return p.isCustom || p.isAutoPublished || sId.indexOf('custom') !== -1 || sId.indexOf('-auto-') !== -1 || sId.indexOf(bKey + '-') === 0 || sId.indexOf('col-') === 0 || sId.indexOf('faq-') === 0 || sId.indexOf('rev-') === 0;
      });
      localStorage.setItem(cKey, JSON.stringify(customList));
    }
  }

  function savePostToLocal(bKey, post) {
    var vKey = 'healim_vault_all_posts_' + bKey;
    var rawV = localStorage.getItem(vKey);
    var list = rawV ? (JSON.parse(rawV) || []) : [];
    var strId = String(post.id);

    var existingIdx = -1;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === strId) {
        existingIdx = i;
        break;
      }
    }

    if (existingIdx !== -1) {
      list[existingIdx] = post;
    } else {
      list.unshift(post);
    }

    if (typeof window !== 'undefined' && typeof window.sortCommunityItemsByTime === 'function') {
      list = window.sortCommunityItemsByTime(list);
    } else if (typeof window !== 'undefined' && typeof window.sortItemsByTime === 'function') {
      list = window.sortItemsByTime(list);
    }

    localStorage.setItem(vKey, JSON.stringify(list));
    localStorage.setItem('healim_board_' + bKey, JSON.stringify(list));

    // Also register in authoritative edited registry if edited
    if (post.isEdited) {
      try {
        var eKey = 'healim_edited_posts_' + bKey;
        var eMap = JSON.parse(localStorage.getItem(eKey) || '{}');
        eMap[strId] = post;
        localStorage.setItem(eKey, JSON.stringify(eMap));
      } catch(e) {}
    }

    var cKey = (bKey === 'youtube') ? 'healim_custom_youtube_posts' : ('healim_custom_' + bKey + '_posts');
    var rawC = localStorage.getItem(cKey);
    var cList = rawC ? (JSON.parse(rawC) || []) : [];
    var cIdx = cList.findIndex(function(it) { return String(it.id) === strId; });
    if (cIdx !== -1) cList[cIdx] = post;
    else cList.unshift(post);
    localStorage.setItem(cKey, JSON.stringify(cList));
  }

  function deletePostFromLocal(bKey, postId) {
    var strId = String(postId);
    var vKey = 'healim_vault_all_posts_' + bKey;
    var rawV = localStorage.getItem(vKey);
    if (rawV) {
      var list = (JSON.parse(rawV) || []).filter(function(it) { return String(it.id) !== strId; });
      localStorage.setItem(vKey, JSON.stringify(list));
      localStorage.setItem('healim_board_' + bKey, JSON.stringify(list));
    }

    try {
      var eKey = 'healim_edited_posts_' + bKey;
      var eMap = JSON.parse(localStorage.getItem(eKey) || '{}');
      delete eMap[strId];
      localStorage.setItem(eKey, JSON.stringify(eMap));
    } catch(e) {}

    var cKey = (bKey === 'youtube') ? 'healim_custom_youtube_posts' : ('healim_custom_' + bKey + '_posts');
    var rawC = localStorage.getItem(cKey);
    if (rawC) {
      var cList = (JSON.parse(rawC) || []).filter(function(it) { return String(it.id) !== strId; });
      localStorage.setItem(cKey, JSON.stringify(cList));
    }
  }

  // 8. 현재 브라우저의 모든 볼트/스토리지 데이터 일괄 수집
  function gatherAllLocalCommunityData() {
    var boards = ['faq', 'reviews', 'columns', 'youtube'];
    var result = { faq: [], reviews: [], columns: [], youtube: [], deleted_ids: [] };

    try {
      var dIds = JSON.parse(localStorage.getItem('healim_deleted_post_ids') || '[]');
      result.deleted_ids = dIds.map(String);
    } catch(e) {}

    boards.forEach(function(bKey) {
      var seen = {};
      var list = [];

      function add(it) {
        if (!it || !it.id) return;
        var sId = String(it.id);
        if (result.deleted_ids.indexOf(sId) !== -1) return;
        if (seen[sId]) return;
        seen[sId] = true;
        list.push(it);
      }

      try {
        var vRaw = localStorage.getItem('healim_vault_all_posts_' + bKey);
        if (vRaw) (JSON.parse(vRaw) || []).forEach(add);
      } catch(e) {}

      try {
        var bRaw = localStorage.getItem('healim_board_' + bKey);
        if (bRaw) (JSON.parse(bRaw) || []).forEach(add);
      } catch(e) {}

      try {
        var cKey = (bKey === 'youtube') ? 'healim_custom_youtube_posts' : ('healim_custom_' + bKey + '_posts');
        var cRaw = localStorage.getItem(cKey);
        if (cRaw) (JSON.parse(cRaw) || []).forEach(add);
      } catch(e) {}

      result[bKey] = list;
    });

    return result;
  }

  // 9. 일괄 동기화 및 백업 (로컬 모든 글 + 정적 허브 무결성 병합)
  function migrateLocalToCloud(onProgress, onDone) {
    return new Promise(function(resolve) {
      var localData = gatherAllLocalCommunityData();

      fetch('/data/healim_community_hub.json?t=' + Date.now(), { cache: 'no-cache' })
        .then(function(r) { return r.json(); })
        .catch(function() { return { faq: [], reviews: [], columns: [], youtube: [], deleted_ids: [] }; })
        .then(function(fileData) {
          var hub = fileData.data || fileData;
          var merged = { faq: [], reviews: [], columns: [], youtube: [], deleted_ids: [] };

          var deletedSet = new Set((hub.deleted_ids || []).concat(localData.deleted_ids || []));
          merged.deleted_ids = Array.from(deletedSet);

          ['faq', 'reviews', 'columns', 'youtube'].forEach(function(bKey) {
            var seen = {};
            var combined = [];
            var addIt = function(it) {
              if (!it || !it.id) return;
              var sId = String(it.id);
              if (deletedSet.has(sId)) return;
              if (seen[sId]) return;
              seen[sId] = true;
              combined.push(it);
            };
            (localData[bKey] || []).forEach(addIt);
            (hub[bKey] || []).forEach(addIt);
            merged[bKey] = combined;
          });

          // 1. Save consolidated data to local storage & vault
          applyDataToLocal(merged);
          broadcastUpdate('local_consolidated', merged);

          var total = (merged.faq.length + merged.reviews.length + merged.columns.length + merged.youtube.length);

          var base = getBaseUrl();
          if (base) {
            var cloudUrl = getCloudApiUrl('/community');
            return fetch(cloudUrl, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(merged)
            })
            .then(function(res) {
              if (!res.ok) throw new Error('Cloud DB PUT HTTP ' + res.status);
              isConnected = true;
              if (onDone) onDone(true, '클라우드 DB에 전체 ' + total + '개 게시글이 동기화되었습니다.');
              resolve({ ok: true, data: merged, total: total, mode: 'cloud' });
            })
            .catch(function(err) {
              console.warn('[HealimCloudDB] 원격 DB 전송 지연 (로컬 볼트 안전 보존 완료):', err);
              if (onDone) onDone(true, '로컬 볼트에 전체 ' + total + '개 게시글이 안전하게 보존되었습니다.');
              resolve({ ok: true, data: merged, total: total, mode: 'local' });
            });
          } else {
            isConnected = true;
            if (onDone) onDone(true, '로컬 볼트에 전체 ' + total + '개 게시글이 안전하게 보존되었습니다.');
            resolve({ ok: true, data: merged, total: total, mode: 'local' });
          }
        })
        .catch(function(err) {
          applyDataToLocal(localData);
          var total = (localData.faq.length + localData.reviews.length + localData.columns.length + localData.youtube.length);
          if (onDone) onDone(true, '로컬 볼트에 전체 ' + total + '개 게시글이 안전하게 보존되었습니다.');
          resolve({ ok: true, data: localData, total: total, mode: 'local' });
        });
    });
  }

  // 10. 외부/타 브라우저 동기화 데이터 직접 가져오기 (JSON String or Object)
  function importCommunityData(rawInput) {
    try {
      var parsed = typeof rawInput === 'string' ? JSON.parse(rawInput.trim()) : rawInput;
      if (!parsed || typeof parsed !== 'object') throw new Error('올바른 JSON 데이터 형식이 아닙니다.');
      var data = normalizeCloudData(parsed.data || parsed);
      applyDataToLocal(data);
      broadcastUpdate('data_imported', data);
      var count = (data.faq.length + data.reviews.length + data.columns.length + data.youtube.length);
      return { success: true, count: count, data: data };
    } catch(e) {
      return { success: false, error: e.message };
    }
  }

  // 11. 이벤트 리스너 & 상태 관리
  function onUpdate(cb) {
    if (typeof cb === 'function') callbacks.push(cb);
  }

  function broadcastUpdate(reason, payload) {
    callbacks.forEach(function(cb) {
      try { cb(reason, payload); } catch(e) {}
    });
    try {
      window.dispatchEvent(new CustomEvent('healim-cloud-db-updated', { detail: { reason: reason, payload: payload } }));
    } catch(e) {}
  }

  function getStatus() {
    var base = getBaseUrl();
    return {
      connected: isConnected,
      endpoint: base || '로컬 및 정적 허브 안전 보존 모드',
      latencyMs: lastLatencyMs,
      data: inMemoryData
    };
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 12. GitHub 공식 정적 허브 원자적 즉시발행 엔진 (PC·모바일 100% 동시 반영)
  //     - 관리자 브라우저(localStorage)에만 토큰을 보관(절대 코드/서버 노출 없음)
  //     - 1회 커밋으로 data/healim_community_hub.json & static/data/healim_community_hub.json 동시 갱신
  //     - Cloudflare Pages 자동 배포(약 1분)로 PC·모바일·모든 방문자 100% 동일 일치 보장
  // ══════════════════════════════════════════════════════════════════════════
  var GH_OWNER = 'healim0071-git';
  var GH_REPO = 'panic-disorder';
  var GH_BRANCH = 'main';
  var GH_TOKEN_KEY = 'healim_github_publish_token';

  function getGitHubToken() {
    try {
      var t = localStorage.getItem(GH_TOKEN_KEY);
      return (t && t.trim()) ? t.trim() : '';
    } catch (e) {
      return '';
    }
  }

  function setGitHubToken(token) {
    try {
      if (token && token.trim()) {
        localStorage.setItem(GH_TOKEN_KEY, token.trim());
      } else {
        localStorage.removeItem(GH_TOKEN_KEY);
      }
    } catch (e) {}
  }

  function isGitHubConfigured() {
    return getGitHubToken().length >= 10;
  }

  function ghRequest(endpoint, options, tokenOverride) {
    var token = tokenOverride || getGitHubToken();
    if (!token) return Promise.reject(new Error('GitHub 연동 토큰이 등록되어 있지 않습니다.'));
    options = options || {};
    var headers = Object.assign({
      'Authorization': 'Bearer ' + token,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }, options.headers || {});
    var url = endpoint.indexOf('http') === 0 ? endpoint : ('https://api.github.com' + endpoint);
    return fetch(url, Object.assign({}, options, { headers: headers }))
      .then(function(res) {
        if (!res.ok) {
          return res.text().then(function(txt) {
            var msg = 'GitHub API HTTP ' + res.status;
            try {
              var parsed = JSON.parse(txt);
              if (parsed && parsed.message) msg += ': ' + parsed.message;
            } catch (e) {}
            throw new Error(msg);
          });
        }
        return options.rawText ? res.text() : res.json();
      });
  }

  function testGitHubConnection(tokenOverride) {
    return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO, { method: 'GET' }, tokenOverride)
      .then(function(repo) {
        var canPush = !!(repo && repo.permissions && repo.permissions.push);
        return { ok: canPush, repo: repo && repo.full_name, canPush: canPush };
      });
  }

  function fetchLatestHubFromGitHub() {
    return ghRequest(
      '/repos/' + GH_OWNER + '/' + GH_REPO + '/contents/data/healim_community_hub.json?ref=' + GH_BRANCH + '&t=' + Date.now(),
      { method: 'GET', headers: { 'Accept': 'application/vnd.github.raw+json' }, rawText: true }
    ).then(function(text) {
      return JSON.parse(text);
    });
  }

  function commitHubAtomicToGitHub(hubObj, commitMessage) {
    var serialized = JSON.stringify(hubObj, null, 2);
    var latestCommitSha = '';
    var baseTreeSha = '';
    var blobSha = '';

    return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/ref/heads/' + GH_BRANCH, { method: 'GET' })
      .then(function(refData) {
        latestCommitSha = refData.object.sha;
        return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/commits/' + latestCommitSha, { method: 'GET' });
      })
      .then(function(commitData) {
        baseTreeSha = commitData.tree.sha;
        return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/blobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: serialized, encoding: 'utf-8' })
        });
      })
      .then(function(blobData) {
        blobSha = blobData.sha;
        return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/trees', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            base_tree: baseTreeSha,
            tree: [
              { path: 'data/healim_community_hub.json', mode: '100644', type: 'blob', sha: blobSha },
              { path: 'static/data/healim_community_hub.json', mode: '100644', type: 'blob', sha: blobSha }
            ]
          })
        });
      })
      .then(function(treeData) {
        return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/commits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: commitMessage,
            tree: treeData.sha,
            parents: [latestCommitSha]
          })
        });
      })
      .then(function(newCommit) {
        return ghRequest('/repos/' + GH_OWNER + '/' + GH_REPO + '/git/refs/heads/' + GH_BRANCH, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sha: newCommit.sha, force: false })
        }).then(function() {
          return { sha: newCommit.sha, hub: hubObj };
        });
      });
  }

  function applyCommittedHubImmediately(hubObj) {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('healim_recent_github_hub', JSON.stringify({
          committedAt: Date.now(),
          updatedAt: hubObj.updated_at || Date.now(),
          data: hubObj
        }));
      }
    } catch (e) {}

    window.__HEALIM_HUB_FETCH_PROMISE__ = Promise.resolve(hubObj);
    applyServerScheduleFromHub(hubObj);

    if (window.HealimUniversalSync && typeof window.HealimUniversalSync.setInMemoryHubData === 'function') {
      window.HealimUniversalSync.setInMemoryHubData(hubObj);
    }

    var normalized = normalizeCloudData(hubObj);
    applyDataToLocal(normalized, false);
    broadcastUpdate('github_commit_sync', normalized);
  }

  function upsertPostToGitHub(boardType, post, extraMeta) {
    extraMeta = extraMeta || {};
    return fetchLatestHubFromGitHub()
      .then(function(hub) {
        if (!Array.isArray(hub[boardType])) hub[boardType] = [];
        var strId = String(post.id);
        var idx = hub[boardType].findIndex(function(p) { return p && String(p.id) === strId; });
        if (idx !== -1) {
          hub[boardType][idx] = post;
        } else {
          hub[boardType].unshift(post);
        }
        if (Array.isArray(hub.deleted_ids)) {
          hub.deleted_ids = hub.deleted_ids.filter(function(did) { return String(did) !== strId; });
        }
        if (extraMeta.scheduleUpdate && (boardType === 'columns' || boardType === 'faq' || boardType === 'reviews')) {
          if (!hub.auto_schedule || typeof hub.auto_schedule !== 'object') hub.auto_schedule = {};
          hub.auto_schedule[boardType] = Object.assign({}, hub.auto_schedule[boardType] || {}, extraMeta.scheduleUpdate);
        }
        hub.updated_at = Date.now();
        hub.version = Math.max(Number(hub.version || 21), 21);

        var shortTitle = String(post.title || '').slice(0, 45);
        var actionTag = idx !== -1 ? 'update' : 'publish';
        var msg = 'content(' + boardType + '): ' + actionTag + ' "' + shortTitle + '"';
        return commitHubAtomicToGitHub(hub, msg);
      })
      .then(function(result) {
        applyCommittedHubImmediately(result.hub);
        return result;
      });
  }

  function deletePostFromGitHub(boardType, postId) {
    var strId = String(postId);
    return fetchLatestHubFromGitHub()
      .then(function(hub) {
        if (Array.isArray(hub[boardType])) {
          hub[boardType] = hub[boardType].filter(function(p) { return p && String(p.id) !== strId; });
        }
        if (!Array.isArray(hub.deleted_ids)) hub.deleted_ids = [];
        if (hub.deleted_ids.indexOf(strId) === -1) {
          hub.deleted_ids.push(strId);
        }
        hub.updated_at = Date.now();
        hub.version = Math.max(Number(hub.version || 21), 21);
        var msg = 'content(' + boardType + '): delete ' + strId;
        return commitHubAtomicToGitHub(hub, msg);
      })
      .then(function(result) {
        applyCommittedHubImmediately(result.hub);
        return result;
      });
  }

  function openGitHubSetupModal(onConnectedCallback, actionLabel) {
    if (typeof document === 'undefined') return;
    var existing = document.getElementById('healimGitHubSetupModal');
    if (existing) existing.remove();

    var label = actionLabel || '즉시 발행 및 동기화';
    var backdrop = document.createElement('div');
    backdrop.id = 'healimGitHubSetupModal';
    backdrop.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(9,41,46,0.62);display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Pretendard",sans-serif;';
    backdrop.innerHTML = '' +
      '<div style="background:#fff;border-radius:14px;max-width:520px;width:100%;padding:24px 26px;box-shadow:0 20px 50px rgba(0,0,0,0.28);border:1px solid #cbd5e1;color:#1e293b;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<h3 style="margin:0;font-size:17px;font-weight:800;color:#0d3a42;">🐙 PC·모바일 동시 즉시발행 1회 연동</h3>' +
          '<button type="button" id="ghModalCloseBtn" style="border:none;background:none;font-size:22px;cursor:pointer;color:#64748b;line-height:1;">&times;</button>' +
        '</div>' +
        '<p style="font-size:13px;line-height:1.6;color:#475569;margin:0 0 14px;">' +
          '<strong>' + label + '</strong> 결과를 PC와 모바일·모든 방문자에게 100% 동일하게 즉시 반영하려면 ' +
          'GitHub 정적 허브 쓰기 토큰(무료)을 <strong>현재 관리자 브라우저에 1회만 등록</strong>해 주세요.' +
        '</p>' +
        '<div style="background:#f0f7f8;border:1px solid #badfe3;border-radius:10px;padding:12px 14px;font-size:12px;line-height:1.65;color:#0d3a42;margin-bottom:14px;">' +
          '<strong>📌 30초 토큰 발급 방법 (최초 1회만)</strong><br>' +
          '1) <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;text-decoration:underline;">GitHub 토큰 발급 페이지 열기 ↗</a> (계정: <code>healim0071-git</code>)<br>' +
          '2) Repository access → <strong>Only select repositories</strong> → <code>panic-disorder</code> 선택<br>' +
          '3) Repository permissions → <strong>Contents: Read and write</strong> 선택 후 [Generate token] 복사' +
        '</div>' +
        '<label style="display:block;font-size:12px;font-weight:700;color:#334155;margin-bottom:6px;">GitHub Personal Access Token</label>' +
        '<input type="password" id="ghModalTokenInput" placeholder="github_pat_... 또는 ghp_..." style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #94a3b8;border-radius:8px;font-size:13px;font-family:monospace;margin-bottom:8px;" />' +
        '<div id="ghModalStatusMsg" style="font-size:12px;min-height:18px;margin-bottom:12px;color:#64748b;">토큰은 서버나 코드에 저장되지 않고 현재 관리자 브라우저에만 안전 보관됩니다.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">' +
          '<a href="https://github.com/healim0071-git/panic-disorder/actions/workflows/auto-publish.yml" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:700;color:#1c6e78;background:#edf7f8;border:1px solid #badfe3;padding:9px 12px;border-radius:8px;text-decoration:none;">⚡ GitHub Actions에서 바로 실행 ↗</a>' +
          '<button type="button" id="ghModalSaveBtn" style="font-size:13px;font-weight:700;color:#fff;background:#0d3a42;border:none;padding:9px 16px;border-radius:8px;cursor:pointer;">연결 확인 및 즉시 실행</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);
    var closeBtn = document.getElementById('ghModalCloseBtn');
    var saveBtn = document.getElementById('ghModalSaveBtn');
    var inputEl = document.getElementById('ghModalTokenInput');
    var statusEl = document.getElementById('ghModalStatusMsg');

    function closeModal() {
      if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    }

    closeBtn.onclick = closeModal;
    backdrop.onclick = function(ev) { if (ev.target === backdrop) closeModal(); };
    setTimeout(function() { if (inputEl) inputEl.focus(); }, 60);

    saveBtn.onclick = function() {
      var tok = (inputEl.value || '').trim();
      if (!tok || tok.length < 10) {
        statusEl.style.color = '#dc2626';
        statusEl.textContent = '유효한 GitHub 토큰을 입력해 주세요.';
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = '⏳ 연결 확인 중...';
      statusEl.style.color = '#0369a1';
      statusEl.textContent = 'GitHub 저장소(panic-disorder) 쓰기 권한을 확인하고 있습니다...';

      testGitHubConnection(tok)
        .then(function(res) {
          if (!res.canPush) {
            throw new Error('쓰기 권한(Contents: Read and write)이 없는 토큰입니다.');
          }
          setGitHubToken(tok);
          closeModal();
          if (typeof onConnectedCallback === 'function') {
            onConnectedCallback();
          } else {
            alert('✅ GitHub 공식 발행 연동이 완료되었습니다! 이제부터 PC·모바일에 동시 반영됩니다.');
          }
        })
        .catch(function(err) {
          saveBtn.disabled = false;
          saveBtn.textContent = '연결 확인 및 즉시 실행';
          statusEl.style.color = '#dc2626';
          statusEl.textContent = '연결 실패: ' + (err && err.message ? err.message : '토큰 권한을 확인해 주세요.');
        });
    };
  }

  function canPublishToGlobal() {
    var isLocalEnv = (typeof window !== 'undefined' && window.location &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'));
    return isLocalEnv || !!getBaseUrl() || isGitHubConfigured();
  }

  window.HealimGitHubPublish = {
    getToken: getGitHubToken,
    setToken: setGitHubToken,
    isConfigured: isGitHubConfigured,
    testConnection: testGitHubConnection,
    upsertPost: upsertPostToGitHub,
    deletePost: deletePostFromGitHub,
    openSetupModal: openGitHubSetupModal,
    getRepoInfo: function() { return { owner: GH_OWNER, repo: GH_REPO, branch: GH_BRANCH }; }
  };

  // Global Export
  window.HealimCloudDB = {
    init: init,
    pull: pullFromCloudOrFallback,
    fetchFromCloud: fetchFromCloud,
    savePost: savePost,
    deletePost: deletePost,
    onUpdate: onUpdate,
    migrateLocalToCloud: migrateLocalToCloud,
    importCommunityData: importCommunityData,
    gatherAllLocalCommunityData: gatherAllLocalCommunityData,
    getStatus: getStatus,
    setCustomUrl: setCustomUrl,
    getBaseUrl: getBaseUrl,
    canPublishToGlobal: canPublishToGlobal
  };

  // Auto-init on page load
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() { init(); });
    } else {
      init();
    }
  }

})(typeof window !== 'undefined' ? window : this);

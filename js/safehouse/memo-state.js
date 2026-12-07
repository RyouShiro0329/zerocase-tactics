/* ZeroCase v5.3.282 — persistent safehouse memo owner for discovered blocked/hidden locations. */
(function(){
'use strict';
const VERSION='5.3.282',OWNER='js/safehouse/memo-state.js';
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
function ensure(state=window.S){if(!state)return null;state.memoState=obj(state.memoState);state.memoState.entries=obj(state.memoState.entries);return state.memoState;}
function record(entry,state=window.S){const root=ensure(state);if(!root||!entry?.id)return false;const id=String(entry.id),prev=obj(root.entries[id]);root.entries[id]=Object.assign({},prev,{id,location:String(entry.location||prev.location||'未知地點'),text:String(entry.text||prev.text||'曾發現一處尚未處理的地點。'),resolved:entry.resolved==null?!!prev.resolved:!!entry.resolved});return !Object.keys(prev).length;}
function resolve(id,state=window.S){const root=ensure(state),e=root?.entries?.[String(id)];if(!e)return false;e.resolved=true;return true;}
function entries(state=window.S){const root=ensure(state);return Object.values(root?.entries||{}).map(e=>Object.freeze(Object.assign({},e)));}
function discoverConnector(connector,nodeName,state=window.S){if(!connector?.memoId)return false;return record({id:connector.memoId,location:connector.memoLocation||nodeName||'未知地點',text:connector.memoText||'曾發現一處尚未處理的地點。',resolved:false},state);}
window.ZERO_CASE_MEMO=Object.freeze({version:VERSION,owner:OWNER,ensure,record,resolve,entries,discoverConnector});
})();

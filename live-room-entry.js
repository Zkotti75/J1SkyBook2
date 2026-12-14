// An independent entry link; existing match/player renderers and their fingerprints stay unchanged.
function updateLiveRoomEntry(){
 const parts=location.hash.replace(/^#\/?/,'').split('/');
 const f=parts[0]==='match'&&parts.length>=4?`${parts[3]}-${parts[1]}-${parts[2]}`:null;
 let a=document.getElementById('live-room-entry');
 if(!a){a=document.createElement('a');a.id='live-room-entry';a.textContent='直播室 ↗';a.style.cssText='display:inline-block;padding:10px 16px;font-weight:700;min-height:44px;border:1px solid currentColor;border-radius:8px;margin:8px';document.getElementById('fixture-panel')?.append(a);}
 a.href='live-room/'+(f?'?fixture='+encodeURIComponent(f):'');
}
updateLiveRoomEntry();window.addEventListener('hashchange',updateLiveRoomEntry);

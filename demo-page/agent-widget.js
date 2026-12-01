(function(L,ke){typeof exports=="object"&&typeof module<"u"?ke(exports):typeof define=="function"&&define.amd?define(["exports"],ke):(L=typeof globalThis<"u"?globalThis:L||self,ke(L.AgentSDK={}))})(this,(function(L){"use strict";class ke{listeners=new Map;on(e,n){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(n),()=>this.off(e,n)}off(e,n){this.listeners.get(e)?.delete(n)}emit(e,n){this.listeners.get(e)?.forEach(i=>{try{i(n)}catch(s){console.error("Event listener error:",s)}})}listenerCount(e){return this.listeners.get(e)?.size??0}removeAllListeners(e){e?this.listeners.delete(e):this.listeners.clear()}}const wl="SDK config endpoint is required (for example: https://runtime.example.com).",El="SDK config endpoint must be an HTTP(S) or WebSocket URL.";function xl(t){if(typeof t!="string"||t.trim().length===0)throw new Error(wl);return t.trim().replace(/\/+$/,"")}function hi(t){const e=xl(t);if(!/^(https?|wss?):\/\//i.test(e))throw new Error(El);return e.replace(/^ws/i,"http")}function Cl(t){return hi(t).replace(/^http/i,"ws")}const kl=/^[a-z]{2}(?:[-_][a-z]{2})?$/i,Tl=new Set(["ar","de","en","es","fr","hi","id","it","ja","ko","nl","pl","pt","ru","zh"]),Al={br:"pt",cn:"zh",de:"de",es:"es",fr:"fr",it:"it",jp:"ja",kr:"ko",mx:"es",nl:"nl",pl:"pl",pt:"pt",tw:"zh"};let yt;function Il(){if(yt!==void 0)return yt;const t=Intl.DisplayNames;if(!t)return yt=null,yt;try{yt=new t(["en"],{type:"language"})}catch{yt=null}return yt}function pi(t){const e=Il();if(!e)return!0;const n=e.of(t);return typeof n=="string"&&n.toLowerCase()!==t.toLowerCase()}function mi(t){const e=t?.trim().replace(/_/g,"-");if(e)try{const[n]=Intl.getCanonicalLocales(e);return n}catch{return}}function Jt(t,e){const n=mi(t);if(!n)return;const i=n.split("-")[0]?.toLowerCase();if(i&&pi(i))return{interactionContext:{language:i,...n.includes("-")?{locale:n}:{}},languageSource:e}}function Ml(t){const e=new Set(Tl),n=typeof t?.urlPath=="object"?t.urlPath:void 0;for(const i of n?.allowedLanguages??[]){const r=mi(i)?.split("-")[0]?.toLowerCase();r&&pi(r)&&e.add(r)}return e}function Ys(t,e){const n=t.toLowerCase(),s=mi(t)?.split("-")[0]?.toLowerCase();return!s||s!==n||!pi(s)?!1:Ml(e).has(s)}function _l(t){return!t||!/^[a-z]{2}$/i.test(t)?!1:!Ys(t,void 0)}function Rl(t){const e=t.split("/").map(s=>{try{return decodeURIComponent(s.trim())}catch{return}}).filter(s=>!!s),n=e[0],i=e[1];return n&&i&&_l(n)?[n,i]:n?[n]:[]}function Nl(t,e){if(e?.urlPath!==!1&&t)for(const n of Rl(t)){if(!kl.test(n)||!n.includes("-")&&!n.includes("_")&&!Ys(n,e))continue;const i=Jt(n,"url_path");if(i)return i}}function Ll(t){const e=t?.trim().toLowerCase();if(!e)return;const n=e.split(".").filter(Boolean).pop(),i=n?Al[n]:void 0;return i?Jt(i,"url_domain"):void 0}function Dl(t){return Jt(t?.documentElement?.lang,"html_lang")}function Pl(t){for(const e of t?.languages??[]){const n=Jt(e,"navigator");if(n)return n}return Jt(t?.language,"navigator")}function Xs(){return{location:typeof globalThis.location=="object"?globalThis.location:void 0,document:typeof globalThis.document=="object"?globalThis.document:void 0,navigator:typeof globalThis.navigator=="object"?globalThis.navigator:void 0}}function Qt(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Zt(t){const e={};for(const[n,i]of Object.entries(t))i!==void 0&&(e[n]=i);return e}function zl(t){if(!Qt(t))return;const e=Zt(t);return Object.keys(e).length>0?e:void 0}function Ol(t,e){const n=Zt({...t??{},...e??{}}),i=t?.interactionContext,s=e?.interactionContext;if(Qt(i)||Qt(s)){const r=Zt({...Qt(i)?Zt(i):{},...Qt(s)?Zt(s):{}});Object.keys(r).length>0&&(n.interactionContext=r)}return Object.keys(n).length>0?n:void 0}function $l(t){return t.languageDetection!==!1&&t.languageDetection?.enabled===!0}function Ul(t){return $l(t)?Fl(Xs(),t.languageDetection===!1?void 0:t.languageDetection):void 0}function Fl(t=Xs(),e){if(e?.enabled===!1)return;const n=Nl(t.location?.pathname,e)??Ll(t.location?.hostname)??Dl(t.document)??Pl(t.navigator);return n?{...n}:void 0}function Js(t){const e=Ul(t),n=zl(t.sessionMetadata);return Ol(e,n)}function fi(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Qs(t,e){const n=t[e];if(typeof n!="string")return;const i=n.trim();return i.length>0?i:void 0}function jl(t){if(typeof t!="string")return;const e=t.trim();return e.length>0?e:void 0}function Ze(){return{system:"artemis"}}function An(t){const e=jl(t);return{system:"integration",...e?{provider:e}:{}}}function vt(t){if(fi(t)){if(t.system==="artemis")return Ze();if(t.system==="integration")return An(t.provider)}}function Bl(t){if(t.source!=="agent-transfer")return;const e=Qs(t,"direction");if(e==="agent_to_user"||e==="system_to_user")return An(t.provider);if(e==="user_to_agent")return Ze()}function Hl(t,e){const n=Qs(e,"agentTransferEventType");if(n){if(n==="transfer_active"||t==="user")return Ze();if(t==="assistant"||t==="system")return An(e.agentTransferProvider??e.agentTransferSource??e.provider)}}function et(t){const e=vt(t.messageSource);if(e)return e;const n=fi(t.metadata)?t.metadata:void 0;if(!n)return Ze();const i=vt(n.messageSource);if(i)return i;const s=fi(n.custom)?Bl(n.custom):void 0;return s||(Hl(t.role,n)??Ze())}const ql="actionSubmit";function gi(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function In(t){if(!gi(t)||typeof t.actionId!="string"||!t.actionId.trim())return;const e=t.status==="pending"||t.status==="submitted"||t.status==="failed"?t.status:"submitted";return{actionId:t.actionId,status:e,...typeof t.value=="string"?{value:t.value}:{},...typeof t.submittedAt=="number"?{submittedAt:t.submittedAt}:{}}}function Ve(t){const e=In(t?.submitted);return!!(e&&e.status!=="failed")}function Zs(t,e){const n=In(t?.submitted);return!!(n&&n.status!=="failed"&&n.actionId===e)}function bi(t,e){return{...t,submitted:e}}function er(t){const n=(gi(t?.custom)?t.custom:void 0)?.[ql];if(!gi(n)||typeof n.renderId!="string")return;const i=In(n);return i?{...i,renderId:n.renderId}:void 0}function Wl(t){const e=new Map;for(const n of[...t].sort((i,s)=>i.timestamp.getTime()-s.timestamp.getTime())){const i=er(n.metadata);if(i&&!e.has(i.renderId)){const{renderId:s,...r}=i;e.set(i.renderId,r)}}return e.size===0?t:t.map(n=>{const i=n.actions,s=i?.renderId;if(!s)return n;const r=e.get(s);return r?{...n,actions:bi(i,r)}:n})}function je(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Vl(t){if(t!==void 0)return typeof t=="string"?t:JSON.stringify(t)}function Gl(t){return t==="button"||t==="select"||t==="input"}function Kl(t){return t==="text"||t==="number"||t==="date"||t==="time"||t==="email"}function Yl(t){return!je(t)||typeof t.id!="string"||typeof t.label!="string"?null:{id:t.id,label:t.label,...typeof t.description=="string"?{description:t.description}:{}}}function tr(t){if(!je(t)||typeof t.id!="string"||typeof t.label!="string")return null;const e=Gl(t.type)?t.type:null,n=e??"button",i=Array.isArray(t.options)?t.options.map(o=>Yl(o)).filter(o=>o!==null):void 0,s=Vl(t.payload??t.value??(e?void 0:t.id)),r=n==="button"&&typeof t.url=="string"&&t.url.trim()?t.url:void 0;return{id:t.id,type:n,label:t.label,...s!==void 0?{value:s}:{},...r!==void 0?{url:r}:{},...typeof t.description=="string"?{description:t.description}:{},...i&&i.length>0?{options:i}:{},...Kl(t.input_type)?{input_type:t.input_type}:{},...typeof t.placeholder=="string"?{placeholder:t.placeholder}:{},...typeof t.required=="boolean"?{required:t.required}:{}}}function Mn(t){if(!(!je(t)&&!Array.isArray(t))){if(Array.isArray(t)){const e=t.map(n=>tr(n)).filter(n=>n!==null);return e.length>0?{elements:e}:void 0}if(Array.isArray(t.elements)){const e=t.elements.map(i=>tr(i)).filter(i=>i!==null),n=In(t.submitted);return e.length>0?{elements:e,...typeof t.submit_label=="string"?{submit_label:t.submit_label}:{},...typeof t.submit_id=="string"?{submit_id:t.submit_id}:{},...typeof t.renderId=="string"?{renderId:t.renderId}:{},...n?{submitted:n}:{}}:void 0}}}function _n(t){if(!je(t))return;const e=typeof t.plain_text=="string"?t.plain_text:typeof t.plainText=="string"?t.plainText:void 0;return{...t,...e?{plain_text:e,plainText:e}:{}}}function Xl(t){const e=typeof t.title=="string"?t.title:void 0,n=typeof t.body=="string"?t.body:void 0,i=Array.isArray(t.fields)?t.fields.filter(r=>je(r)).map(r=>{const o=typeof r.label=="string"?r.label:"Field",a=typeof r.value=="string"||typeof r.value=="number"?String(r.value):"";return`- **${o}:** ${a}`}):[],s=[e?`### ${e}`:void 0,n,...i].filter(r=>typeof r=="string"&&r.trim().length>0).join(`

`);return s.trim().length>0?{...t,markdown:s}:void 0}function Jl(t){const e=Array.isArray(t.replies)?t.replies.map((n,i)=>typeof n=="string"?{id:n.toLowerCase().replace(/[^a-z0-9_-]/g,"_"),label:n}:je(n)&&typeof n.label=="string"?{id:typeof n.id=="string"?n.id:`reply-${i}`,label:n.label}:null).filter(n=>n!==null):[];return e.length>0?{...t,quick_replies:e}:void 0}function Rn(t){if(je(t))return typeof t.markdown=="string"?t:t.type==="card"?Xl(t):t.type==="quick_replies"?Jl(t):t}function Ql(t){if(!Array.isArray(t))return;const e=t.filter(n=>typeof n=="string");return e.length>0?e:void 0}function Zl(t){if(!je(t)||typeof t.name!="string"||t.name.trim().length===0||!Object.prototype.hasOwnProperty.call(t,"payload"))return null;const e=Ql(t.targets);return{...t,name:t.name,payload:t.payload,...e?{targets:e}:{},...typeof t.fallbackText=="string"?{fallbackText:t.fallbackText}:{},...typeof t.schemaRef=="string"?{schemaRef:t.schemaRef}:{}}}function Nn(t){if(!Array.isArray(t))return;const e=t.map(n=>Zl(n)).filter(n=>n!==null);return e.length>0?e:void 0}function en(t){if(!je(t))return;const e=Rn(t.richContent),n=Mn(t.actions),i=Nn(t.renderables),s=_n(t.voiceConfig);return{...t,...typeof t.text=="string"?{text:t.text}:{},...Array.isArray(t.rawContent)?{rawContent:t.rawContent}:{},...e?{richContent:e}:{},...n?{actions:n}:{},...i?{renderables:i}:{},...s?{voiceConfig:s}:{},...je(t.localization)?{localization:t.localization}:{},...je(t.metadata)?{metadata:t.metadata}:{}}}const ed="sdk-auth",td="sdk-ticket";function nd(t){return[ed,t]}function id(t){return[td,t]}const nr=15e3;function yi(t){if(t==="cross_channel_recall"||t==="live_transcript_sync")return t;throw new TypeError(`Unsupported omnichannel capability: ${String(t)}`)}const sd=1e4,rd=5e3,ir=3,sr=1e3,od=3e4,rr=4096;class Se extends Error{constructor(e,n,i=!1){super(n),this.code=e,this.retryable=i,this.name="LiveSessionError",Object.setPrototypeOf(this,new.target.prototype)}code;retryable}const or={source:null,expected:!1,pending:!1,rendered:!1,failed:!1};function vi(t){return{...t}}function ar(t){return t==="dsl_on_start"}function Si(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)?t:null}function ad(t){const e=Si(t.initialAssistantMessage),n=ar(e?.source)?e.source:null,i=n!==null&&e?.expected===!0;return{source:n,expected:i,pending:i,rendered:!1,failed:!1}}function cr(t){const e=Si(t);if(!e)return;const n={...e},i=Si(e.contactCenter);return i?n.contactCenter={...i}:delete n.contactCenter,Object.keys(n).length>0?n:void 0}function cd(t,e){const n=ar(e.source)?e.source:t.source;if(n!==t.source)return t;const i=typeof e.status=="string"?e.status:"completed",s=e.rendered===!0;return{source:n,expected:t.expected,pending:!1,rendered:t.rendered||s,failed:t.failed||i==="failed"}}function ld(t){const e=t?.initialMessage;if(e===void 0)return;if(typeof e!="string")throw new TypeError("SDK connect initialMessage must be a string.");const n=e.trim();if(n){if(n.length>rr)throw new RangeError(`SDK connect initialMessage must be ${rr} characters or fewer.`);return n}}function dd(t){const e=ld(t);return e?{initialMessage:e}:void 0}function ud(t,e){const n=globalThis.console;typeof n?.log=="function"&&n.log(t,...e)}function hd(t){if(t.webSocketConstructor)return t.webSocketConstructor;if(typeof globalThis.WebSocket<"u")return globalThis.WebSocket;throw new Error("WebSocket is not available in this runtime. Pass webSocketConstructor in the SDK config.")}class lr extends ke{ws=null;config;httpEndpoint;wsEndpoint;tokenManager;webSocketConstructor;sessionId=null;resolvedProjectId=null;resolvedChannelId=null;isSessionReady=!1;sessionCapabilities=void 0;initialAssistantMessageState=vi(or);reconnectAttempts=0;maxReconnectAttempts=5;reconnectTimeout=null;connectPromise=null;pendingConnectResolve=null;pendingConnectReject=null;pendingConnectTimeout=null;endSessionCloseTimeout=null;connectAbortController=null;shouldReconnect=!0;webSocketOpenedAtMs=null;activeLiveSessionId=null;liveJoinToken=void 0;liveTranscriptMode=null;transcriptItemHandlers=new Set;participantChangeHandlers=new Set;liveSessionEndedHandlers=new Set;constructor(e,n){super(),this.config=e,this.httpEndpoint=hi(e.endpoint),this.wsEndpoint=Cl(e.endpoint),this.tokenManager=n,this.webSocketConstructor=hd(e),this.on("message",i=>{this.handleOmnichannelMessage(i)})}async connect(e){const n=dd(e);if(n?.initialMessage&&(this.isConnectionReady()||this.connectPromise))throw new Error("SDK connect initialMessage must be supplied before a WebSocket connection starts.");if(this.isConnectionReady())return;if(this.connectPromise)return this.connectPromise;this.shouldReconnect=!0;const i=new AbortController;return this.connectAbortController=i,this.connectPromise=this.openConnection(i.signal,n).finally(()=>{this.connectAbortController===i&&(this.connectAbortController=null),this.connectPromise=null}),this.connectPromise}async reconnect(e={}){const n=e.freshSession?null:this.activeLiveSessionId?{sessionId:this.activeLiveSessionId,joinToken:this.liveJoinToken}:null;this.disconnect(),e.freshSession&&this.tokenManager.requestNewSession(),await this.connect(),n&&await this.joinLiveSession(n.sessionId,n.joinToken)}disconnect(){this.shouldReconnect=!1,this.tokenManager.stopAutoRefresh(),this.abortPendingConnectionAttempt(),this.clearEndSessionCloseTimeout(),this.rejectPendingConnect(new Error("Client disconnected before session_start")),this.reconnectTimeout&&(clearTimeout(this.reconnectTimeout),this.reconnectTimeout=null),this.ws&&(this.ws.close(1e3,"Client disconnect"),this.ws=null),this.clearLiveSession(),this.resetSessionState()}endSession(){if(this.shouldReconnect=!1,this.tokenManager.stopAutoRefresh(),!this.isConnectionReady()||!this.ws){this.disconnect();return}try{this.send({type:"end_session"}),this.armEndSessionCloseFallback()}catch(e){this.log("Failed to send end_session frame; disconnecting:",e),this.disconnect()}}send(e){if(!this.isConnectionReady()||!this.ws)throw new Error("Not connected");this.ws.send(JSON.stringify(e)),this.emit("clientMessageSent",e)}isConnected(){return this.isConnectionReady()}getSessionId(){return this.sessionId}getProjectId(){return this.resolvedProjectId??this.config.projectId??""}getChannelId(){return this.resolvedChannelId}getScope(){return this.tokenManager.getScope()}getInitialAssistantMessageState(){return vi(this.initialAssistantMessageState)}getSessionCapabilities(){return cr(this.sessionCapabilities)}async getAuthToken(){return this.tokenManager.getToken()}getEndpoint(){return this.httpEndpoint}async discoverLiveSession(){if(!this.isConnected())throw new Se("SDK_NOT_CONNECTED","Not connected");return new Promise((e,n)=>{const i=setTimeout(()=>{s(),this.liveTranscriptMode=null,e(null)},5e3),s=()=>{clearTimeout(i),this.off("message",r)},r=o=>{if(o.type==="live_session_discovered"){s();const a=this.asRecord(o),c=this.asRecord(a.data),l=Object.keys(c).length>0?c:a,u=this.parseParticipants(l.participants),h={sessionId:l.sessionId||"",participants:u,liveSyncState:this.parseLiveSyncState(l.liveSyncState),...l.joinMode==="prompt"||l.joinMode==="auto"?{joinMode:l.joinMode}:{},...l.transcriptMode==="final_only"||l.transcriptMode==="interim"?{transcriptMode:l.transcriptMode}:{}};this.liveTranscriptMode=h.transcriptMode??"final_only",e(h)}else if(o.type==="live_session_not_found")s(),this.liveTranscriptMode=null,e(null);else if(o.type==="live_session_discovery_error"){s(),this.liveTranscriptMode=null;const a=this.asRecord(o),c=this.asRecord(a.error),l=typeof c.code=="string"?c.code:"LIVE_SESSION_DISCOVERY_FAILED",u=typeof c.message=="string"?c.message:"Live session discovery failed";n(new Se(l,u,c.retryable===!0))}};this.on("message",r),this.send({type:"discover_live_session",sessionId:this.sessionId})})}async joinLiveSession(e,n,i){if(!this.isConnected())throw new Se("SDK_NOT_CONNECTED","Not connected");return new Promise((s,r)=>{const o=setTimeout(()=>{a(),r(new Se("JOIN_TIMEOUT","Join live session timeout"))},1e4),a=()=>{clearTimeout(o),this.off("message",u)};let c=[],l=this.liveTranscriptMode??"final_only";const u=h=>{if(h.type==="transcript_backfill"){const g=this.asRecord(h);c=this.parseTranscriptItems(g.items);return}if(h.type==="live_session_joined"){a();const g=this.asRecord(h);(g.transcriptMode==="final_only"||g.transcriptMode==="interim")&&(l=g.transcriptMode);const S=this.filterTranscriptItemsForMode(Array.isArray(g.backfill)?this.parseTranscriptItems(g.backfill):c,l),k=this.parseParticipants(g.participants);this.activeLiveSessionId=e,this.liveJoinToken=n,this.liveTranscriptMode=l;const D={success:!0,backfill:S,participants:k,...g.transcriptMode==="final_only"||g.transcriptMode==="interim"?{transcriptMode:l}:{}};s(D)}else if(h.type==="live_session_join_error"){a();const g=this.asRecord(h),S=this.asRecord(g.error),k=typeof g.error=="string"&&g.error||typeof S.message=="string"&&S.message||"Failed to join live session",D=typeof S.code=="string"&&S.code?S.code:"JOIN_FAILED";r(new Se(D,k,S.retryable===!0))}};this.on("message",u),this.send({type:"join_live_session",targetSessionId:e,...n?{joinToken:n}:{},...i?{surface:i}:{}})})}onTranscriptItem(e){return this.transcriptItemHandlers.add(e),()=>{this.transcriptItemHandlers.delete(e)}}publishTranscriptItem(e){const n=this.filterTranscriptItemsForMode([e]);n.length>0&&this.emitTranscriptItem(n[0],"Transcript item handler error:")}onParticipantChange(e){return this.participantChangeHandlers.add(e),()=>{this.participantChangeHandlers.delete(e)}}onLiveSessionEnded(e){return this.liveSessionEndedHandlers.add(e),()=>{this.liveSessionEndedHandlers.delete(e)}}getActiveLiveSessionId(){return this.activeLiveSessionId}getLiveTranscriptMode(){return this.liveTranscriptMode}async getOmnichannelConsent(e,n){const i=new URLSearchParams;return e!==void 0&&i.set("contactId",this.requireOmnichannelValue(e,"contactId")),i.set("capability",yi(n)),this.requestOmnichannel(`consent?${i.toString()}`)}async grantOmnichannelConsent(e){return this.requestOmnichannel("consent/grant",{method:"POST",body:JSON.stringify({...e.contactId!==void 0?{contactId:this.requireOmnichannelValue(e.contactId,"contactId")}:{},capability:yi(e.capability),...e.policyVersion?{policyVersion:e.policyVersion}:{}})})}async revokeOmnichannelConsent(e){return this.requestOmnichannel("consent/revoke",{method:"POST",body:JSON.stringify({...e.contactId!==void 0?{contactId:this.requireOmnichannelValue(e.contactId,"contactId")}:{},capability:yi(e.capability)})})}getTypedInterruptTargetSessionId(){return this.activeLiveSessionId??this.sessionId}clearLiveSession(){this.activeLiveSessionId=null,this.liveJoinToken=void 0,this.liveTranscriptMode=null}asRecord(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}parseLiveSyncState(e){return e==="idle"||e==="ended"?e:"active"}normalizeSourceChannel(e){return e==="voice"?"voice":e==="system"?"system":"text"}normalizeInputMode(e,n,i="user"){return e==="speech"||e==="voice"?"speech":e==="typed"?"typed":e==="system"||e==="tool"||i==="assistant"||n==="system"?"system":n==="voice"?"speech":"typed"}parseMessageMetadata(e){if(e&&typeof e=="object"&&!Array.isArray(e))return e}parseCitations(e){if(!Array.isArray(e))return;const n=e.filter(i=>{const s=this.asRecord(i);return typeof s.index=="number"&&Number.isFinite(s.index)&&s.index>0&&typeof s.title=="string"&&s.title.trim().length>0&&typeof s.url=="string"&&s.url.trim().length>0&&(s.sourceType==="connector"||s.sourceType==="upload"||s.sourceType==="crawled")});return n.length>0?n:void 0}parseTranscriptItems(e){return Array.isArray(e)?e.map(n=>{const i=this.asRecord(n),s=i.role==="user"||i.role==="assistant"||i.role==="system"?i.role:"system",r=this.normalizeSourceChannel(i.sourceChannel??i.channel),o=i.timestamp?new Date(i.timestamp):new Date,a=this.parseMessageMetadata(i.metadata),c=en(i.contentEnvelope),l=this.parseCitations(i.citations);return{id:i.id||"",sessionId:i.sessionId||"",role:s,content:i.content||"",...c?{contentEnvelope:c}:{},...a?{metadata:a}:{},...l?{citations:l}:{},messageSource:vt(i.messageSource)??et({role:s,metadata:a}),channel:r,sourceChannel:r,inputMode:this.normalizeInputMode(i.inputMode,r,s),sequence:typeof i.sequence=="number"?i.sequence:0,timestamp:Number.isNaN(o.getTime())?new Date:o,final:i.final!==!1}}):[]}parseParticipants(e){return Array.isArray(e)?e.map(n=>{const i=this.asRecord(n),s=this.normalizeSourceChannel(i.channel??i.surface),r=i.attachedAt?new Date(i.attachedAt):i.joinedAt?new Date(i.joinedAt):new Date,o=i.surface==="voice"||i.surface==="web"||i.surface==="mobile"||i.surface==="api"?i.surface:s==="voice"?"voice":"web";return{participantId:(i.participantId??i.id)||"",sessionId:i.sessionId||"",contactId:i.contactId||"",surface:o,channel:s,mode:this.normalizeInputMode(i.mode,s),interactive:i.interactive!==!1,attachedAt:Number.isNaN(r.getTime())?new Date:r,...typeof i.label=="string"&&i.label.length>0?{label:i.label}:{}}}):[]}handleMessage(e){if(e.type==="session_start"){this.tokenManager.confirmSessionStarted();const n=this.tokenManager.getScope();this.sessionId=e.sessionId,this.resolvedProjectId=typeof e.projectId=="string"?e.projectId:n?.projectId??null,this.resolvedChannelId=typeof e.channelId=="string"?e.channelId:n?.channelId??null,this.sessionCapabilities=cr(e.capabilities),this.initialAssistantMessageState=ad(e),this.isSessionReady||(this.isSessionReady=!0,this.reconnectAttempts=0,this.tokenManager.startAutoRefresh({onError:i=>{this.emit("error",{error:i})}}),this.emit("connected",void 0),this.resolvePendingConnect(),this.log("Connected",{sessionStartDelayMs:this.webSocketOpenedAtMs===null?void 0:Date.now()-this.webSocketOpenedAtMs})),this.log("Session started:",this.sessionId)}else e.type==="initial_assistant_message_status"&&(this.initialAssistantMessageState=cd(this.initialAssistantMessageState,e));this.emit("message",e)}handleOmnichannelMessage(e){const n=e;switch(e.type){case"transcript_item":{const i=this.filterTranscriptItemsForMode(this.parseTranscriptItems([n.item??n]));i.length>0&&this.emitTranscriptItem(i[0],"Transcript item handler error:");break}case"transcript_backfill":{const i=this.filterTranscriptItemsForMode(this.parseTranscriptItems(n.items));for(const s of i)this.emitTranscriptItem(s,"Transcript backfill handler error:");break}case"participant_attached":{const i=this.parseParticipants([n.participant??n]);if(i.length>0){const s={type:"attached",participant:i[0]};for(const r of this.participantChangeHandlers)try{r(s)}catch(o){this.log("Participant change handler error:",o)}}break}case"participant_detached":{const i=this.parseParticipants([n.participant??n]);if(i.length>0){const s={type:"detached",participant:i[0]};for(const r of this.participantChangeHandlers)try{r(s)}catch(o){this.log("Participant change handler error:",o)}}break}case"live_session_ended":{this.log("Live session ended:",n.sessionId);const i=typeof n.sessionId=="string"?n.sessionId:"",s=typeof n.reason=="string"&&n.reason?n.reason:"session_ended";this.activeLiveSessionId=null,this.liveJoinToken=void 0,this.liveTranscriptMode=null;for(const r of this.liveSessionEndedHandlers)try{r({sessionId:i,reason:s})}catch(o){this.log("Live session ended handler error:",o)}break}}}emitTranscriptItem(e,n){for(const i of this.transcriptItemHandlers)try{i(e)}catch(s){this.log(n,s)}}filterTranscriptItemsForMode(e,n=this.liveTranscriptMode??"final_only"){return n==="interim"?e:e.filter(i=>i.final)}requireOmnichannelValue(e,n){const i=e.trim();if(!i)throw new TypeError(`Omnichannel ${n} is required.`);return i}async requestOmnichannel(e,n={}){const i=await this.tokenManager.getToken(),s=this.getProjectId()||this.tokenManager.getScope()?.projectId;if(!s)throw new Se("PROJECT_REQUIRED","Runtime project scope is required");const r=new Headers(n.headers);r.set("X-SDK-Token",i),n.body!==void 0&&!r.has("Content-Type")&&r.set("Content-Type","application/json");const o=new AbortController,a=setTimeout(()=>o.abort(),nr);let c;try{c=await fetch(`${this.httpEndpoint}/api/projects/${encodeURIComponent(s)}/omnichannel/${e}`,{...n,headers:r,signal:o.signal})}catch(u){throw o.signal.aborted?new Se("OMNICHANNEL_REQUEST_TIMEOUT","Omnichannel request timed out"):u}finally{clearTimeout(a)}let l={};try{const u=await c.json();l=this.asRecord(u)}catch{}if(!c.ok||l.success===!1){const u=this.asRecord(l.error),h=typeof u.code=="string"&&u.code?u.code:"CONSENT_REQUEST_FAILED",g=typeof u.message=="string"&&u.message?u.message:`Omnichannel request failed: ${c.status}`;throw new Se(h,g)}if(!Object.prototype.hasOwnProperty.call(l,"data"))throw new Se("CONSENT_REQUEST_FAILED","Runtime returned an invalid response");return l.data}async requestSdkContinuity(e,n={}){const i=await this.tokenManager.getToken(),s=new Headers(n.headers);s.set("X-SDK-Token",i),n.body!==void 0&&!s.has("Content-Type")&&s.set("Content-Type","application/json");const r=new AbortController,o=setTimeout(()=>r.abort(),nr);let a;try{a=await fetch(`${this.httpEndpoint}/api/v1/sdk/continuity/${e}`,{...n,headers:s,signal:r.signal})}catch(l){throw r.signal.aborted?new Se("CONTINUITY_REQUEST_TIMEOUT","Continuity request timed out"):l}finally{clearTimeout(o)}let c={};try{c=this.asRecord(await a.json())}catch{}if(!a.ok||c.success===!1){const l=this.asRecord(c.error),u=typeof l.code=="string"?l.code:"CONTINUITY_FAILED",h=typeof l.message=="string"?l.message:"Continuity request failed";throw new Se(u,h,l.retryable===!0)}if(!Object.prototype.hasOwnProperty.call(c,"data"))throw new Se("CONTINUITY_FAILED","Runtime returned an invalid continuity response");return c.data}async continueFromInvitation(e,n){if(!this.isConnected())throw new Se("SDK_NOT_CONNECTED","Not connected");if(n!=="web"&&n!=="mobile")throw new TypeError(`Unsupported continuity surface: ${String(n)}`);const i=await this.requestSdkContinuity("invitations/exchange",{method:"POST",body:JSON.stringify({code:this.requireOmnichannelValue(e,"invitation code"),surface:n})});if(i.joinGrant){const s=await this.joinLiveSession(i.joinGrant.sessionId,i.joinGrant.token,n);return{...i,joinResult:s}}return i}async continueFromNotification(e){if(!this.isConnected())throw new Se("SDK_NOT_CONNECTED","Not connected");const n=await this.requestSdkContinuity("invitations/resolve",{method:"POST",body:JSON.stringify({notificationReference:this.requireOmnichannelValue(e,"notification reference"),surface:"mobile"})});if(n.joinGrant){const i=await this.joinLiveSession(n.joinGrant.sessionId,n.joinGrant.token,"mobile");return{...n,joinResult:i}}return n}async submitContinuityInvitation(e,n){if(!this.isConnected())throw new Se("SDK_NOT_CONNECTED","Not connected");const i=this.requireOmnichannelValue(e,"invitation id");return this.requestSdkContinuity(`invitations/${encodeURIComponent(i)}/submissions`,{method:"POST",body:JSON.stringify(n)})}async openConnection(e,n){const i=await this.tokenManager.getToken();this.throwIfConnectionAttemptAborted(e);const s=await this.resolveWebSocketProtocols(i,e,n);this.throwIfConnectionAttemptAborted(e);const r=this.config.wsPath?.trim()||"/ws/sdk",o=r.startsWith("/")?r:`/${r}`,a=`${this.wsEndpoint}${o}`;return new Promise((c,l)=>{this.log("Connecting to",a),this.resetSessionState(),this.ws=new this.webSocketConstructor(a,s),this.armPendingConnect(c,l),this.ws.onopen=()=>{this.webSocketOpenedAtMs=Date.now(),this.log("WebSocket opened; waiting for session_start")},this.ws.onmessage=u=>{try{const h=JSON.parse(String(u.data));this.handleMessage(h)}catch(h){this.log("Failed to parse message:",h)}},this.ws.onclose=u=>{this.clearEndSessionCloseTimeout(),this.ws=null,this.tokenManager.stopAutoRefresh(),this.shouldInvalidateTokenForClose(u)&&this.tokenManager.invalidateToken(),this.resetSessionState(),this.rejectPendingConnect(this.createSessionStartCloseError(u)),this.emit("disconnected",void 0),this.log("Disconnected",u.code,u.reason),this.shouldReconnect&&this.attemptReconnect()},this.ws.onerror=()=>{const u=new Error("WebSocket error");this.emit("error",{error:u}),this.rejectPendingConnect(u)}})}async resolveWebSocketProtocols(e,n,i){try{const s=Js(this.config),r=i?.initialMessage,o={...s?{sessionMetadata:s}:{},...r?{initialMessage:r}:{}};for(let a=0;a<=ir;a++){this.throwIfConnectionAttemptAborted(n);const c=await fetch(`${this.httpEndpoint}/api/v1/sdk/ws-ticket`,{method:"POST",headers:{"Content-Type":"application/json","X-SDK-Token":e},body:JSON.stringify(o),signal:n});if(!c.ok){if(this.shouldUseLegacyWebSocketAuth(c.status)){if(r)throw new Error("WebSocket ticket endpoint is required when connect initialMessage is provided");return this.log("WebSocket ticket endpoint unavailable; using deprecated session-token auth"),nd(e)}if(c.status===429&&a<ir){const g=await this.resolveWebSocketTicketRetryAfterMs(c);this.log("WebSocket ticket rate limited; retrying in",g,"ms"),await this.delay(g,n);continue}throw new Error(`WebSocket ticket request failed with status ${c.status}`)}const l=await c.json();if(typeof l!="object"||l===null)throw new Error("WebSocket ticket response was invalid");const u=l,h=typeof u.ticket=="string"?u.ticket.trim():"";if(!h)throw new Error("WebSocket ticket response was missing ticket");return id(h)}throw new Error("WebSocket ticket request failed after rate-limit retries")}catch(s){throw this.log("WebSocket ticket request failed",s),s}}async resolveWebSocketTicketRetryAfterMs(e){const n=this.parseRetryAfterHeaderMs(e);if(n!==null)return this.clampWebSocketTicketRetryAfterMs(n);const i=await e.json().catch(()=>null);if(typeof i=="object"&&i!==null){const s=i.retryAfterMs;if(typeof s=="number"&&Number.isFinite(s)&&s>0)return this.clampWebSocketTicketRetryAfterMs(s)}return sr}parseRetryAfterHeaderMs(e){const n=e.headers,i=n?.get("Retry-After")??n?.get("retry-after");if(!i)return null;const s=Number.parseInt(i,10);if(Number.isFinite(s)&&s>0)return s*1e3;const r=Date.parse(i);return Number.isNaN(r)?null:Math.max(0,r-Date.now())}clampWebSocketTicketRetryAfterMs(e){return Math.max(sr,Math.min(e,od))}delay(e,n){return n?.aborted?Promise.reject(this.createConnectionAttemptAbortedError()):new Promise((i,s)=>{let r=null;const o=()=>{r&&(clearTimeout(r),r=null),n?.removeEventListener("abort",a)},a=()=>{o(),s(this.createConnectionAttemptAbortedError())};r=setTimeout(()=>{o(),i()},e),n?.addEventListener("abort",a,{once:!0})})}abortPendingConnectionAttempt(){this.connectAbortController?.abort(),this.connectAbortController=null}throwIfConnectionAttemptAborted(e){if(e.aborted||!this.shouldReconnect)throw this.createConnectionAttemptAbortedError()}createConnectionAttemptAbortedError(){return new Error("Client disconnected before WebSocket connection")}shouldUseLegacyWebSocketAuth(e){return e===404||e===405||e===501}attemptReconnect(){if(this.reconnectAttempts>=this.maxReconnectAttempts){this.log("Max reconnect attempts reached");return}const e=Math.min(1e3*Math.pow(2,this.reconnectAttempts),3e4);this.reconnectAttempts++;const n=this.activeLiveSessionId,i=this.liveJoinToken;this.log("Reconnecting in",e,"ms (attempt",this.reconnectAttempts,")"),this.reconnectTimeout=setTimeout(()=>{this.connect().then(()=>{n&&(this.log("Re-joining live session after reconnect:",n),this.joinLiveSession(n,i).catch(s=>{const r=s instanceof Error?s:new Error(String(s));this.log("Failed to re-join live session after reconnect:",r.message),this.activeLiveSessionId=null,this.liveJoinToken=void 0}))}).catch(s=>{const r=s instanceof Error?s:new Error(String(s));this.emit("error",{error:r}),this.log("Reconnect failed:",r)})},e)}isConnectionReady(){return this.ws?.readyState===this.webSocketConstructor.OPEN&&this.isSessionReady}armPendingConnect(e,n){this.clearPendingConnect(),this.pendingConnectResolve=e,this.pendingConnectReject=n,this.pendingConnectTimeout=setTimeout(()=>{const i=new Error("Timed out waiting for session_start");this.rejectPendingConnect(i),this.ws?.close()},sd)}resolvePendingConnect(){if(!this.pendingConnectResolve)return;const e=this.pendingConnectResolve;this.clearPendingConnect(),e()}rejectPendingConnect(e){if(!this.pendingConnectReject)return;const n=this.pendingConnectReject;this.clearPendingConnect(),n(e)}clearPendingConnect(){this.pendingConnectTimeout&&(clearTimeout(this.pendingConnectTimeout),this.pendingConnectTimeout=null),this.pendingConnectResolve=null,this.pendingConnectReject=null}armEndSessionCloseFallback(){this.clearEndSessionCloseTimeout(),this.endSessionCloseTimeout=setTimeout(()=>{this.endSessionCloseTimeout=null,this.ws?.close(1e3,"Session ended by client")},rd)}clearEndSessionCloseTimeout(){this.endSessionCloseTimeout&&(clearTimeout(this.endSessionCloseTimeout),this.endSessionCloseTimeout=null)}resetSessionState(){this.sessionId=null,this.resolvedProjectId=null,this.resolvedChannelId=null,this.isSessionReady=!1,this.sessionCapabilities=void 0,this.initialAssistantMessageState=vi(or),this.webSocketOpenedAtMs=null}shouldInvalidateTokenForClose(e){return e.code===4001||e.code===4003||e.code===4010}createSessionStartCloseError(e){const n=[`code=${e.code}`];return e.reason&&n.push(`reason=${e.reason}`),new Error(`WebSocket closed before session_start (${n.join(", ")})`)}log(...e){this.config.debug&&ud("[AgentSDK:Session]",e)}}const dr=200,ur=4096,hr=32,pr=128,mr=512,fr=16;function gr(t){return t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"}function br(t,e){if(typeof t=="number"&&!Number.isFinite(t))throw new TypeError(`Invalid ${e}: numbers must be finite.`);if(typeof t=="string"&&t.length>mr)throw new TypeError(`Invalid ${e}: strings must be ${String(mr)} characters or fewer.`)}function yr(t){const e=t?.trim();return e&&e.length>0?e:void 0}function pd(t){const e=yr(t.userId),n={...e?{userId:e}:{},...t.customAttributes?{customAttributes:t.customAttributes}:{}};return JSON.stringify(n)}function vr(t){if(!t)return;const e=yr(t.userId);if(e&&e.length>dr)throw new TypeError(`Invalid userContext.userId: must be ${String(dr)} characters or fewer.`);const n=t.customAttributes;if(!n)return;const i=Object.entries(n);if(i.length>hr)throw new TypeError(`Invalid userContext.customAttributes: at most ${String(hr)} entries are allowed.`);for(const[r,o]of i){if(r.length===0)throw new TypeError("Invalid userContext.customAttributes: keys must not be empty.");if(r.length>pr)throw new TypeError(`Invalid userContext.customAttributes.${r}: keys must be ${String(pr)} characters or fewer.`);if(Array.isArray(o)){if(o.length>fr)throw new TypeError(`Invalid userContext.customAttributes.${r}: arrays must contain at most ${String(fr)} items.`);for(const a of o){if(!gr(a))throw new TypeError(`Invalid userContext.customAttributes.${r}: arrays must contain only primitive values.`);br(a,`userContext.customAttributes.${r}`)}continue}if(!gr(o))throw new TypeError(`Invalid userContext.customAttributes.${r}: expected a primitive value or primitive array.`);br(o,`userContext.customAttributes.${r}`)}if(new TextEncoder().encode(pd(t)).length>ur)throw new TypeError(`Invalid userContext: serialized payload must be ${String(ur)} bytes or fewer.`)}const we={enabled:!0,fillers:!0,thoughtSummaries:!1,actionProgress:!0,systemNotices:!0,debugDetails:!1,includeModelSummaries:!1,includeReasonFallback:!1,decisions:!1,toolPreview:"off",debugMode:"off",exposeToolNames:!1,exposeAgentNames:!1,exposeWorkflowNames:!1,redactSecrets:!0,maxTextChars:240};function md(t){if(!fd(t))return;const e=gd(t.toolPreview),n=bd(t.debugMode),i=yd(t.maxTextChars);return{enabled:ze(t.enabled,we.enabled),fillers:ze(t.fillers,we.fillers),thoughtSummaries:ze(t.thoughtSummaries,we.thoughtSummaries),actionProgress:ze(t.actionProgress,we.actionProgress),systemNotices:ze(t.systemNotices,we.systemNotices),debugDetails:ze(t.debugDetails,we.debugDetails),includeModelSummaries:ze(t.includeModelSummaries,we.includeModelSummaries),includeReasonFallback:ze(t.includeReasonFallback,we.includeReasonFallback),decisions:ze(t.decisions,we.decisions),toolPreview:e,debugMode:n,exposeToolNames:ze(t.exposeToolNames,we.exposeToolNames),exposeAgentNames:ze(t.exposeAgentNames,we.exposeAgentNames),exposeWorkflowNames:ze(t.exposeWorkflowNames,we.exposeWorkflowNames),redactSecrets:!0,maxTextChars:i}}function Sr(t){return t??we}function Be(t,e){return t.enabled&&t[e]===!0}function St(t,e){return t.length<=e?t:e<=1?t.slice(0,e):`${t.slice(0,e-3)}...`}function fd(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function ze(t,e){return typeof t=="boolean"?t:e}function gd(t){return t==="redacted_summary"||t==="redacted_preview"||t==="off"?t:we.toolPreview}function bd(t){return t==="off"||t==="thoughts"||t==="full"?t:we.debugMode??"off"}function yd(t){return typeof t!="number"||!Number.isFinite(t)?we.maxTextChars:Math.max(40,Math.min(4e3,Math.trunc(t)))}const vd=256,Sd=2048,wd=512,Ed=4096,xd=["primaryColor","primaryHoverColor","primaryForegroundColor","headerBackgroundColor","headerTextColor","textColor","textMutedColor","backgroundColor","surfaceColor","borderColor","userBubbleColor","userBubbleTextColor","assistantBubbleColor","assistantBubbleTextColor","composeBarBackgroundColor","composeBarTextColor","composeBarPlaceholderColor","launcherBackgroundColor","launcherIconColor"],Cd=["backgroundImage","logoUrl"],kd=["fontFamily"],Td=["assistantName","launcherLabel","launcherWelcomeMessage"],Ad=["borderRadius","baseFontSize","launcherRadius","offset"],Id=["attachmentButtonEnabled","launcherWelcomeEnabled","resizable","darkMode","messageTimestampEnabled"],Md={messageBubbleRadius:["xs","s","m","l","xl"],density:["compact","comfortable","spacious"],launcherVariant:["icon","icon-label","text"],launcherIcon:["chat","sparkle","smile","help","star"],launcherShape:["circle","rounded","square"],launcherSize:["s","m","l"],messageTimestampVisibility:["always","interaction"],messageTimestampPosition:["above","below"],messageTimestampTimeFormat:["locale","12h","24h"],messageTimestampDateFormat:["locale","mm-dd-yy","dd-mm-yy","mmm-dd-yyyy"]},_d=new Set(xd),Rd=new Set(Cd),Nd=new Set(kd),Ld=new Set(Td),Dd=new Set(Ad),Pd=new Set(Id),zd=Object.entries(Md),Od=/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,$d=/^[a-zA-Z][a-zA-Z0-9-]*$/,Ud=/^(?:rgb|rgba|hsl|hsla|var)\(/i,Fd=/^[a-zA-Z0-9\s#.,%()+/_-]+$/,jd=/^[a-zA-Z0-9\s,"'._-]+$/,Bd=/[\u0000-\u001f\u007f<>{};@]/,Hd=/[\u0000-\u001f\u007f<>"'\\]/;function wi(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)?t:null}function qd(t){if(typeof t!="string")return wi(t);const e=t.trim();if(e.length===0)return null;try{return wi(JSON.parse(e))}catch{return null}}function Wd(t){let e=0;for(const n of t)if(n==="(")e+=1;else if(n===")"&&(e-=1,e<0))return!1;return e===0}function wr(t){if(typeof t!="string")return;const e=t.trim();if(e.length===0)return"";if(e.length>vd||Bd.test(e))return;if(Od.test(e)||$d.test(e))return e;if(!Ud.test(e))return;const n=e.toLowerCase();if(!(n.includes("url(")||n.includes("expression(")||!Wd(e)||!Fd.test(e)))return e}function Vd(t){if(typeof t!="string")return;const e=t.trim();if(e.length===0)return"";if(e.length>Sd||Hd.test(e))return;let n;try{n=new URL(e,"https://sdk-widget.invalid/")}catch{return}if(!(n.protocol!=="https:"&&n.protocol!=="http:")&&!(n.username||n.password))return e}function Gd(t){if(typeof t!="string")return;const e=t.trim();if(e.length===0)return"";if(!(e.length>wd||!jd.test(e)))return e}function Kd(t){if(typeof t=="string")return t.length<=Ed?t:void 0}function Yd(t){if(typeof t=="boolean")return t;if(typeof t!="string")return;const e=t.trim().toLowerCase();if(e==="true")return!0;if(e==="false")return!1}function Xd(t,e){if(typeof e!="string")return;const n=zd.find(([s])=>s===t);if(!n)return;const i=e.trim().toLowerCase();return n[1].includes(i)?i:void 0}function Jd(t,e){return _d.has(t)?wr(e):Rd.has(t)?Vd(e):Nd.has(t)?Gd(e):Ld.has(t)?Kd(e):Dd.has(t)?typeof e=="number"&&Number.isFinite(e)?e:void 0:t==="messageBubbleRadius"&&typeof e=="number"&&Number.isFinite(e)?e:Pd.has(t)?Yd(e):Xd(t,e)}function Er(t){const e={};if(!t)return e;for(const[n,i]of Object.entries(t)){const s=Jd(n,i);s!==void 0&&(e[n]=s)}return e}function Ei(t,e={}){const n=Er(qd(t));return Object.keys(n).length>0?n:Er(wi(e.fallback))}const xr=6e4,Qd=1e3,Cr=5e3,Zd="abl:sdk:client-session-identifier:v1",eu="csid_",tu=16,nu=/^csid_[a-f0-9]{32}$/,iu="abl:sdk:next-session-intent:v1",xi="new",kr=new Set;class Tr extends Error{status;constructor(e,n){super(n),this.name="TokenRequestError",this.status=e}}class Je extends Error{constructor(e){super(e),this.name="TokenResponseValidationError"}}function su(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Ln(t){return"apiKey"in t}function ru(t){return"bootstrapToken"in t||"bootstrapTokenProvider"in t}function Ar(t){if(typeof t!="string")throw new Error("SDK bootstrapTokenProvider must resolve to a string token.");const e=t.trim();if(!e)throw new Error("SDK bootstrap token is required.");return e}function Ir(){try{return typeof globalThis.localStorage<"u"?globalThis.localStorage:null}catch{return null}}function Ci(){try{return typeof globalThis.sessionStorage<"u"?globalThis.sessionStorage:null}catch{return null}}function ou(){try{return typeof globalThis.crypto<"u"?globalThis.crypto:null}catch{return null}}function au(t){return Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}function cu(){const t=ou();if(!t?.getRandomValues)return null;const e=new Uint8Array(tu);return t.getRandomValues(e),`${eu}${au(e)}`}function lu(){try{const t=globalThis.performance;return t?.getEntriesByType?.("navigation")?.find(i=>"type"in i)?.type==="reload"?!0:t?.navigation?.type===1}catch{return!1}}function Mr(t,e){const n=Ln(t)?t.channelId??t.channelName??t.deploymentSlug??"default":"bootstrap";return[Zd,encodeURIComponent(e),encodeURIComponent(t.projectId??"bootstrap"),encodeURIComponent(n)].join(":")}function ki(t,e){const n=Ln(t)?t.channelId??t.channelName??t.deploymentSlug??"default":"bootstrap";return[iu,encodeURIComponent(e),encodeURIComponent(t.projectId??"bootstrap"),encodeURIComponent(n)].join(":")}function du(t){const e=Ei(t);return Object.keys(e).length>0?e:void 0}function tn(t){if(t===null)return null;if(typeof t!="string")return;const e=t.trim();return e.length>0?e:null}function uu(t){if(!su(t))return;const e=du(t.theme),n=tn(t.themeId),i=tn(t.themeName),s=tn(t.placeholderText),r=tn(t.launcherWelcomeMessage),o=tn(t.connectingStatusText),a={};return e&&(a.theme=e),n!==void 0&&(a.themeId=n),i!==void 0&&(a.themeName=i),s!==void 0&&(a.placeholderText=s),r!==void 0&&(a.launcherWelcomeMessage=r),o!==void 0&&(a.connectingStatusText=o),Object.keys(a).length>0?a:void 0}function Ti(t){if(t)return{...t.theme?{theme:{...t.theme}}:{},...t.themeId!==void 0?{themeId:t.themeId}:{},...t.themeName!==void 0?{themeName:t.themeName}:{},...t.placeholderText!==void 0?{placeholderText:t.placeholderText}:{},...t.launcherWelcomeMessage!==void 0?{launcherWelcomeMessage:t.launcherWelcomeMessage}:{},...t.connectingStatusText!==void 0?{connectingStatusText:t.connectingStatusText}:{}}}function hu(t,e){return!t&&!e?!0:!t||!e?!1:JSON.stringify(t)===JSON.stringify(e)}class pu{#e;#s;#n=null;#i=null;#t=null;#o=null;#a=null;#r=!1;#c;#l=!1;constructor(e){this.#e=e,this.#s=hi(e.endpoint)}async getToken(){return this.#o?this.#o:this.#n&&!this.shouldRefresh()?this.#n:(this.#o=this.refreshOrInit().finally(()=>{this.#o=null}),this.#o)}getScope(){return this.#t?{...this.#t,permissions:[...this.#t.permissions],...this.#t.widgetConfig?{widgetConfig:Ti(this.#t.widgetConfig)}:{}}:null}getWidgetConfig(){return Ti(this.#t?.widgetConfig)??null}startAutoRefresh(e={}){this.#r=!0,this.#c=e.onError,this.scheduleAutoRefresh()}stopAutoRefresh(){this.#r=!1,this.#c=void 0,this.clearAutoRefreshTimer()}invalidateToken(){this.clearToken()}requestNewSession(){this.#l=!0,this.clearClientSessionIdentifier(),this.invalidateToken();try{Ci()?.setItem(ki(this.#e,this.#s),xi)}catch{}}confirmSessionStarted(){this.#l=!1;try{Ci()?.removeItem(ki(this.#e,this.#s))}catch{}}clearClientSessionIdentifier(){if(!Ln(this.#e)||this.#e.clientSessionIdentifier!==!0)return;const e=Ir();if(e)try{e.removeItem(Mr(this.#e,this.#s))}catch{}}async refreshOrInit(){if(!this.#n)return this.initToken();const e=this.#n;try{return await this.refreshToken(e)}catch(n){if(n instanceof Je)throw this.clearToken(),n;return!this.isExpired()&&!this.isUnauthorizedError(n)?e:(this.clearToken(),this.initToken())}}async initToken(){const e={},n=this.requestsNewSession(),i={"Content-Type":"application/json"};if(ru(this.#e))e.bootstrapToken=await this.resolveBootstrapToken(this.#e);else{this.#e.channelId?e.channelId=this.#e.channelId:this.#e.channelName&&(e.channelName=this.#e.channelName),this.#e.deploymentSlug&&(e.deploymentSlug=this.#e.deploymentSlug),this.#e.userContext&&(vr(this.#e.userContext),e.userContext=this.#e.userContext);const o=this.resolveClientSessionIdentifier();o&&(e.clientSessionIdentifier=o),i["X-Public-Key"]=this.#e.apiKey}const s=Js(this.#e);s&&(e.sessionMetadata=s),n&&(e.sessionIntent=xi);const r=await fetch(`${this.#s}/api/v1/sdk/init`,{method:"POST",headers:i,body:JSON.stringify(e)});return this.storeResponse(r,"SDK init failed")}requestsNewSession(){if(this.#l)return!0;try{return Ci()?.getItem(ki(this.#e,this.#s))===xi}catch{return!1}}async resolveBootstrapToken(e){const n=e.bootstrapTokenProvider;return Ar(typeof n=="function"?await n():e.bootstrapToken)}resolveClientSessionIdentifier(){if(!Ln(this.#e)||this.#e.clientSessionIdentifier!==!0)return;const e=Mr(this.#e,this.#s),n=Ir();try{lu()&&!kr.has(e)&&(kr.add(e),n?.removeItem(e));const s=n?.getItem(e);if(s&&nu.test(s))return s}catch{}const i=cu();if(i){try{n?.setItem(e,i)}catch{}return i}}async refreshToken(e){const n=await fetch(`${this.#s}/api/v1/sdk/refresh`,{method:"POST",headers:{"Content-Type":"application/json","X-SDK-Token":e},body:"{}"});return this.storeResponse(n,"SDK token refresh failed")}async storeResponse(e,n){if(!e.ok){const r=await e.text().catch(()=>n);throw new Tr(e.status,r||n)}const i=this.parseTokenResponse(await e.json(),n),s={...i,...i.widgetConfig===void 0&&this.#t?.widgetConfig?{widgetConfig:this.#t.widgetConfig}:{}};return this.#n=s.token,this.#i=Date.now()+s.expiresIn*1e3,this.#t=this.resolveScope(s),this.scheduleAutoRefresh(),s.token}parseTokenResponse(e,n){if(typeof e!="object"||e===null)throw new Je(`${n}: invalid JSON payload.`);const i=e,s=typeof i.token=="string"?i.token.trim():"";if(!s)throw new Je(`${n}: missing token in SDK session response.`);const r=i.expiresIn;if(typeof r!="number"||!Number.isFinite(r)||r<=0)throw new Je(`${n}: invalid expiresIn in SDK session response.`);const o=typeof i.tenantId=="string"?i.tenantId.trim():"",a=typeof i.projectId=="string"?i.projectId.trim():"",c=typeof i.channelId=="string"?i.channelId.trim():"";if(!o||!a||!c)throw new Je(`${n}: Runtime must return tenantId, projectId, and channelId.`);const l=Array.isArray(i.permissions)?i.permissions.filter(S=>typeof S=="string"&&S.length>0):[];if(l.length===0)throw new Je(`${n}: Runtime must return a non-empty permissions array.`);const u=i.showActivityUpdates;if(typeof u!="boolean")throw new Je(`${n}: Runtime must return showActivityUpdates.`);const h=uu(i.widgetConfig??i.config),g=md(i.activityVisibilityPolicy);return{token:s,expiresIn:r,tenantId:o,projectId:a,deploymentId:typeof i.deploymentId=="string"&&i.deploymentId.trim().length>0?i.deploymentId.trim():void 0,channelId:c,permissions:l,showActivityUpdates:u,...g?{activityVisibilityPolicy:g}:{},...h?{widgetConfig:h}:{}}}resolveScope(e){const n={tenantId:e.tenantId,projectId:e.projectId,channelId:e.channelId,deploymentId:e.deploymentId,permissions:[...e.permissions],showActivityUpdates:e.showActivityUpdates,...e.activityVisibilityPolicy?{activityVisibilityPolicy:{...e.activityVisibilityPolicy}}:{},...e.widgetConfig?{widgetConfig:Ti(e.widgetConfig)}:{}};if(this.#e.projectId&&n.projectId!==this.#e.projectId)throw new Je("Runtime returned an SDK session for a different project than the SDK config.");if(this.#t){const i=this.#t.permissions.length===n.permissions.length&&this.#t.permissions.every((s,r)=>s===n.permissions[r]);if(this.#t.tenantId!==n.tenantId||this.#t.projectId!==n.projectId||this.#t.channelId!==n.channelId||this.#t.deploymentId!==n.deploymentId||this.#t.showActivityUpdates!==n.showActivityUpdates||!hu(this.#t.activityVisibilityPolicy,n.activityVisibilityPolicy)||!i)throw new Je("Runtime changed SDK session scope during refresh. Re-initialize the SDK session.")}return n}shouldRefresh(){return!this.#n||this.#i==null?!0:this.#i-Date.now()<=xr}isExpired(){return this.#i!=null&&this.#i<=Date.now()}isUnauthorizedError(e){return e instanceof Tr&&(e.status===401||e.status===403)}clearToken(){this.#n=null,this.#i=null,this.#t=null,this.clearAutoRefreshTimer()}scheduleAutoRefresh(e){if(!this.#r||!this.#n||this.#i===null)return;this.clearAutoRefreshTimer();const n=e??Math.max(this.#i-Date.now()-xr,Qd);this.#a=setTimeout(()=>{this.runScheduledRefresh()},n)}clearAutoRefreshTimer(){this.#a&&(clearTimeout(this.#a),this.#a=null)}async runScheduledRefresh(){if(!this.#r)return;const e=this.#i;try{if(await this.getToken(),!this.#r)return;this.#i===e&&this.#n&&!this.isExpired()&&this.scheduleAutoRefresh(Cr)}catch(n){const i=n instanceof Error?n:new Error(String(n));this.#c?.(i),this.#r&&this.#n&&!this.isExpired()&&this.scheduleAutoRefresh(Cr)}}}const Ai="application/octet-stream";function _r(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function tt(t,e){const n=t[e];return typeof n=="string"&&n.trim().length>0?n.trim():void 0}function Rr(t,e){const n=t[e];return typeof n=="number"&&Number.isFinite(n)&&n>=0?n:void 0}function Dn(t,e){const n=t[e];return Array.isArray(n)?n.filter(i=>typeof i=="string"&&i.trim().length>0):[]}function Nr(t,e){const n=t[e];return Array.isArray(n)?n.filter(i=>typeof i=="number"&&Number.isFinite(i)):[]}function Lr(t){try{const e=new URL(t,"https://agentplatform.local");return e.protocol==="http:"||e.protocol==="https:"}catch{return!1}}function Dr(t,e){const n=tt(t,e);return n&&Lr(n)?n:void 0}function Ii(t){const e=t.toLowerCase();return e.startsWith("image/")?"image":e.startsWith("audio/")?"audio":e.startsWith("video/")?"video":"document"}function Pr(t,e){const n=e.type||Ai;return{id:t,filename:e.name||"Attachment",mimeType:n,sizeBytes:Number.isFinite(e.size)&&e.size>=0?e.size:0,category:Ii(n)}}function mu(t){if(!_r(t))return null;const e=tt(t,"id")??tt(t,"attachmentId");if(!e)return null;const n=tt(t,"mimeType")??tt(t,"fileType")??Ai,i=Rr(t,"sizeBytes")??Rr(t,"size")??0,s=Dr(t,"url")??Dr(t,"downloadUrl");return{id:e,filename:tt(t,"filename")??tt(t,"fileName")??tt(t,"name")??"Attachment",mimeType:n,sizeBytes:i,category:Ii(n),...s?{url:s}:{}}}function Mi(t){if(!Array.isArray(t))return[];const e=new Set,n=[];for(const i of t){const s=mu(i);!s||e.has(s.id)||(e.add(s.id),n.push(s))}return n}function nn(t){if(!t)return[];const e=_r(t.custom)?t.custom:void 0,n=Mi(e?.customerAttachments);if(n.length>0)return n;const i=Dn(t,"attachmentIds");if(i.length===0)return[];const s=Dn(t,"attachmentFilenames"),r=Dn(t,"attachmentMimeTypes"),o=Dn(t,"attachmentUrls").filter(l=>Lr(l)),a=Nr(t,"attachmentSizeBytes"),c=a.length>0?a:Nr(t,"attachmentSizes");return i.map((l,u)=>{const h=r[u]??Ai;return{id:l,filename:s[u]??"Attachment",mimeType:h,sizeBytes:c[u]??0,category:Ii(h),...o[u]?{url:o[u]}:{}}})}const fu=6e4;let zr=0;function gu(){return zr+=1,`abl-attachment-download-${zr}`}function sn(t,e={}){if(typeof window>"u"||typeof document>"u")throw new Error("Attachment download requires a browser document");e.popup&&!e.popup.closed&&e.popup.close();const n=document.body??document.documentElement;if(!n)throw new Error("Attachment download requires a mounted document");const i=document.createElement("iframe");i.name=gu(),i.style.display="none",i.setAttribute("aria-hidden","true"),i.setAttribute("tabindex","-1"),i.setAttribute("sandbox","allow-downloads"),i.setAttribute("data-abl-attachment-download-frame","true"),n.appendChild(i);const s=document.createElement("a");s.href=t,s.target=i.name,s.rel="noopener noreferrer",s.style.display="none",s.setAttribute("aria-hidden","true"),e.filename&&(s.download=e.filename),n.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>{i.remove()},fu)}const Or=["nps","csat","likeDislike"],bu=["always","never","conditional"],$r="How would you rate your experience?",yu=["smartAssistSessionId","userId","channel","botId","orgId","conversationId","template","submitLabel","pendingMessage","successMessage","errorMessage","commentPrompt","commentPlaceholder"];function Ur(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function X(t){return typeof t=="string"&&t.trim().length>0?t.trim():void 0}function vu(t,e=$r){const n=Ur(t?.survey)?t.survey:void 0,i=n?.surveyType,s=X(n?.artemisSessionId);if(!(n?.triggerSurvey!==!0||!Or.includes(i)||!s))return{provider:"smartassist",transportMode:"webhook_channel",surveyType:i,artemisSessionId:s,...X(n?.smartAssistSessionId)?{smartAssistSessionId:X(n?.smartAssistSessionId)}:{},prompt:X(n?.prompt)??e,...X(n?.template)?{template:X(n?.template)}:{},...typeof n?.max=="number"&&Number.isFinite(n.max)?{max:n.max}:{},...X(n?.submit_label)?{submitLabel:X(n?.submit_label)}:{},...X(n?.pending_message)?{pendingMessage:X(n?.pending_message)}:{},...X(n?.success_message)?{successMessage:X(n?.success_message)}:{},...X(n?.error_message)?{errorMessage:X(n?.error_message)}:{},...X(n?.comment_prompt)?{commentPrompt:X(n?.comment_prompt)}:{},...X(n?.comment_placeholder)?{commentPlaceholder:X(n?.comment_placeholder)}:{},...n?.comment_visibility==="always"||n?.comment_visibility==="never"||n?.comment_visibility==="conditional"?{commentVisibility:n.comment_visibility}:{},...Array.isArray(n?.comment_ratings)&&n.comment_ratings.length>0&&n.comment_ratings.every(r=>typeof r=="number"&&Number.isFinite(r))?{commentRatings:[...n.comment_ratings]}:{},...X(n?.userId)?{userId:X(n?.userId)}:{},...X(n?.channel)?{channel:X(n?.channel)}:{},...X(n?.botId)?{botId:X(n?.botId)}:{},...X(n?.orgId)?{orgId:X(n?.orgId)}:{},...X(n?.providerConversationId)?{conversationId:X(n?.providerConversationId)}:{}}}function Su(t){const e=t?.agentTransferSurvey;if(!Ur(e))return;const n=e.surveyType,i=X(e.artemisSessionId);if(!Or.includes(n)||!i)return;const s={provider:"smartassist",transportMode:"webhook_channel",surveyType:n,artemisSessionId:i,prompt:X(e.prompt)??$r};for(const r of yu){const o=X(e[r]);o&&(s[r]=o)}return typeof e.max=="number"&&Number.isFinite(e.max)&&(s.max=e.max),bu.includes(e.commentVisibility)&&(s.commentVisibility=e.commentVisibility),Array.isArray(e.commentRatings)&&e.commentRatings.length>0&&e.commentRatings.every(r=>typeof r=="number"&&Number.isFinite(r))&&(s.commentRatings=[...e.commentRatings]),s}function Fr(t,e){return Number.isInteger(e)?t==="nps"?e>=0&&e<=10:t==="csat"?e>=1&&e<=5:e===0||e===1:!1}const wu="••••",Eu=/\[REDACTED(?:_[A-Z0-9]+)*\]/g;function jr(t){return t.includes("[REDACTED")?t.replace(Eu,wu):t}function Br(t,e){return t==="user"?jr(e):e}const Hr=1e4,xu=2e3,Cu=/[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g;function ku(t){const e=t.replace(Cu,"").trim();return Array.from(e).slice(0,xu).join("")}const Tu=200,Au=20,Iu=900*1e3,Mu=200,_u=200,Ru=1440*60*1e3,Nu="abl-web-sdk:action-selections:v1",Lu=3e4,Du=8,qr="I'm having trouble completing that request. Please try again.",Pu="Human agent has disconnected. You are now back with the AI assistant.",zu="Connected to a human agent.",Ou="Waiting for a human agent.",$u=["SESSION_NOT_FOUND","SESSION_STALE","STALE_SESSION","SESSION_EXPIRED"];function He(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Uu(t){const e=t.handoffFrom?.trim(),n=t.handoffTo?.trim();return e&&n?`Handed off from ${e} to ${n}`:""}function Wr(){return typeof globalThis.sessionStorage<"u"?globalThis.sessionStorage:null}function Fu(t){if(!He(t)||typeof t.renderId!="string"||typeof t.actionId!="string"||typeof t.expiresAtMs!="number")return null;const e=t.status==="pending"||t.status==="submitted"||t.status==="failed"?t.status:"submitted";return{renderId:t.renderId,actionId:t.actionId,status:e,expiresAtMs:t.expiresAtMs,...typeof t.value=="string"?{value:t.value}:{},...typeof t.submittedAt=="number"?{submittedAt:t.submittedAt}:{}}}function ju(t){return t==="user"||t==="assistant"||t==="system"||t==="thought"}function Bu(t){return en(t)}function Hu(t){if(He(t))return t}function Vr(t){if(!Array.isArray(t))return[];const e=[];for(const n of t){if(!He(n))continue;const i=n.index,s=n.title,r=n.url,o=n.sourceType,a=typeof o=="string"?o.trim():"";if(typeof i!="number"||!Number.isFinite(i)||i<=0||typeof s!="string"||s.trim().length===0||typeof r!="string"||r.trim().length===0||a.length===0)continue;const c=n.pageNumber,l=n.documentId;e.push({index:i,title:s.trim(),url:r.trim(),sourceType:a,...typeof l=="string"&&l.trim().length>0?{documentId:l.trim()}:{},...typeof c=="number"&&Number.isFinite(c)&&c>0?{pageNumber:c}:{}})}return e}function _i(t,e){if(!(!t&&!e))return{...t??{},...e?{localization:e}:{}}}function Ri(t,e){const n=t?.[e];return typeof n=="string"&&n.trim().length>0?n.trim():void 0}function Ni(t){try{const e=new URL(t,"https://agentplatform.local");return e.protocol==="http:"||e.protocol==="https:"}catch{return!1}}function qu(t){if(!He(t))return;const e=t.url;if(typeof e=="string"&&Ni(e))return e;const n=t.data;if(!He(n))return;const i=n.url;return typeof i=="string"&&Ni(i)?i:void 0}function Gr(t){const e=Ri(t,"agentTransferFormUrl")??Ri(t,"smartAssistFormUrl");if(!e)return!1;try{const n=new URL(e);return n.protocol==="http:"||n.protocol==="https:"}catch{return!1}}function Kr(t){const e=Ri(t,"agentTransferLinkUrl");if(!e)return!1;try{const n=new URL(e);return n.protocol==="http:"||n.protocol==="https:"}catch{return!1}}function Wu(t){return t?.agentTransferEventType==="transfer_active"}function F(t,e){const n=t?.[e];return typeof n=="string"&&n.trim().length>0?n.trim():void 0}function Vu(t,e){const n=t?.[e];return typeof n=="number"&&Number.isFinite(n)&&n>=0?n:void 0}function rn(...t){return t.find(e=>typeof e=="string"&&e.trim().length>0)}function Gu(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return(e>>>0).toString(36)}function Ku(t){const e=rn(F(t.data,"idempotencyKey"),F(t.data,"messageId"),F(t.data,"msgId"),F(t.data,"eventId"),F(t.data,"requestId"),F(t.data,"attachmentId"),F(t.data,"_id"),F(t.data,"id")),n=t.suffix?`:${t.suffix}`:"";if(e)return`agent-transfer:${t.sessionId}:${t.eventType}:${e}${n}`;const i=[t.sessionId,t.eventType,t.timestamp??"",t.content??"",F(t.data,"linkUrl")??"",F(t.data,"formUrl")??""].join("|");return`agent-transfer:${Gu(i)}${n}`}function Yu(t,e,n,i){return{contentFormat:"plain_text",agentTransferEventType:e,agentTransferSessionId:t,agentTransferSource:i??"smartassist",...n?{agentTransferTimestamp:n}:{}}}function Yr(t){if(!t)return new Date;const e=new Date(t);return Number.isNaN(e.getTime())?new Date:e}function Xu(t){if(t===!1)return null;if(t===void 0)return Iu;if(!Number.isFinite(t)||t<=0)throw new Error("ChatClient staleSessionRefreshMs must be a positive number or false.");return t}function Ju(t){return typeof t=="string"&&$u.some(e=>e.toLowerCase()===t.toLowerCase())}function Qu(t){if(!He(t)||typeof t.id!="string"||!ju(t.role))return null;const e=Bu(t.contentEnvelope),n=Hu(t.metadata),i=vt(t.messageSource)??et({role:t.role,metadata:n}),s=Mi(t.attachments),r=nn(n),o=s.length>0?s:r,a=Vr(t.citations),c=new Date(typeof t.timestamp=="string"||t.timestamp instanceof Date?t.timestamp:"");return{id:t.id,role:t.role,content:typeof t.content=="string"?t.content:typeof e?.text=="string"?e.text:"",timestamp:Number.isNaN(c.getTime())?new Date:c,...e?{contentEnvelope:e}:{},...n?{metadata:n}:{},messageSource:i,...o.length>0?{attachments:o}:{},...a.length>0?{citations:a}:{}}}function Zu(t){return!He(t)||!Array.isArray(t.messages)?{messages:[],nextCursor:null,hasMore:!1}:{messages:t.messages.map(e=>Qu(e)).filter(e=>e!==null),nextCursor:typeof t.nextCursor=="string"?t.nextCursor:null,hasMore:t.hasMore===!0}}function eh(t){const e=t.map(n=>n.connector||n.authProfileRef).filter(n=>n.trim().length>0);return e.length===0?"Authorization is required before the agent can continue.":`Authorization is required before the agent can continue: ${e.join(", ")}.`}function Xr(t){return`auth-required:${t}`}function _t(t){return JSON.stringify([t.requirementKey??"",t.profileId??"",t.authProfileRef,t.connector,t.connectionMode,[...t.scopes??[]].sort().join(" ")])}function nt(t){const e=t.sequence;return e!==void 0&&Number.isFinite(e)&&e>0?e:null}function Jr(t,e){const n=nt(t),i=nt(e);return n!==null&&i!==null&&n!==i?n-i:t.timestamp.getTime()-e.timestamp.getTime()||t.id.localeCompare(e.id)}function Qr(t,e){const n=nt(t),i=nt(e);return n!==null&&i!==null&&n!==i?n-i:t.timestamp.getTime()-e.timestamp.getTime()||t.id.localeCompare(e.id)}function th(t,e){if(e.final!==t.final)return e.final;const n=nt(t),i=nt(e);return n!==null&&i!==null?i>=n:e.timestamp.getTime()>=t.timestamp.getTime()}function Zr(t,e){const n=nt(t),i=nt(e);return n!==null&&i!==null&&i<n}function nh(t){return`Tool warning: ${t}`}function ih(t){return t.message}function eo(t){const e=_i(t.metadata,t.contentEnvelope?.localization),n=nn(e),i=Vr(t.citations);return{id:t.id,role:t.role,content:Br(t.role,t.content.trim().length>0?t.content:t.contentEnvelope?.text??""),timestamp:t.timestamp instanceof Date?t.timestamp:new Date(t.timestamp),...Number.isFinite(t.sequence)&&t.sequence>0?{sequence:t.sequence}:{},sourceChannel:t.sourceChannel,inputMode:t.inputMode,messageSource:et({role:t.role,metadata:e,messageSource:t.messageSource}),...t.contentEnvelope?.voiceConfig?{voiceConfig:t.contentEnvelope.voiceConfig}:{},...t.contentEnvelope?.richContent?{richContent:t.contentEnvelope.richContent}:{},...t.contentEnvelope?.actions?{actions:t.contentEnvelope.actions}:{},...t.contentEnvelope?.renderables?{renderables:t.contentEnvelope.renderables}:{},...t.contentEnvelope?{contentEnvelope:t.contentEnvelope}:{},...e?{metadata:e}:{},...n.length>0?{attachments:n}:{},...i.length>0?{citations:i}:{}}}class on extends ke{transport;uploadConfig;sessionManager;debug;defaultMessageMetadata;messages=[];messageIds=new Set;activeAuthGateMessageIds=new Map;activeJitCardMessageId=null;parkedUserRenders=new Map;authTranscriptSequence=0;suppressNextEmptyResponseError=!1;activeResponseMessageId=null;activeOutboundMessageId=null;cancelledResponseIds=new Set;authPopupWatchers=new Map;activity={kind:"idle"};transportUnsubscribe=null;disconnectUnsubscribe=null;sessionMessageUnsubscribe=null;historyHydrationPromise=null;historyHydrationSessionId=null;historyHydrationGeneration=0;staleSessionRefreshMs;lastTransportActivityAtMs=Date.now();recoverableSends=[];staleSessionRecoveryPromise=null;submittedActionRenders=new Map;deferredTransportMessageQueues=[];pendingFeedback=new Map;pendingAgentTransferSurveys=new Map;constructor(e,n,i,s,r={}){super(),this.transport=e,this.uploadConfig=n,this.debug=i??!1,this.sessionManager=s,this.defaultMessageMetadata=r.defaultMessageMetadata,this.staleSessionRefreshMs=Xu(r.staleSessionRefreshMs),this.setupMessageHandlers()}async send(e,n){await this.prepareTransportForSend();const i=this.generateId(),r={...this.defaultMessageMetadata?.(e)??{},...n?.metadata??{}},o=Object.keys(r).length>0?r:void 0,a=Mi(n?.attachments),c=this.buildLocalUserMessage({id:i,role:"user",content:e,timestamp:new Date,metadata:o,messageSource:Ze(),...a.length>0?{attachments:a}:{}}),l={type:"chat_message",text:e,messageId:i,sessionId:this.transport.getSessionId()??void 0,attachmentIds:n?.attachmentIds,...o?{metadata:o}:{},...n?.interactionContext?{interactionContext:n.interactionContext}:{}};this.trackRecoverableSend({messageId:i,text:e,...n?.attachmentIds?{attachmentIds:n.attachmentIds}:{},...o?{metadata:o}:{},...n?.interactionContext?{interactionContext:n.interactionContext}:{},sentAtMs:Date.now(),replayed:!1});try{this.sendWithAcceptedCommit(l,"Transport rejected the outbound chat message.",()=>{this.addMessage(c),this.emit("message",c),this.drainParkedUserRender(i),this.emit("messageSent",{messageId:i}),this.beginOutboundTurn(i),this.markTransportActivity()})}catch(u){throw this.discardRecoverableSend(i),u}return this.log("Sent message:",e.substring(0,50),n?.attachmentIds?.length?`(+${n.attachmentIds.length} attachments)`:""),i}async uploadAttachment(e){if(!this.uploadConfig)throw new Error("uploadAttachment requires ChatUploadConfig — provide uploadConfig to ChatClient constructor");const n=this.uploadConfig.getEndpoint(),i=this.uploadConfig.getSessionId?.()??null;if(!i)throw new Error("No active session — send a message or wait for session_start");const s=new FormData;s.append("file",e);const r=await this.uploadConfig.getAuthToken(),o=this.uploadConfig.getProjectId(),a=await fetch(`${n}/api/projects/${encodeURIComponent(o)}/sessions/${encodeURIComponent(i)}/attachments`,{method:"POST",body:s,headers:{"X-SDK-Token":r}});if(!a.ok){const l=await a.text().catch(()=>"Upload failed");throw this.emit("attachmentError",{filename:e.name,error:l}),new Error(`Attachment upload failed: ${a.status} ${l}`)}const c=await a.json();return this.emit("attachmentUploaded",{attachmentId:c.attachmentId,filename:e.name}),this.log("Uploaded attachment:",e.name,"→",c.attachmentId),c.attachmentId}async resolveAttachmentDownloadUrl(e){if(!this.uploadConfig){if(e.url&&Ni(e.url))return e.url;throw new Error("Attachment opening requires ChatUploadConfig")}const n=this.uploadConfig.getEndpoint(),i=this.uploadConfig.getSessionId?.()??this.transport.getSessionId();if(!i)throw new Error("No active session for attachment download");const s=await this.uploadConfig.getAuthToken(),r=this.uploadConfig.getProjectId(),o=new URL(`/api/projects/${encodeURIComponent(r)}/sessions/${encodeURIComponent(i)}/attachments/${encodeURIComponent(e.id)}/url`,n);o.searchParams.set("disposition","attachment");const a=await fetch(o.toString(),{cache:"no-store",headers:{"X-SDK-Token":s}});if(!a.ok)throw new Error(`Attachment URL request failed: ${a.status}`);const c=qu(await a.json());if(!c)throw new Error("Attachment URL response did not include a download URL");return c}async openAttachment(e,n){try{const i=await this.resolveAttachmentDownloadUrl(e);sn(i,{filename:e.filename,popup:n})}catch(i){n&&!n.closed&&n.close();const s=i instanceof Error?i.message:String(i);throw this.emit("attachmentError",{filename:e.filename,error:s}),i}}getMessages(){return[...this.messages]}getActiveAuthGateMessages(){if(this.activeAuthGateMessageIds.size===0)return[];const e=[];for(const n of this.activeAuthGateMessageIds.values()){const i=this.messages.find(s=>s.id===n);i&&e.push(i)}return e}seedPreservedAuthGateMessages(e,n){if(e.length===0)return;const i=new Set(this.messages.map(r=>r.id));let s=!1;for(const r of e){if(i.has(r.id))continue;const o=r.metadata?.sessionId;n!==void 0&&o!==n||(this.messages.push(r),s=!0,typeof o=="string"&&this.activeAuthGateMessageIds.set(o,r.id))}s&&(this.syncMessageIds(),this.emit("messagesReplaced",{messages:this.getMessages()}))}getIsTyping(){return this.activity.kind==="typing"}clearMessages(){this.messages=[],this.messageIds.clear(),this.emit("messagesReplaced",{messages:[]})}replaceTranscript(e){const n=this.extractPreservableAuthGateMessages(e);this.resetEphemeralSessionState();const i=this.annotateMessagesWithSubmittedActions(this.buildTranscriptMessages(e));this.messages=n.length>0?[...i,...n]:i,this.evictOldMessages(),this.syncMessageIds(),this.emit("messagesReplaced",{messages:this.getMessages()}),this.log("Replaced transcript with",this.messages.length,"items")}extractPreservableAuthGateMessages(e){if(this.activeAuthGateMessageIds.size===0)return[];const n=new Set(e.map(s=>s.id)),i=[];for(const s of this.activeAuthGateMessageIds.values()){if(n.has(s))continue;const r=this.messages.find(o=>o.id===s);r&&i.push(r)}return i}submitAction(e,n){if(!this.transport.isConnected())return;const i=typeof n=="string"?{value:n}:n??{},s=typeof i.renderId=="string"&&i.renderId.trim()?i.renderId:void 0;if(s&&this.getSubmittedActionRender(s)){this.log("Action submit ignored for already submitted render:",e,s);return}const r=i.displayText&&ku(i.displayText)||void 0,o=r?this.buildLocalUserMessage({id:this.generateId(),role:"user",content:r,timestamp:new Date}):void 0,a=s?{actionId:e,...typeof i.value=="string"?{value:i.value}:{},status:"submitted",submittedAt:Date.now()}:void 0,{displayText:c,...l}=i;try{this.sendWithAcceptedCommit({type:"action_submit",actionId:e,...l,...o?{messageId:o.id}:{},...r?{displayText:r}:{}},"Transport rejected the outbound action.",()=>{o&&(this.addMessage(o),this.emit("message",o),this.drainParkedUserRender(o.id)),s&&a&&(this.recordSubmittedActionRender(s,a),this.applySubmittedActionRenderToMessages(s,a)),e!=="feedback"&&this.beginOutboundTurn()})}catch(u){this.emit("error",{error:u instanceof Error?u:new Error(String(u))});return}this.log("Action submitted:",e,n)}sendUserPresence(e){if(this.transport.isConnected())try{this.transport.send({type:"user_presence",event:e,sessionId:this.transport.getSessionId()??void 0}),this.markTransportActivity(),this.log("Sent user presence:",e)}catch(n){this.log("Failed to send user presence:",n instanceof Error?n.message:String(n))}}sendAgentMediaControl(e){this.transport.isConnected()&&this.transport.send({type:"agent_media_control",sessionId:this.transport.getSessionId()??void 0,value:e})}submitFeedback(e){if(!this.transport.isConnected()){const s=new Error("Not connected to the platform");return s.code="NOT_CONNECTED",Promise.reject(s)}const n=this.feedbackKey(e.messageId,e.actionRenderId);if(this.pendingFeedback.has(n)){const s=new Error("Feedback already pending for this message");return s.code="FEEDBACK_PENDING",Promise.reject(s)}const i=e.timeoutMs??1e4;return new Promise((s,r)=>{const o=setTimeout(()=>{const a=this.pendingFeedback.get(n);if(!a)return;this.pendingFeedback.delete(n);const c=new Error(`Feedback ack timed out after ${i}ms`);c.code="FEEDBACK_TIMEOUT",a.reject(c)},i);this.pendingFeedback.set(n,{resolve:s,reject:r,timer:o});try{this.transport.send({type:"feedback.submit",messageId:e.messageId,ratingType:e.ratingType,ratingValue:e.ratingValue,...e.feedbackText!==void 0?{feedbackText:e.feedbackText}:{},...e.amendsRating!==void 0?{amendsRating:e.amendsRating}:{},...e.followUpRating!==void 0?{followUpRating:e.followUpRating}:{},...e.followUpText!==void 0?{followUpText:e.followUpText}:{},...e.actionRenderId!==void 0?{actionRenderId:e.actionRenderId}:{}})}catch(a){clearTimeout(o),this.pendingFeedback.delete(n);const c=a instanceof Error?a:new Error(String(a));c.code||(c.code="TRANSPORT_ERROR"),r(c)}})}submitAgentTransferSurvey(e){if(!this.transport.isConnected()){const s=new Error("Not connected to the platform");return s.code="NOT_CONNECTED",Promise.reject(s)}const n=e.artemisSessionId.trim();if(!n||!Fr(e.surveyType,e.score)){const s=new Error("Invalid agent-transfer survey response");return s.code="INVALID_INPUT",Promise.reject(s)}if(this.pendingAgentTransferSurveys.has(n)){const s=new Error("Survey already pending for this transfer");return s.code="SURVEY_PENDING",Promise.reject(s)}const i=e.timeoutMs??1e4;return new Promise((s,r)=>{const o=setTimeout(()=>{const a=this.pendingAgentTransferSurveys.get(n);if(!a)return;this.pendingAgentTransferSurveys.delete(n);const c=new Error(`Survey ack timed out after ${i}ms`);c.code="SURVEY_TIMEOUT",a.reject(c)},i);this.pendingAgentTransferSurveys.set(n,{resolve:s,reject:r,timer:o});try{this.transport.send({type:"agent_transfer_survey.submit",artemisSessionId:n,...e.smartAssistSessionId?.trim()?{smartAssistSessionId:e.smartAssistSessionId.trim()}:{},surveyType:e.surveyType,score:e.score,...e.comments!==void 0?{comments:e.comments}:{}})}catch(a){clearTimeout(o),this.pendingAgentTransferSurveys.delete(n);const c=a instanceof Error?a:new Error(String(a));c.code||(c.code="TRANSPORT_ERROR"),r(c)}})}feedbackKey(e,n){return`${e}|${n??""}`}actionSelectionStorageKey(e){return`${Nu}:${e}`}actionSelectionCacheKey(e,n){return`${e}|${n}`}pruneSubmittedActionRenderCache(e=Date.now()){for(const[n,i]of this.submittedActionRenders)i.expiresAtMs<=e&&this.submittedActionRenders.delete(n);for(;this.submittedActionRenders.size>Mu;){const n=this.submittedActionRenders.keys().next().value;if(!n)break;this.submittedActionRenders.delete(n)}}readStoredActionSelections(e){const n=Wr();if(!n)return[];try{const i=n.getItem(this.actionSelectionStorageKey(e));if(!i)return[];const s=JSON.parse(i);if(!Array.isArray(s))return[];const r=Date.now();return s.map(o=>Fu(o)).filter(o=>o!==null&&o.expiresAtMs>r)}catch(i){return this.log("Submitted action state read skipped:",i instanceof Error?i.message:String(i)),[]}}writeStoredActionSelections(e,n){const i=Wr();if(i)try{const s=[...n].sort((r,o)=>(o.submittedAt??0)-(r.submittedAt??0)).slice(0,_u);i.setItem(this.actionSelectionStorageKey(e),JSON.stringify(s))}catch(s){this.log("Submitted action state persist skipped:",s instanceof Error?s.message:String(s))}}getSubmittedActionRender(e){const n=this.resolveHistorySessionId();if(!n)return;const i=Date.now();this.pruneSubmittedActionRenderCache(i);const s=this.actionSelectionCacheKey(n,e),r=this.submittedActionRenders.get(s);if(r&&r.expiresAtMs>i&&r.status!=="failed")return r;const o=this.readStoredActionSelections(n).find(a=>a.renderId===e&&a.status!=="failed");if(o)return this.submittedActionRenders.set(s,o),this.pruneSubmittedActionRenderCache(i),o}recordSubmittedActionRender(e,n){const i=this.resolveHistorySessionId();if(!i)return;const s=Date.now(),r={renderId:e,...n,submittedAt:n.submittedAt??s,expiresAtMs:s+Ru};this.submittedActionRenders.set(this.actionSelectionCacheKey(i,e),r),this.pruneSubmittedActionRenderCache(s);const o=[r,...this.readStoredActionSelections(i).filter(a=>a.renderId!==e)];this.writeStoredActionSelections(i,o)}applySubmittedActionRenderToMessages(e,n){let i=!1;this.messages=this.messages.map(s=>s.actions?.renderId!==e?s:(i=!0,{...s,actions:bi(s.actions,n)})),i&&this.emit("messagesReplaced",{messages:this.getMessages()})}annotateMessagesWithSubmittedActions(e){const n=Wl(e).map(i=>{const s=i.actions,r=s?.renderId;if(!r||!s||s.submitted)return i;const o=this.getSubmittedActionRender(r);return o?{...i,actions:bi(s,o)}:i});for(const i of n){const s=i.actions?.renderId,r=i.actions?.submitted;s&&r&&r.status!=="failed"&&this.recordSubmittedActionRender(s,r);const o=er(i.metadata);if(o){const{renderId:a,...c}=o;this.recordSubmittedActionRender(a,c)}}return n}handleFeedbackAck(e){const n=this.feedbackKey(e.messageId,e.actionRenderId),i=this.pendingFeedback.get(n);if(this.emit("feedbackAck",{messageId:e.messageId,success:e.success,...e.feedbackId?{feedbackId:e.feedbackId}:{},...e.actionRenderId?{actionRenderId:e.actionRenderId}:{},...e.error?{error:e.error}:{}}),!i)return;if(this.pendingFeedback.delete(n),clearTimeout(i.timer),e.success&&e.feedbackId){i.resolve({feedbackId:e.feedbackId});return}const s=e.error?.message??"Feedback rejected",r=new Error(s);r.code=e.error?.code??"FEEDBACK_REJECTED",i.reject(r)}sendAuthResponse(e,n){this.transport.send({type:"auth_response",toolCallId:e,status:n}),this.log("Auth response sent:",e,n)}hydrateBackfill(e){const n=this.annotateMessagesWithSubmittedActions(this.buildTranscriptMessages(e)),i=[];let s=!1;for(const r of n){const o=this.messages.findIndex(a=>a.id===r.id);if(o!==-1){Zr(this.messages[o],r)||(this.messages[o]=r,s=!0);continue}this.messageIds.add(r.id),i.push(r)}if(!(i.length===0&&!s)){this.messages=this.annotateMessagesWithSubmittedActions([...this.messages,...i]).sort(Qr),this.evictOldMessages(),this.syncMessageIds(),s&&this.emit("messagesReplaced",{messages:this.getMessages()});for(const r of i)this.emit("message",r);this.log("Hydrated",i.length,"backfill items")}}subscribeLiveTranscript(){if(!this.sessionManager)throw new Error("subscribeLiveTranscript requires SessionManager — use AgentSDK or provide sessionManager");const e=this.sessionManager.onTranscriptItem(n=>{const i=eo(n),s=this.messages.find(o=>o.id===i.id);if(s&&Zr(s,i))return;const r=this.upsertMessage(i);this.messages.sort(Qr),r?this.emit("messagesReplaced",{messages:this.getMessages()}):this.emit("message",i)});return this.log("Live transcript subscription started"),e}sendTypedInterrupt(e){if(!this.transport.isConnected())throw new Error("Not connected to the platform");const n=this.resolveTypedInterruptSessionId();if(!n)throw new Error("No active session");const i=this.generateId(),s=this.buildLocalUserMessage({id:i,role:"user",content:e,timestamp:new Date,sourceChannel:"text",inputMode:"typed",messageSource:Ze()});this.sendWithAcceptedCommit({type:"typed_interrupt",messageId:i,text:e,sessionId:n},"Transport rejected the outbound typed interrupt.",()=>{this.addMessage(s),this.emit("message",s),this.drainParkedUserRender(i),this.emit("messageSent",{messageId:i})}),this.log("Typed interrupt sent:",e.substring(0,50))}dispose(){for(const e of[...this.authPopupWatchers.values()])e();this.authPopupWatchers.clear(),this.transportUnsubscribe&&(this.transportUnsubscribe(),this.transportUnsubscribe=null),this.disconnectUnsubscribe&&(this.disconnectUnsubscribe(),this.disconnectUnsubscribe=null),this.sessionMessageUnsubscribe&&(this.sessionMessageUnsubscribe(),this.sessionMessageUnsubscribe=null),this.recoverableSends.length=0,this.staleSessionRecoveryPromise=null,this.removeAllListeners()}async prepareTransportForSend(){if(this.shouldReconnectAfterIdle()){await this.reconnectTransport();return}await this.ensureTransportConnected(),await this.transport.waitForLiveUserInputRedactionCapability?.()}shouldReconnectAfterIdle(){return this.staleSessionRefreshMs===null?!1:Date.now()-this.lastTransportActivityAtMs>this.staleSessionRefreshMs}async ensureTransportConnected(){if(!this.transport.isConnected()){if(await this.transport.connect(),!this.transport.isConnected())throw new Error("Not connected to the platform");this.markTransportActivity()}}async reconnectTransport(e={}){if(this.transport.reconnect?await this.transport.reconnect(e):(this.transport.disconnect(),await this.transport.connect()),!this.transport.isConnected())throw new Error("Not connected to the platform");this.markTransportActivity()}markTransportActivity(){this.lastTransportActivityAtMs=Date.now()}trackRecoverableSend(e){for(this.evictRecoverableSends(),this.recoverableSends.push(e);this.recoverableSends.length>Du;)this.recoverableSends.shift()}evictRecoverableSends(){const e=Date.now()-Lu;for(;this.recoverableSends.length>0&&this.recoverableSends[0].sentAtMs<e;)this.recoverableSends.shift()}takeRecoverableSendForReplay(){this.evictRecoverableSends();for(let e=this.recoverableSends.length-1;e>=0;e-=1){const n=this.recoverableSends[e];if(!n.replayed)return n.replayed=!0,n}return null}setupMessageHandlers(){this.transportUnsubscribe=this.transport.on("message",e=>{const n=this.deferredTransportMessageQueues[this.deferredTransportMessageQueues.length-1];if(n){n.push(e);return}this.processTransportMessage(e)}),this.disconnectUnsubscribe=this.transport.on("disconnected",e=>{this.resetTransportSessionState(e)}),this.sessionManager&&(this.sessionMessageUnsubscribe=this.sessionManager.on("message",e=>{e.type==="session_start"&&this.hydratePersistedHistory()}))}sendWithAcceptedCommit(e,n,i){const s=[];this.deferredTransportMessageQueues.push(s);let r=!1;try{if(this.transport.send(e)===!1)throw new Error(n);r=!0,i()}finally{if(this.deferredTransportMessageQueues.pop()!==s)throw new Error("Transport send acceptance boundary became unbalanced.");if(r)for(const a of s)this.processTransportMessage(a)}}processTransportMessage(e){this.markTransportActivity(),this.handleServerMessage(e)}async hydratePersistedHistory(){if(!this.uploadConfig)return;const e=this.resolveHistorySessionId();if(!e)return;if(this.historyHydrationPromise&&this.historyHydrationSessionId===e)return this.historyHydrationPromise;const n=this.historyHydrationGeneration;return this.historyHydrationSessionId=e,this.historyHydrationPromise=this.fetchPersistedHistory(e).then(i=>{n!==this.historyHydrationGeneration||e!==this.resolveHistorySessionId()||this.mergeHydratedMessages(i)}).catch(i=>{this.log("Persisted history hydration skipped:",i instanceof Error?i.message:String(i))}).finally(()=>{n===this.historyHydrationGeneration&&(this.historyHydrationPromise=null,this.historyHydrationSessionId=null)}),this.historyHydrationPromise}resolveTypedInterruptSessionId(){const e=this.sessionManager?.getTypedInterruptTargetSessionId?.();if(e)return e;const n=this.transport.getActiveLiveSessionId?.();return n||this.transport.getSessionId()}handleServerMessage(e){switch(e.type){case"response_start":this.activeOutboundMessageId||(this.activeJitCardMessageId=null),this.activeResponseMessageId=e.messageId,this.activity.kind!=="status"&&this.setActivity({kind:"typing"});break;case"response_chunk":this.activeResponseMessageId=e.messageId,this.emit("messageChunk",{messageId:e.messageId,chunk:e.content});break;case"user_message_rendered":this.applyUserMessageRender(e.messageId,e.content,e.status==="withheld");break;case"typing_update":e.isTyping?this.activity.kind!=="status"&&this.setActivity({kind:"typing"}):this.activity.kind==="typing"&&this.setActivity({kind:"idle"});break;case"execution_cancelled":{const n=e.requestMessageId?this.activeOutboundMessageId===e.requestMessageId:e.messageId?this.activeResponseMessageId===e.messageId:e.reason!=="preempted";e.messageId&&(this.cancelledResponseIds.add(e.messageId),this.cancelledResponseIds.size>100&&this.cancelledResponseIds.delete(this.cancelledResponseIds.values().next().value)),n&&(this.activeResponseMessageId=null,this.activeOutboundMessageId=null),n&&this.setActivity({kind:"idle"}),this.emit("responseCancelled",{...e.messageId?{messageId:e.messageId}:{},reason:e.reason,ownsCurrentResponse:n});break}case"response_end":{if(this.cancelledResponseIds.delete(e.messageId))break;this.activeResponseMessageId=null,this.activeOutboundMessageId=null,this.setActivity({kind:"idle"});const n=en(e.contentEnvelope),i=He(e.localization)?e.localization:void 0,s=n?.localization??i,r=n||s?{...n??{},...s?{localization:s}:{}}:void 0,o=_n(e.voiceConfig)??r?.voiceConfig,a=Rn(e.richContent)??r?.richContent,c=Mn(e.actions)??r?.actions,l=Nn(e.renderables)??r?.renderables,u=_i(e.metadata,s),h=typeof o?.plain_text=="string"?o.plain_text.trim():"",g=e.content.trim().length>0?e.content:r?.text?.trim()?r.text:h;if(!(g.trim().length>0||a!==void 0||c!==void 0||l!==void 0||Gr(u)||Kr(u))){if(Wu(u))break;if(this.suppressNextEmptyResponseError){this.suppressNextEmptyResponseError=!1;break}const _={id:this.generateId(),role:"system",content:qr,timestamp:new Date,metadata:{errorCode:"empty_response",severity:"error"}};this.addMessage(_),this.emit("message",_),this.emit("error",{error:new Error(qr)});break}const D={id:e.messageId,role:"assistant",content:g,timestamp:new Date,voiceConfig:o,richContent:a,actions:c,renderables:l,contentEnvelope:r,sourceChannel:e.sourceChannel,metadata:u,messageSource:et({role:"assistant",metadata:u,messageSource:e.messageSource}),citations:e.citations};this.upsertAndDispatchMessage(D);break}case"thought":{const n={id:this.generateId(),role:"thought",content:e.content,timestamp:new Date,metadata:e.metadata};this.addMessage(n),this.emit("message",n);break}case"handoff":{const n={id:this.generateId(),role:"system",content:Uu(e.metadata),timestamp:new Date,metadata:e.metadata};this.addMessage(n),this.emit("message",n);break}case"auth_challenge":{const n={type:"auth_challenge",code:e.code,sessionId:e.sessionId,toolCallId:e.toolCallId,authType:e.authType,authUrl:e.authUrl,profileId:e.profileId,profileName:e.profileName,prompt:e.prompt,timeoutMs:e.timeoutMs};this.upsertJitAuthCard(n),this.suppressNextEmptyResponseError=!0,this.emit("authChallenge",n),this.listenerCount("authChallenge")===0&&this.log("Tool requires authorization. Visit:",n.authUrl??"(no URL provided)");break}case"auth_required":{this.suppressNextEmptyResponseError=!0,this.upsertAuthGateMessage({sessionId:e.sessionId,code:e.code,pending:e.pending,satisfied:e.satisfied,createIfMissing:!0,presentation:e.presentation??"update"}),this.emit("authRequired",{sessionId:e.sessionId,pending:e.pending,satisfied:e.satisfied});break}case"auth_gate_updated":{this.upsertAuthGateMessage({sessionId:e.sessionId,code:e.code,pending:e.pending,satisfied:e.satisfied,createIfMissing:!0,presentation:"update"}),this.emit("authRequired",{sessionId:e.sessionId,pending:e.pending,satisfied:e.satisfied});break}case"auth_gate_satisfied":{this.markAuthGateSatisfied(e.sessionId),this.emit("authGateSatisfied",{sessionId:e.sessionId});break}case"auth_challenge_resolved":{this.updateJitAuthRowState(e.toolCallId,e.outcome==="cancelled"?"cancelled":"connected"),this.emit("authChallengeResolved",{sessionId:e.sessionId,toolCallId:e.toolCallId,outcome:e.outcome==="cancelled"?"cancelled":"authorized"});break}case"message_queued":{this.emit("messageQueued",{sessionId:e.sessionId,reason:e.reason});break}case"tool_warnings":{for(const n of e.warnings){const i={id:this.generateId(),role:"system",content:nh(n),timestamp:new Date,metadata:{errorCode:"tool_warning",severity:"warning"}};this.addMessage(i),this.emit("message",i)}break}case"session_health":{let n=!1;for(const i of e.health){const s={id:this.generateId(),role:"system",content:ih(i),timestamp:new Date,metadata:{errorCode:i.code,severity:i.severity==="warning"?"warning":"error",category:i.category}};this.addMessage(s),this.emit("message",s),i.severity!=="warning"&&(n=!0)}n&&this.emit("error",{error:new Error("Session health issues detected")});break}case"status_update":this.setActivity({kind:"status",message:e.text,operation:e.operation??"general"}),this.emit("statusUpdate",{text:e.text,operation:e.operation??"general",...e.fillerId?{fillerId:e.fillerId}:{},...e.turnId?{turnId:e.turnId}:{}});break;case"status_clear":this.activity.kind==="status"?this.setActivity({kind:"idle"}):this.emit("statusClear",void 0);break;case"error":{if(this.isRecoverableStaleSessionError(e)){this.recoverFromStaleSessionError(e);break}this.emitTransportErrorMessage(e);break}case"agent_media":this.emit("agentMedia",e.event);break;case"agent_transfer_event":this.handleAgentTransferEvent(e);break;case"agent_transfer_survey.ack":this.handleAgentTransferSurveyAck(e);break;case"feedback.ack":this.handleFeedbackAck(e);break}}handleAgentTransferEvent(e){const n=e.event.type,i=He(e.event.data)?e.event.data:void 0,s=e.event.timestamp;this.log("Handling agent transfer event:",{sessionId:e.sessionId,eventType:n});const r=et({role:"assistant",messageSource:e.messageSource,metadata:{agentTransferEventType:n,agentTransferSource:e.messageSource?.provider??"smartassist"}});if(n==="agent:media"){i&&this.emit("agentMedia",i);return}if(n==="agent:typing"||n==="agent:typing_stop"){this.setActivity({kind:n==="agent:typing"?"typing":"idle"});return}if(n==="agent:message"){this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"assistant",messageSource:r,content:rn(F(i,"message"),F(i,"text"),F(i,"body"))});return}if(n==="agent:form"){const o=F(i,"formUrl"),a=F(i,"formTitle"),c=F(i,"formText"),l=F(i,"linkUrl"),u=F(i,"linkTitle"),h=rn(c,a,u,F(i,"message"));if(!h&&!o&&!l)return;this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"assistant",messageSource:r,content:h??"",metadata:{...o?{agentTransferFormUrl:o}:{},...a?{agentTransferFormTitle:a}:{},...F(i,"formRenderType")?{agentTransferFormRenderType:F(i,"formRenderType")}:{},...F(i,"formName")?{agentTransferFormName:F(i,"formName")}:{},...F(i,"formDisplayName")?{agentTransferFormDisplayName:F(i,"formDisplayName")}:{}}});return}if(n==="agent.attachment"){const o=F(i,"attachmentId"),a=F(i,"runtimeSessionId");if(!o||!a)return;const c=F(i,"fileName")??"Attachment",l=F(i,"mimeType"),u=Vu(i,"sizeBytes");this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"assistant",messageSource:r,content:c,metadata:{agentTransferEventType:"attachment",agentTransferLinkTitle:c,agentTransferLinkType:"agent_attachment",agentTransferAttachmentId:o,agentTransferRuntimeSessionId:a,attachmentIds:[o],attachmentFilenames:[c],...l?{attachmentMimeTypes:[l]}:{},...u!==void 0?{attachmentSizeBytes:[u]}:{}}});return}if(n==="agent:queued"||n==="agent:waiting_message"||n==="agent:connected"){const o=n==="agent:waiting_message"?rn(F(i,"message"),F(i,"text"),F(i,"body")):void 0;this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"system",messageSource:r,content:o??(n==="agent:connected"?zu:Ou)});return}if(n==="agent:disconnected"){const o=rn(F(i,"closeMessage"),F(i,"message"),F(i,"text"),F(i,"body"));o&&this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"assistant",messageSource:r,content:o,idSuffix:"close"}),this.dispatchAgentTransferContentMessage({sessionId:e.sessionId,eventType:n,timestamp:s,data:i,role:"system",messageSource:r,content:Pu,idSuffix:"status"});const a=vu(i);a&&this.dispatchAgentTransferSurveyMessage(e,a,s,r)}}dispatchAgentTransferSurveyMessage(e,n,i,s){const r=`agent-transfer-survey-${n.artemisSessionId}`;if(this.messageIds.has(r))return;const o={id:r,role:"assistant",content:n.prompt,timestamp:Yr(i),messageSource:s,metadata:{contentFormat:"plain_text",agentTransferEventType:"agent:disconnected",agentTransferSurvey:n}};this.addMessage(o),this.emit("message",o)}handleAgentTransferSurveyAck(e){this.emit("agentTransferSurveyAck",e);const n=this.pendingAgentTransferSurveys.get(e.artemisSessionId);if(!n)return;if(this.pendingAgentTransferSurveys.delete(e.artemisSessionId),clearTimeout(n.timer),e.success){n.resolve(e.feedbackId?{feedbackId:e.feedbackId}:{});return}const i=new Error(e.error?.message??"Survey submission failed");i.code=e.error?.code??"SURVEY_REJECTED",n.reject(i)}dispatchAgentTransferContentMessage(e){const n=e.content??"",i=F(e.data,"linkUrl"),s=F(e.data,"linkTitle"),r=F(e.data,"linkType"),o={...Yu(e.sessionId,e.eventType,e.timestamp,e.messageSource?.provider),participantType:e.role==="assistant"?"human_agent":"system",...i?{agentTransferLinkUrl:i}:{},...s?{agentTransferLinkTitle:s}:{},...r?{agentTransferLinkType:r}:{},...He(e.data?.agentInfo)?{agentInfo:e.data.agentInfo}:{},...e.metadata??{}};if(n.trim().length===0&&!Gr(o)&&!Kr(o))return;const a={id:Ku({sessionId:e.sessionId,eventType:e.eventType,timestamp:e.timestamp,data:e.data,content:n,suffix:e.idSuffix}),role:e.role,content:n,timestamp:Yr(e.timestamp),metadata:o,messageSource:e.messageSource??et({role:e.role,metadata:o}),...nn(o).length>0?{attachments:nn(o)}:{}};this.upsertAndDispatchMessage(a),this.log("Dispatched agent transfer content:",{sessionId:e.sessionId,eventType:e.eventType,messageId:a.id,role:a.role})}isRecoverableStaleSessionError(e){return e.type==="error"&&Ju(e.metadata?.errorCode)}async recoverFromStaleSessionError(e){if(this.staleSessionRecoveryPromise){await this.staleSessionRecoveryPromise;return}const n=this.takeRecoverableSendForReplay();if(!n){this.emitTransportErrorMessage(e);return}this.staleSessionRecoveryPromise=this.replayAfterFreshReconnect(n).catch(i=>{const s=i instanceof Error?i:new Error(String(i));this.emitTransportErrorMessage(e),this.emit("error",{error:s})}).finally(()=>{this.staleSessionRecoveryPromise=null}),await this.staleSessionRecoveryPromise}async replayAfterFreshReconnect(e){if(await this.reconnectTransport({freshSession:!0}),!this.transport.isConnected())throw new Error("Failed to reconnect after stale session error");const n={type:"chat_message",text:e.text,messageId:e.messageId,sessionId:this.transport.getSessionId()??void 0,attachmentIds:e.attachmentIds,...e.metadata?{metadata:e.metadata}:{},...e.interactionContext?{interactionContext:e.interactionContext}:{}};this.transport.send(n),this.markTransportActivity()}emitTransportErrorMessage(e){if(e.type!=="error")return;const n={id:this.generateId(),role:"system",content:e.content,timestamp:new Date,metadata:{errorCode:e.metadata?.errorCode??"transport_error",severity:e.metadata?.severity??"error",...e.metadata?.traceIds?{traceIds:e.metadata.traceIds}:{}}};this.addMessage(n),this.emit("message",n),this.emit("error",{error:new Error(e.content)})}addMessage(e){e.role!=="user"&&this.setActivity({kind:"idle"}),!this.messageIds.has(e.id)&&(this.messages.push(e),this.messageIds.add(e.id),this.evictOldMessages())}nextAuthTranscriptId(e){return this.authTranscriptSequence+=1,`${e}:${Date.now()}:${this.authTranscriptSequence}`}upsertMessage(e){if(e.role!=="user"&&this.setActivity({kind:"idle"}),!this.messageIds.has(e.id))return this.messages.push(e),this.messageIds.add(e.id),this.evictOldMessages(),!1;const n=this.messages.findIndex(i=>i.id===e.id);return n===-1?(this.messages.push(e),this.messageIds.add(e.id),this.evictOldMessages(),this.syncMessageIds(),!1):(this.messages[n]=e,!0)}static MAX_PARKED_USER_RENDERS=32;static PENDING_USER_RENDER_PLACEHOLDER="•••";liveUserInputRedactionActive(){if(this.transport?.capabilities?.liveUserInputRedaction===!0)return!0;const e=this.sessionManager;if(typeof e?.getSessionCapabilities!="function")return!1;try{return e.getSessionCapabilities()?.liveUserInputRedaction===!0}catch{return!1}}buildLocalUserMessage(e){return this.liveUserInputRedactionActive()?{...e,content:on.PENDING_USER_RENDER_PLACEHOLDER,pendingRender:!0}:e}applyUserMessageRender(e,n,i){const s=this.messages.findIndex(o=>o.id===e&&o.role==="user");if(s===-1){if(this.parkedUserRenders.size>=on.MAX_PARKED_USER_RENDERS){const o=this.parkedUserRenders.keys().next();o.done||this.parkedUserRenders.delete(o.value)}this.parkedUserRenders.set(e,{content:n,withheld:i});return}const r=this.messages[s];r.pendingRender&&(this.messages[s]=i?{...r,pendingRender:!1}:{...r,content:jr(n),pendingRender:!1},this.emit("messagesReplaced",{messages:this.getMessages()}))}drainParkedUserRender(e){const n=this.parkedUserRenders.get(e);n&&(this.parkedUserRenders.delete(e),this.applyUserMessageRender(e,n.content,n.withheld))}upsertAndDispatchMessage(e){if(!this.upsertMessage(e)){this.emit("message",e);return}this.emit("messagesReplaced",{messages:this.getMessages()})}upsertJitAuthCard(e){const n=this.activeJitCardMessageId?this.messages.find(l=>l.id===this.activeJitCardMessageId):void 0,i=n?.metadata?.authChallenges?n.metadata.authChallenges:[],s=i.findIndex(l=>l.toolCallId===e.toolCallId),r=s>=0?i.map((l,u)=>u===s?e:l):[...i,e],o=this.activeJitCardMessageId??this.nextAuthTranscriptId(`auth-challenge:${e.sessionId}`);this.activeJitCardMessageId=o;const a=n?.metadata?.authRowStates?{...n.metadata.authRowStates}:{};a[e.toolCallId]||(a[e.toolCallId]="pending");const c={id:o,role:"system",content:`Authorization required for ${r.map(l=>l.profileName||l.authType).join(", ")}.`,timestamp:n?.timestamp??new Date,metadata:{errorCode:"auth_challenge",sessionId:e.sessionId,authChallenges:r,authRowStates:a}};this.upsertAndDispatchMessage(c)}updateJitAuthRowState(e,n){const i=a=>{const c=a.metadata?.authChallenges;return Array.isArray(c)&&c.some(l=>l?.toolCallId===e)},s=(this.activeJitCardMessageId?this.messages.find(a=>a.id===this.activeJitCardMessageId&&i(a)):void 0)??this.messages.find(i);if(!s?.metadata?.authChallenges)return;const r=s.metadata.authRowStates?{...s.metadata.authRowStates}:{};if(r[e]==="connected"&&n!=="connected")return;r[e]=n;const o={...s,metadata:{...s.metadata,authRowStates:r}};this.upsertAndDispatchMessage(o)}trackAuthPopup(e,n){if(this.authPopupWatchers.get(e)?.(),typeof window>"u"||typeof window.addEventListener!="function")return;if(!n){this.updateJitAuthRowState(e,"pending");return}let i=!1;const s=c=>{i||(i=!0,a(),this.updateJitAuthRowState(e,c))},r=c=>{if(c.source!==n)return;const l=c.data;!l||l.type!=="oauth_complete"||(l.success===!0?(this.log("OAuth authorization completed for row",e),this.sendAuthResponse(e,"completed"),s("connected")):(this.log("OAuth authorization failed for row; reset for retry",e),s("pending")))};window.addEventListener("message",r);const o=window.setInterval(()=>{n.closed&&window.setTimeout(()=>{i||(this.log("OAuth popup closed before completing; reset for retry",e),s("pending"))},400)},500),a=()=>{window.removeEventListener("message",r),window.clearInterval(o),this.authPopupWatchers.delete(e)};this.authPopupWatchers.set(e,a)}buildAuthGateMessage(e){return{id:e.messageId,role:"system",content:eh(e.pending),timestamp:e.timestamp??new Date,metadata:{errorCode:"auth_required",authCode:e.code,severity:"warning",sessionId:e.sessionId,pending:e.pending,satisfied:e.satisfied,...e.presentation?{authGatePresentation:e.presentation}:{}}}}upsertAuthGateMessage(e){const n=this.activeAuthGateMessageIds.get(e.sessionId),i=n?this.messages.find(o=>o.id===n):void 0,s=e.presentation==="append"?this.nextAuthTranscriptId(Xr(e.sessionId)):i?.id??(e.createIfMissing?this.nextAuthTranscriptId(Xr(e.sessionId)):n);if(!s)return;const r=e.presentation==="append"?{pending:e.pending,satisfied:e.satisfied}:this.mergeAuthGateRequirements(i,e.pending,e.satisfied);this.activeAuthGateMessageIds.set(e.sessionId,s),this.upsertAndDispatchMessage(this.buildAuthGateMessage({messageId:s,sessionId:e.sessionId,code:e.code,pending:r.pending,satisfied:r.satisfied,presentation:e.presentation,timestamp:e.presentation==="append"?void 0:i?.timestamp}))}mergeAuthGateRequirements(e,n,i){if(!e)return{pending:n,satisfied:i};const s=Array.isArray(e.metadata?.pending)?e.metadata.pending:[],r=Array.isArray(e.metadata?.satisfied)?e.metadata.satisfied:[];if(s.length===0&&r.length===0)return{pending:n,satisfied:i};const o=new Set(n.map(_t)),a=[...i],c=new Set(a.map(_t));for(const l of[...r,...s]){const u=_t(l);!o.has(u)&&!c.has(u)&&(c.add(u),a.push(l))}return{pending:n,satisfied:a}}markAuthGateSatisfied(e){const n=new Set;for(const s of this.messages)if(!(s.metadata?.errorCode!=="auth_required"||s.metadata?.sessionId!==e||!Array.isArray(s.metadata.pending)))for(const r of s.metadata.pending)n.add(_t(r));if(n.size===0){this.activeAuthGateMessageIds.delete(e);return}let i=!1;this.messages=this.messages.map(s=>{if(s.metadata?.errorCode!=="auth_required"||s.metadata?.sessionId!==e)return s;const r=Array.isArray(s.metadata?.pending)?s.metadata.pending:[],a=[...Array.isArray(s.metadata?.satisfied)?s.metadata.satisfied:[]],c=[],l=new Set(a.map(_t));for(const h of r){const g=_t(h);if(!n.has(g)){c.push(h);continue}l.has(g)||(l.add(g),a.push(h))}if(c.length===r.length)return s;i=!0;const u=s.metadata?.authGatePresentation==="append"||s.metadata?.authGatePresentation==="update"?s.metadata.authGatePresentation:void 0;return this.buildAuthGateMessage({messageId:s.id,sessionId:e,code:typeof s.metadata?.authCode=="string"?s.metadata.authCode:void 0,pending:c,satisfied:a,timestamp:s.timestamp,presentation:u})}),i&&(this.evictOldMessages(),this.syncMessageIds(),this.emit("messagesReplaced",{messages:this.getMessages()})),this.activeAuthGateMessageIds.delete(e)}resolveHistorySessionId(){return this.uploadConfig?.getSessionId?.()??this.transport.getSessionId()}buildHistoryUrl(e,n){if(!this.uploadConfig)throw new Error("History hydration requires upload configuration");const i=this.uploadConfig.getEndpoint(),s=this.uploadConfig.getProjectId(),r=new URL(`/api/projects/${encodeURIComponent(s)}/sessions/${encodeURIComponent(e)}/messages`,i);return r.searchParams.set("direction","asc"),r.searchParams.set("limit",String(Tu)),n&&r.searchParams.set("cursor",n),r.toString()}async fetchPersistedHistory(e){if(!this.uploadConfig)return[];const n=await this.uploadConfig.getAuthToken(),i=[];let s;for(let r=0;r<Au;r+=1){const o=await fetch(this.buildHistoryUrl(e,s),{cache:"no-store",headers:{"X-SDK-Token":n}});if(!o.ok)throw new Error(`History request failed: ${o.status}`);const a=Zu(await o.json());if(i.push(...a.messages.map(c=>{const l=_i(c.metadata,c.contentEnvelope?.localization),u=c.attachments&&c.attachments.length>0?c.attachments:nn(l);return{id:c.id,role:c.role,content:Br(c.role,c.content.trim().length>0?c.content:c.contentEnvelope?.text??""),timestamp:c.timestamp,...c.contentEnvelope?.voiceConfig?{voiceConfig:c.contentEnvelope.voiceConfig}:{},...c.contentEnvelope?.richContent?{richContent:c.contentEnvelope.richContent}:{},...c.contentEnvelope?.actions?{actions:c.contentEnvelope.actions}:{},...c.contentEnvelope?.renderables?{renderables:c.contentEnvelope.renderables}:{},...l?{metadata:l}:{},messageSource:c.messageSource??et({role:c.role,metadata:l}),...u.length>0?{attachments:u}:{},...c.citations&&c.citations.length>0?{citations:c.citations}:{}}})),!a.hasMore||!a.nextCursor)break;s=a.nextCursor}return this.annotateMessagesWithSubmittedActions(i)}mergeHydratedMessages(e){if(e.length===0)return;const n=this.buildMessageIdSet(),i=new Map;for(const r of this.messages){const o=this.buildMessageFingerprint(r);i.set(o,(i.get(o)??0)+1)}const s=e.filter(r=>{if(n.has(r.id))return!1;n.add(r.id);const o=this.buildMessageFingerprint(r),a=i.get(o)??0;return a>0?(i.set(o,a-1),!1):!0});if(s.length!==0){this.messages=this.annotateMessagesWithSubmittedActions([...this.messages,...s]).sort((r,o)=>r.timestamp.getTime()-o.timestamp.getTime()),this.evictOldMessages(),this.syncMessageIds();for(const r of s)this.emit("message",r)}}evictOldMessages(){this.messages.length>Hr&&(this.messages=this.messages.slice(-Hr),this.syncMessageIds())}buildMessageIdSet(){return new Set(this.messageIds)}syncMessageIds(){this.messageIds.clear();for(const e of this.messages)this.messageIds.add(e.id)}buildTranscriptMessages(e){const n=[...e].sort(Jr),i=new Map;for(const s of n){const r=i.get(s.id);(!r||th(r,s))&&i.set(s.id,s)}return[...i.values()].sort(Jr).map(eo)}buildMessageFingerprint(e){return JSON.stringify({role:e.role,content:e.content,voiceConfig:e.voiceConfig??null,richContent:e.richContent??null,actions:e.actions??null,renderables:e.renderables??null,attachments:e.attachments??null,localization:e.metadata&&He(e.metadata.localization)?e.metadata.localization:null})}generateId(){return"msg_"+Math.random().toString(36).substring(2,15)}beginOutboundTurn(e){this.activeJitCardMessageId=null,this.suppressNextEmptyResponseError=!1,this.activeResponseMessageId=null,this.activeOutboundMessageId=e??null;const n=this.activity.kind==="typing";this.setActivity({kind:"typing"}),n&&this.emit("typing",{isTyping:!0})}rollbackOutboundTurn(e){this.activeResponseMessageId=null,(!e||this.activeOutboundMessageId===e)&&(this.activeOutboundMessageId=null),e&&this.discardRecoverableSend(e),this.setActivity({kind:"idle"}),this.emit("responseCancelled",{reason:"client_cancel",ownsCurrentResponse:!0})}discardRecoverableSend(e){const n=this.recoverableSends.findIndex(i=>i.messageId===e);n>=0&&this.recoverableSends.splice(n,1)}resetTransportSessionState(e){e==="session_switch"&&this.clearMessages(),this.resetEphemeralSessionState()}resetEphemeralSessionState(){this.historyHydrationGeneration+=1,this.historyHydrationPromise=null,this.historyHydrationSessionId=null,this.recoverableSends.length=0,this.staleSessionRecoveryPromise=null,this.activeJitCardMessageId=null,this.activeResponseMessageId=null,this.activeOutboundMessageId=null,this.cancelledResponseIds.clear(),this.setActivity({kind:"idle"},{emitStatusClear:!1})}setActivity(e,n={}){const i=this.activity;i.kind===e.kind&&(e.kind!=="status"||i.kind==="status"&&i.message===e.message&&i.operation===e.operation)||(this.activity=e,i.kind==="typing"&&e.kind!=="typing"&&this.emit("typing",{isTyping:!1}),i.kind==="status"&&e.kind!=="status"&&n.emitStatusClear!==!1&&this.emit("statusClear",void 0),e.kind==="typing"&&i.kind!=="typing"&&this.emit("typing",{isTyping:!0}))}log(...e){this.debug&&console.log("[AgentSDK:Chat]",...e)}}function to(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function sh(t){const e=t.eventType;return typeof e!="string"||e.length===0?null:{...t,type:e}}function no(t){return to(t.event)??sh(t)??null}function io(t){return to(t.data)??t}const rh=24e3;class oh{audioContext=null;sampleRate;queue=[];isPlaying=!1;currentSource=null;nextStartTime=0;_isSpeaking=!1;onSpeakingChange;constructor(e){this.sampleRate=e?.sampleRate||rh,this.onSpeakingChange=e?.onSpeakingChange}async init(){this.audioContext||(this.audioContext=new AudioContext({sampleRate:this.sampleRate}),this.audioContext.state==="suspended"&&await this.audioContext.resume())}enqueue(e){if(!this.audioContext)return;const n=new Int16Array(e),i=new Float32Array(n.length);for(let r=0;r<n.length;r++)i[r]=n[r]/32768;const s=this.audioContext.createBuffer(1,i.length,this.sampleRate);s.getChannelData(0).set(i),this.queue.push(s),this.isPlaying||this.playNext()}interrupt(){if(this.queue.length=0,this.currentSource){try{this.currentSource.stop()}catch{}this.currentSource=null}this.isPlaying=!1,this.nextStartTime=0,this.setSpeaking(!1)}async destroy(){this.onSpeakingChange=void 0,this.interrupt();const e=this.audioContext;this.audioContext=null,e&&await e.close()}get isSpeaking(){return this._isSpeaking}playNext(){if(!this.audioContext||this.queue.length===0){this.isPlaying=!1,this.setSpeaking(!1);return}this.isPlaying=!0,this.setSpeaking(!0);const e=this.queue.shift(),n=this.audioContext.createBufferSource();n.buffer=e,n.connect(this.audioContext.destination);const i=Math.max(this.audioContext.currentTime,this.nextStartTime);n.start(i),this.nextStartTime=i+e.duration,this.currentSource=n,n.onended=()=>{this.currentSource=null,queueMicrotask(()=>this.playNext())}}setSpeaking(e){this._isSpeaking!==e&&(this._isSpeaking=e,this.onSpeakingChange?.(e))}}class Rt extends ke{audioContext=null;mediaStream=null;processor=null;sourceNode=null;active=!1;async start(e){if(this.active)return;const n=e?.sampleRate??16e3,i=e?.bufferSize??4096;try{const s={audio:e?.deviceId?{deviceId:{exact:e.deviceId},sampleRate:{ideal:n}}:{sampleRate:{ideal:n}}};this.mediaStream=await navigator.mediaDevices.getUserMedia(s),this.audioContext=new AudioContext({sampleRate:n}),this.audioContext.state==="suspended"&&await this.audioContext.resume(),this.sourceNode=this.audioContext.createMediaStreamSource(this.mediaStream),this.processor=this.audioContext.createScriptProcessor(i,1,1),this.processor.onaudioprocess=r=>{if(!this.active)return;const o=r.inputBuffer.getChannelData(0),a=new Float32Array(o),c=Rt.float32ToPCM16(a);this.emit("audioData",{pcm16:c,float32:a})},this.sourceNode.connect(this.processor),this.processor.connect(this.audioContext.destination),this.active=!0,this.emit("started",void 0)}catch(s){this.cleanup();const r=s instanceof Error?s:new Error(String(s));throw this.emit("error",{error:r}),r}}stop(){this.active&&(this.cleanup(),this.emit("stopped",void 0))}isActive(){return this.active}getMediaStream(){return this.mediaStream}static float32ToPCM16(e){const n=new Int16Array(e.length);for(let i=0;i<e.length;i++){const s=Math.max(-1,Math.min(1,e[i]));n[i]=s<0?s*32768:s*32767}return n}static pcm16ToBase64(e){const n=new Uint8Array(e.buffer,e.byteOffset,e.byteLength);let i="";for(let s=0;s<n.length;s++)i+=String.fromCharCode(n[s]);return btoa(i)}cleanup(){if(this.active=!1,this.processor){this.processor.onaudioprocess=null;try{this.processor.disconnect()}catch{}this.processor=null}if(this.sourceNode){try{this.sourceNode.disconnect()}catch{}this.sourceNode=null}this.mediaStream&&(this.mediaStream.getTracks().forEach(e=>e.stop()),this.mediaStream=null),this.audioContext&&(this.audioContext.close().catch(()=>{}),this.audioContext=null)}}const an={positiveSpeechThreshold:.8,negativeSpeechThreshold:.4,redemptionMs:120,minSpeechMs:90,preSpeechPadMs:150},ah="/api/sdk/embed/script",so="/api/sdk/assets",ro=`${so}/vad-web/`,oo=`${so}/onnxruntime-web/`,ch=16,ao=new Map,co=new Map;function Nt(){return globalThis}function lo(){if(typeof document>"u")return;const t=[];document.currentScript instanceof HTMLScriptElement&&t.push(document.currentScript),t.push(...Array.from(document.querySelectorAll("script[src]")));for(const e of t){const n=e.getAttribute("src");if(n)try{const i=new URL(n,document.baseURI);if(i.pathname.replace(/\/+$/,"")===ah)return i.origin}catch{}}}function uo(){const t=lo();return t?`${t}${ro}`:ro}function ho(){const t=lo();return t?`${t}${oo}`:oo}function lh(){return`${uo()}bundle.min.js`}function dh(){return`${ho()}ort.wasm.min.js`}function po(t){const e=t?.trim();if(e)return e;if(typeof document>"u")return;const n=document.currentScript instanceof HTMLScriptElement&&(document.currentScript.nonce||document.currentScript.getAttribute("nonce"))||void 0;return n||document.querySelector("script[nonce]")?.nonce||document.querySelector("script[nonce]")?.getAttribute("nonce")||void 0}function mo(t){if(typeof document>"u")return t;const e=new URL(t,document.baseURI);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error(`Unsupported browser script URL protocol: ${e.protocol}`);if(e.username||e.password)throw new Error("Browser script URLs must not include credentials");return e.href}function fo(t,e,n){return e()?Promise.resolve():typeof document>"u"?Promise.reject(new Error(`Cannot load browser script outside a document: ${t}`)):new Promise((i,s)=>{const r=document.createElement("script");r.src=t,r.async=!0,r.crossOrigin="anonymous",n&&(r.nonce=n),r.onload=()=>{e()?i():s(new Error(`Browser script loaded without exposing its expected global: ${t}`))},r.onerror=()=>s(new Error(`Failed to load browser script: ${t}`)),(document.head??document.documentElement).appendChild(r)})}function go(t,e,n){if(t.size>=ch&&!t.has(e)){const s=t.keys().next().value;s&&t.delete(s)}const i=n.finally(()=>{t.get(e)===i&&t.delete(e)});return t.set(e,i),i}function uh(t,e){if(Nt().ort)return Promise.resolve();const n=mo(t),i=po(e),s=`${n}
${i??""}`,r=ao.get(s);return r||go(ao,s,fo(n,()=>!!Nt().ort,i))}function hh(t,e){if(Nt().vad)return Promise.resolve();const n=mo(t),i=po(e),s=`${n}
${i??""}`,r=co.get(s);return r||go(co,s,fo(n,()=>!!Nt().vad,i))}async function ph(t){Nt().vad||(await uh(t.onnxRuntimeScriptUrl||dh(),t.scriptNonce),await hh(t.vadScriptUrl||lh(),t.scriptNonce));const e=Nt().vad;if(!e)throw new Error("VAD browser bundle did not expose window.vad");return e}class bo extends ke{config;vad=null;available=!1;running=!1;constructor(e){super(),this.config=e||{}}async initialize(){try{const e=await ph(this.config),n=e.MicVAD||e.default?.MicVAD;return n?(this.vad=await n.new({baseAssetPath:this.config.baseAssetPath||uo(),onnxWASMBasePath:this.config.onnxWASMBasePath||ho(),positiveSpeechThreshold:this.config.positiveSpeechThreshold??an.positiveSpeechThreshold,negativeSpeechThreshold:this.config.negativeSpeechThreshold??an.negativeSpeechThreshold,redemptionMs:this.config.redemptionMs??an.redemptionMs,minSpeechMs:this.config.minSpeechMs??an.minSpeechMs,preSpeechPadMs:this.config.preSpeechPadMs??an.preSpeechPadMs,onSpeechStart:()=>{this.emit("speechStart",void 0)},onSpeechEnd:i=>{this.emit("speechEnd",{audio:i})},onVADMisfire:()=>{this.emit("misfire",void 0)}}),this.available=!0,this.emit("initialized",{available:!0}),!0):(this.available=!1,this.emit("initialized",{available:!1}),!1)}catch{return this.available=!1,this.emit("initialized",{available:!1}),!1}}start(){!this.available||!this.vad||this.running||(this.vad.start(),this.running=!0)}pause(){!this.available||!this.vad||!this.running||(this.vad.pause(),this.running=!1)}isAvailable(){return this.available}isRunning(){return this.running}destroy(){if(this.vad){try{this.vad.pause(),this.vad.destroy?.()}catch{}this.vad=null}this.running=!1,this.available=!1}}class yo extends ke{speaking=!1;startSpeech(){this.speaking||(this.speaking=!0,this.emit("speechStart",void 0))}endSpeech(e){this.speaking&&(this.speaking=!1,this.emit("speechEnd",{audio:e}))}isSpeaking(){return this.speaking}destroy(){this.speaking=!1}}function mh(t){return t==="voice"?"voice":"chat"}function fh(t){const e=t.chatEnabled,n=t.voiceEnabled&&t.voiceSupported,i=[];e&&i.push("chat"),n&&i.push("voice");const s=t.currentMode??mh(t.configuredMode),r=i.includes(s)?s:i[0]??null;return{chatEnabled:t.chatEnabled,voiceEnabled:t.voiceEnabled,chatAvailable:e,voiceAvailable:n,allowedModes:i,effectiveMode:r,showModeToggle:t.configuredMode==="unified"&&e&&n}}function gh(t,e){const n=globalThis,i=n.window??n,s=n.navigator??n;if(!i||!s)return!1;const r=typeof i.AudioContext=="function"||typeof i.webkitAudioContext=="function";return typeof s.mediaDevices?.getUserMedia=="function"&&r}function Li(){return gh()}function vo(t){const e=t;return(e.message??e.error)||"Voice error"}class Pn extends ke{sessionManager;debug;options;sessionMessageUnsubscribe=null;state="idle";isMuted=!1;currentTranscript="";hasMicPermission=null;voiceMode="pipeline";voiceCapabilities;realtimePlayer=null;audioCapture=null;vadAdapter=null;isBargeInEnabled;lastThoughtData=null;statusMessageText=null;pipelineAudioChunks=[];pipelineAudioElement=null;pipelineAudioUrl=null;isPipelinePlaying=!1;liveSyncEnabled=!1;transcriptPublishHandler=null;constructor(e,n=!1,i){super(),this.sessionManager=e,this.debug=n,this.options=i||{},this.isBargeInEnabled=this.options.enableBargeIn!==!1}async start(){if(!this.sessionManager.isConnected())throw new Error("Not connected to the platform");if(this.state!=="idle")throw new Error("Cannot start voice from state: "+this.state);if(!Pn.isSupported())throw new Error("Voice is not supported in this browser");this.setupMessageHandlers(),this.setState("connecting");try{if(this.log("Requesting microphone permission"),!await this.requestMicPermission())throw this.hasMicPermission=!1,this.emit("micPermissionDenied",void 0),new Error("Microphone permission denied");this.hasMicPermission=!0;const n=this.sessionManager.getSessionId();this.sessionManager.send({type:"voice_start",sessionId:n}),await this.waitForVoiceStarted(),this.voiceMode==="realtime"?this.initRealtimePlayer():await this.initPipelineVoice(),this.setState("ready"),this.emit("ready",void 0),this.log("Voice started successfully",{mode:this.voiceMode})}catch(e){throw this.destroyPipelineVoice(),this.teardownMessageHandlers(),this.realtimePlayer=null,this.voiceMode="pipeline",this.voiceCapabilities=void 0,this.currentTranscript="",this.setState("error"),this.emit("error",{error:e}),e}}async stop(){this.log("Stopping voice");const e=this.state!=="idle",n=this.realtimePlayer;this.teardownMessageHandlers(),this.destroyPipelineVoice();const i=this.sessionManager.getSessionId();if(e&&i&&this.sessionManager.isConnected()&&this.sessionManager.send({type:"voice_stop",sessionId:i}),this.realtimePlayer=null,this.voiceMode="pipeline",this.voiceCapabilities=void 0,this.currentTranscript="",this.setState("idle"),n)try{await n.destroy()}catch(s){const r=s instanceof Error?s:new Error(String(s));this.log("Failed to destroy realtime audio player",r),this.emit("error",{error:r})}}async dispose(){await this.stop(),this.disableLiveSync(),this.removeAllListeners()}mute(){this.isMuted=!0;const e=this.audioCapture?.getMediaStream();e&&e.getAudioTracks().forEach(n=>{n.enabled=!1}),this.vadAdapter?.pause?.(),this.log("Muted")}unmute(){this.isMuted=!1;const e=this.audioCapture?.getMediaStream();e&&e.getAudioTracks().forEach(n=>{n.enabled=!0}),this.vadAdapter?.start?.(),this.log("Unmuted")}toggleMute(){return this.isMuted?this.unmute():this.mute(),this.isMuted}getState(){return this.state}getInfo(){return{state:this.state,voiceMode:this.voiceMode,isMuted:this.isMuted,currentTranscript:this.currentTranscript,hasMicPermission:this.hasMicPermission??void 0,capabilities:this.voiceCapabilities}}isActive(){return this.state!=="idle"&&this.state!=="error"}isListening(){return this.state==="listening"}isSpeaking(){return this.state==="speaking"}static isSupported(){return Li()}getVoiceMode(){return this.voiceMode}getLastThought(){return this.lastThoughtData}getStatusMessage(){return this.statusMessageText}enableLiveSync(e){this.liveSyncEnabled=!0,this.transcriptPublishHandler=e,this.log("Live sync enabled")}disableLiveSync(){this.liveSyncEnabled=!1,this.transcriptPublishHandler=null,this.log("Live sync disabled")}isLiveSyncEnabled(){return this.liveSyncEnabled}publishVoiceTranscript(e,n){if(!this.liveSyncEnabled||!this.transcriptPublishHandler||!n)return;const i=this.sessionManager.getSessionId()||"",s={id:"vt_"+Math.random().toString(36).substring(2,15),sessionId:i,role:"user",content:e,channel:"voice",sourceChannel:"voice",inputMode:"speech",sequence:Date.now(),timestamp:new Date,final:!0};try{this.transcriptPublishHandler(s)}catch(r){this.log("Error publishing voice transcript:",r)}}setupMessageHandlers(){this.sessionMessageUnsubscribe||(this.sessionMessageUnsubscribe=this.sessionManager.on("message",e=>{this.handleServerMessage(e)}))}teardownMessageHandlers(){this.sessionMessageUnsubscribe&&(this.sessionMessageUnsubscribe(),this.sessionMessageUnsubscribe=null)}handleServerMessage(e){const n=e;switch(e.type){case"transcription":this.handleTranscription({text:n.text,isFinal:n.isFinal,confidence:n.confidence});break;case"voice_response_start":this.setState("speaking"),this.emit("responseStart",{messageId:n.messageId});break;case"voice_response_chunk":this.emit("responseChunk",{messageId:n.messageId,text:n.text});break;case"voice_response_end":this.setState("ready"),this.emit("responseEnd",{messageId:n.messageId,text:n.text});break;case"voice_speaking":n.isSpeaking?this.setState("speaking"):this.setState("ready"),this.emit("speaking",{isSpeaking:n.isSpeaking});break;case"voice_error":this.emit("error",{error:new Error(vo(e))});break;case"voice_audio_chunk":this.handlePipelineAudioChunk(n.audio);break;case"voice_speaking_end":this.handlePipelineSpeakingEnd();break;case"voice_barge_in_ack":this.log("Barge-in acknowledged by server"),this.handleServerBargeInAck();break;case"voice_processing":this.setState("processing");break;case"voice_realtime_audio":if(this.voiceMode==="realtime"&&this.realtimePlayer){const i=n.audio,s=Uint8Array.from(atob(i),r=>r.charCodeAt(0));this.realtimePlayer.enqueue(s.buffer),this.emit("realtimeAudio",{audio:s.buffer})}break;case"voice_realtime_transcript":if(this.voiceMode==="realtime"){const i=n.text,s=n.role,r=n.isFinal;this.emit("realtimeTranscript",{text:i,role:s,isFinal:r}),s==="user"&&(this.emit("transcription",{text:i,isFinal:r,confidence:1}),r&&(this.emit("transcriptionFinal",{text:i,confidence:1}),this.publishVoiceTranscript(i,!0)))}break;case"trace_event":this.handleTraceEvent(n);break}}handleTraceEvent(e){const n=no(e),i=n?io(n):null;if(!n||typeof n.type!="string"||!i)return;const s=this.sessionManager.getScope(),r=s?.showActivityUpdates===!0,o=Sr(s?.activityVisibilityPolicy);switch(n.type){case"tool_thought":{if(!r||!Be(o,"thoughtSummaries"))return;const a={toolName:o.exposeToolNames&&(i.toolName??n.toolName)||"",thought:St((i.thought??n.thought)||"",o.maxTextChars),reasoning:St((i.reasoning??n.reasoning)||"",o.maxTextChars),agent:o.exposeAgentNames&&(i.agentName??i.agent??n.agentName??n.agent)||""};this.lastThoughtData=a,this.emit("thought",a);break}case"status_update":{if(!r||!Be(o,"fillers"))return;const a=St((i.text??n.text)||"",o.maxTextChars);this.statusMessageText=a,this.emit("statusUpdate",{text:a,operation:(i.operation??n.operation)||"general",...i.fillerId??n.fillerId?{fillerId:i.fillerId??n.fillerId}:{},...i.turnId??n.turnId?{turnId:i.turnId??n.turnId}:{}});break}case"status_clear":if(!r||!Be(o,"fillers"))return;this.statusMessageText=null,this.emit("statusClear",void 0);break}}handleTranscription(e){this.currentTranscript=e.text,e.isFinal?(this.setState("processing"),this.emit("transcriptionFinal",{text:e.text,confidence:e.confidence??1}),this.publishVoiceTranscript(e.text,!0)):(this.setState("listening"),this.emit("transcription",{text:e.text,isFinal:!1,confidence:e.confidence}))}async initPipelineVoice(){this.audioCapture=new Rt,await this.audioCapture.start({sampleRate:this.options.sampleRate??16e3,deviceId:this.options.deviceId});const e=new bo(this.options.vadConfig),n=await e.initialize();n?(this.vadAdapter=e,this.log("VAD initialized (automatic speech detection)")):(e.destroy(),this.vadAdapter=new yo,this.log("VAD not available, using manual push-to-talk")),this.emit("vadAvailable",{available:n}),this.wireVADEvents(this.vadAdapter),this.vadAdapter.start?.(),this.setState("listening")}wireVADEvents(e){e.on("speechStart",()=>{this.isPipelinePlaying&&this.isBargeInEnabled&&(this.log("Barge-in detected"),this.performBargeIn()),this.setState("listening")}),e.on("speechEnd",({audio:n})=>{const i=Rt.float32ToPCM16(n),s=Rt.pcm16ToBase64(i),r=this.sessionManager.getSessionId();r&&this.sessionManager.isConnected()&&(this.sessionManager.send({type:"voice_audio",sessionId:r,audio:s}),this.sessionManager.send({type:"speech_end",sessionId:r})),this.setState("processing")})}performBargeIn(){this.stopPipelineAudio();const e=this.sessionManager.getSessionId();e&&this.sessionManager.isConnected()&&this.sessionManager.send({type:"barge_in",sessionId:e}),this.emit("bargeIn",void 0)}handlePipelineAudioChunk(e){if(!e)return;const n=Uint8Array.from(atob(e),i=>i.charCodeAt(0));this.pipelineAudioChunks.push(n),this.setState("speaking")}handlePipelineSpeakingEnd(){this.playPipelineAudio()}handleServerBargeInAck(){this.stopPipelineAudio(),this.realtimePlayer?.interrupt(),(this.state==="speaking"||this.state==="processing")&&this.setState(this.voiceMode==="realtime"?"ready":"listening"),this.emit("speaking",{isSpeaking:!1})}playPipelineAudio(){if(this.pipelineAudioChunks.length===0)return;const e=this.pipelineAudioChunks.reduce((a,c)=>a+c.length,0),n=new Uint8Array(e);let i=0;for(const a of this.pipelineAudioChunks)n.set(a,i),i+=a.length;this.pipelineAudioChunks=[];const s=new Blob([n],{type:"audio/mp3"}),r=URL.createObjectURL(s);this.pipelineAudioUrl=r;const o=new Audio(r);this.pipelineAudioElement=o,this.isPipelinePlaying=!0,o.onended=()=>{this.revokePipelineAudioUrl(),this.pipelineAudioElement=null,this.isPipelinePlaying=!1,this.setState("listening"),this.emit("speaking",{isSpeaking:!1})},o.onerror=()=>{this.revokePipelineAudioUrl(),this.pipelineAudioElement=null,this.isPipelinePlaying=!1,this.setState("listening"),this.emit("speaking",{isSpeaking:!1})},this.emit("speaking",{isSpeaking:!0}),o.play().catch(a=>{this.log("Failed to play pipeline audio",a),this.revokePipelineAudioUrl(),this.pipelineAudioElement=null,this.isPipelinePlaying=!1,this.setState("listening"),this.emit("speaking",{isSpeaking:!1})})}stopPipelineAudio(){const e=this.pipelineAudioElement;this.pipelineAudioElement=null,e&&(e.onended=null,e.onerror=null,e.pause(),e.src=""),this.revokePipelineAudioUrl(),this.pipelineAudioChunks=[],this.isPipelinePlaying=!1}revokePipelineAudioUrl(){this.pipelineAudioUrl&&(URL.revokeObjectURL(this.pipelineAudioUrl),this.pipelineAudioUrl=null)}destroyPipelineVoice(){this.stopPipelineAudio(),this.vadAdapter&&(this.vadAdapter.destroy(),this.vadAdapter=null),this.audioCapture&&(this.audioCapture.stop(),this.audioCapture=null)}initRealtimePlayer(){this.realtimePlayer||(this.realtimePlayer=new oh({sampleRate:24e3,onSpeakingChange:e=>{this.emit("speaking",{isSpeaking:e}),e?this.setState("speaking"):this.setState("ready")}}),this.realtimePlayer.init().catch(e=>{this.log("Failed to init realtime audio player",e)}))}async requestMicPermission(){try{return(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(n=>n.stop()),!0}catch{return!1}}waitForVoiceStarted(){return new Promise((e,n)=>{let i=()=>{};const s=setTimeout(()=>{r(),this.voiceMode="pipeline",this.voiceCapabilities=void 0,e()},5e3),r=()=>{clearTimeout(s),i()},o=a=>{if(a.type==="voice_started"){r();const c=a;this.voiceMode=c.voiceMode||"pipeline",this.voiceCapabilities=c.capabilities,e()}else a.type==="voice_error"&&(r(),n(new Error(vo(a))))};i=this.sessionManager.on("message",o)})}setState(e){if(this.state!==e){const n=this.state;this.state=e,this.emit("stateChange",{state:e,previousState:n})}}log(...e){this.debug&&console.log("[AgentSDK:Voice]",...e)}}function it(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function So(t){const e=it(t)?t:void 0,n=it(e?.event)?e.event:void 0,i=typeof e?.type=="string"?e.type:void 0,s=typeof e?.sessionId=="string"?e.sessionId:void 0,r=typeof n?.type=="string"?n.type:typeof n?.providerEventType=="string"?n.providerEventType:void 0;return{...i?{type:i}:{},...s?{sessionId:s}:{},...r?{eventType:r}:{}}}function bh(t){return it(t)?t:void 0}function yh(t,e){const n=it(t)?{...t}:void 0;return e?{...n??{},localization:n?.localization&&it(n.localization)?n.localization:e}:n}class wo extends ke{sessionManager;debug;capabilities={supportsThoughts:!0,supportsHandoff:!0,supportsFileUpload:!0,supportsVoice:!0};constructor(e,n=!1){super(),this.sessionManager=e,this.debug=n,this.setupEventTranslation()}async connect(){return this.sessionManager.connect()}async reconnect(e){return this.sessionManager.reconnect(e)}disconnect(){this.sessionManager.disconnect()}isConnected(){return this.sessionManager.isConnected()}send(e){this.sessionManager.send({...e})}getSessionId(){return this.sessionManager.getSessionId()}getActiveLiveSessionId(){return this.sessionManager.getActiveLiveSessionId()}on(e,n){return super.on(e,n)}setupEventTranslation(){this.sessionManager.on("connected",()=>{this.emit("connected",void 0)}),this.sessionManager.on("disconnected",()=>{this.emit("disconnected",void 0)}),this.sessionManager.on("error",({error:e})=>{this.emit("error",{code:"SESSION_ERROR",message:e.message,recoverable:!0})}),this.sessionManager.on("message",e=>{const n=this.translateMessage(e);n?((e.type==="agent_transfer_event"||e.type==="agent_media")&&this.log("Forwarded agent event:",So(n)),this.emit("message",n)):(e.type==="agent_transfer_event"||e.type==="agent_media")&&this.log("Ignored malformed agent event:",So(e))})}translateMessage(e){const n=e,i=this.sessionManager.getScope(),s=i?.showActivityUpdates===!0,r=Sr(i?.activityVisibilityPolicy);switch(e.type){case"response_start":return{type:"response_start",messageId:n.messageId??""};case"response_chunk":return{type:"response_chunk",content:n.chunk??"",messageId:n.messageId??""};case"execution_cancelled":return{type:"execution_cancelled",executionId:n.executionId??"",reason:n.reason==="preempted"||n.reason==="timeout"?n.reason:"client_cancel",...typeof n.messageId=="string"&&n.messageId?{messageId:n.messageId}:{},...typeof n.requestMessageId=="string"&&n.requestMessageId?{requestMessageId:n.requestMessageId}:{}};case"response_end":{const o=en(n.contentEnvelope),a=bh(n.localization),c=o?.localization??a,l=o||c?{...o??{},...c?{localization:c}:{}}:void 0;return{type:"response_end",messageId:n.messageId??"",content:n.fullText??n.text??l?.text??"",voiceConfig:_n(n.voiceConfig)??l?.voiceConfig,richContent:Rn(n.richContent)??l?.richContent,actions:Mn(n.actions)??l?.actions,renderables:Nn(n.renderables)??l?.renderables,localization:c,contentEnvelope:l,sourceChannel:n.sourceChannel||void 0,metadata:yh(n.metadata,c),messageSource:vt(n.messageSource),citations:Array.isArray(n.citations)?n.citations:void 0}}case"thought":return!s||!Be(r,"thoughtSummaries")?null:{type:"thought",content:St(n.thought??n.content??"",r.maxTextChars),metadata:{toolName:r.exposeToolNames&&n.toolName||void 0,agentName:r.exposeAgentNames&&(n.agent??n.agentName)||void 0}};case"handoff":return!s||!Be(r,"systemNotices")?null:{type:"handoff",metadata:{handoffFrom:n.fromAgent||void 0,handoffTo:n.toAgent||void 0,agentName:r.exposeAgentNames&&n.toAgent||void 0}};case"error":return{type:"error",content:n.error??n.message??n.content??"",metadata:{errorCode:n.code||void 0,severity:n.severity||"error"}};case"trace_event":{const o=no(n),a=o?io(o):null;return!o||!o.type||!a?null:o.type==="tool_thought"?!s||!Be(r,"thoughtSummaries")?null:{type:"thought",content:St(a.thought??a.reasoning??o.thought??o.reasoning??"",r.maxTextChars),metadata:{toolName:r.exposeToolNames&&(a.toolName??o.toolName)||void 0,agentName:r.exposeAgentNames&&(a.agentName??a.agent??o.agentName??o.agent)||void 0,traceIds:o.id?[o.id]:void 0}}:o.type==="handoff"?!s||!Be(r,"systemNotices")?null:{type:"handoff",metadata:{handoffFrom:(a.fromAgent??a.from)||void 0,handoffTo:(a.toAgent??a.to)||void 0,agentName:r.exposeAgentNames&&(a.toAgent??a.to)||void 0,traceIds:o.id?[o.id]:void 0}}:o.type==="error"?{type:"error",content:a.message??a.error??"An error occurred",metadata:{errorCode:a.code||void 0,severity:a.severity||"error",traceIds:o.id?[o.id]:void 0}}:o.type==="status_update"?!s||!Be(r,"fillers")?null:{type:"status_update",text:St(a.text??o.text??"",r.maxTextChars),operation:(a.operation??o.operation)||void 0,...a.fillerId??o.fillerId?{fillerId:a.fillerId??o.fillerId}:{},...a.turnId??o.turnId?{turnId:a.turnId??o.turnId}:{}}:o.type==="status_clear"?!s||!Be(r,"fillers")?null:{type:"status_clear"}:null}case"auth_challenge":return{type:"auth_challenge",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId??"",toolCallId:n.toolCallId??"",authType:n.authType??"",authUrl:n.authUrl||void 0,profileId:n.profileId??"",profileName:n.profileName??"",prompt:n.prompt??"",timeoutMs:n.timeoutMs??0};case"auth_challenge_resolved":return{type:"auth_challenge_resolved",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId??"",toolCallId:n.toolCallId??"",outcome:n.outcome==="cancelled"?"cancelled":"authorized"};case"status_update":return!s||!Be(r,"fillers")?null:{type:"status_update",text:St(n.text??"",r.maxTextChars),operation:n.operation||void 0,...n.fillerId?{fillerId:n.fillerId}:{},...n.turnId?{turnId:n.turnId}:{}};case"status_clear":return!s||!Be(r,"fillers")?null:{type:"status_clear"};case"tool_warnings":return{type:"tool_warnings",sessionId:n.sessionId||void 0,warnings:Array.isArray(n.warnings)?n.warnings:[]};case"session_health":return{type:"session_health",sessionId:n.sessionId||void 0,health:Array.isArray(n.health)?n.health:[]};case"auth_required":return{type:"auth_required",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId??"",presentation:n.presentation==="append"||n.presentation==="update"?n.presentation:void 0,pending:Array.isArray(n.pending)?n.pending:[],satisfied:Array.isArray(n.satisfied)?n.satisfied:[]};case"auth_gate_updated":return{type:"auth_gate_updated",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId??"",pending:Array.isArray(n.pending)?n.pending:[],satisfied:Array.isArray(n.satisfied)?n.satisfied:[]};case"auth_gate_satisfied":return{type:"auth_gate_satisfied",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId??""};case"message_queued":return{type:"message_queued",code:typeof n.code=="string"?n.code:void 0,sessionId:n.sessionId||void 0,reason:n.reason??"queued"};case"user_message_rendered":{const o=typeof n.messageId=="string"?n.messageId:"";return o?{type:"user_message_rendered",messageId:o,content:typeof n.content=="string"?n.content:"",status:n.status==="withheld"?"withheld":"rendered"}:null}case"agent_media":return it(n.event)?{type:"agent_media",event:{...n.event},...typeof n.sessionId=="string"&&n.sessionId.trim().length>0?{sessionId:n.sessionId}:{}}:null;case"agent_transfer_event":{const o=it(n.event)?n.event:void 0;return typeof n.sessionId!="string"||n.sessionId.trim().length===0||!o||typeof o.type!="string"||o.type.trim().length===0?null:{type:"agent_transfer_event",sessionId:n.sessionId,messageSource:vt(n.messageSource),event:{type:o.type,...it(o.data)?{data:{...o.data}}:{},...typeof o.timestamp=="string"?{timestamp:o.timestamp}:{}}}}case"agent_transfer_survey.ack":{if(typeof n.artemisSessionId!="string"||n.artemisSessionId.trim().length===0)return null;const o=n.error;return{type:"agent_transfer_survey.ack",artemisSessionId:n.artemisSessionId,success:n.success===!0,...typeof n.feedbackId=="string"?{feedbackId:n.feedbackId}:{},...o&&typeof o.code=="string"&&typeof o.message=="string"?{error:{code:o.code,message:o.message}}:{}}}case"feedback.ack":{const o=n.error,a=o&&typeof o.code=="string"&&typeof o.message=="string"?{code:o.code,message:o.message}:void 0;return{type:"feedback.ack",messageId:n.messageId??"",success:n.success===!0,...typeof n.feedbackId=="string"?{feedbackId:n.feedbackId}:{},...typeof n.actionRenderId=="string"?{actionRenderId:n.actionRenderId}:{},...a?{error:a}:{}}}default:return null}}log(...e){this.debug&&console.log("[AgentSDK:Transport]",...e)}}function vh(){const t=globalThis.AudioCodesUA;if(!t)throw new Error("AudioCodes WebRTC SDK bundle is not available. Load the approved AudioCodesUA bundle before starting Contact Center calls.");return t}function Eo(){return()=>{}}function Sh(t){const e=t.endpoint.sipUser?.trim();if(e)return e;const n=t.endpoint.sipURI?.trim();if(n?.startsWith("sip:")){const s=n.slice(4).split("@")[0]?.trim();if(s)return s}if(n)return n;throw new Error("Contact Center call endpoint is missing a SIP target")}class xo{callbacks;userAgent;phone=null;activeCall=null;initialized=!1;constructor(e={},n="ABL-WebSDK-ContactCenter"){this.callbacks=e,this.userAgent=n}async initialize(e){this.phone&&await this.deinit();const n=e.customer.sipUser?.trim()||e.customer.userId?.trim(),i=e.customer.sipPassword?.trim();if(!n||!i)throw new Error("Contact Center customer SIP identity is incomplete");const s=vh(),r=new s;this.phone=r,r.setAcLogger?.(Eo()),r.setJsSipLogger?.(Eo()),r.setServerConfig(e.sbcDetails.addresses,e.sbcDetails.domain,e.sbcDetails.iceServers),r.setAccount(n,e.customer.displayName??n,i,e.customer.sipAuthUser??n),r.setUserAgent?.(this.userAgent),r.setWebSocketKeepAlive?.(10,10,60,!1),r.setReconnectIntervals?.(2,30),r.setRegisterExpires?.(600),r.setDtmfOptions?.(!0,null,null),r.setListeners({loginStateChanged:(o,a)=>{(a==="login"||a==="connected")&&(this.initialized=!0),a==="login failed"&&this.callbacks.onError?.(new Error("AudioCodes login failed"))},callConfirmed:()=>{this.callbacks.onConnected?.()},callTerminated:(o,a,c)=>{this.activeCall=null,this.callbacks.onTerminated?.(typeof c=="string"?c:void 0)},callShowStreams:(o,a,c)=>{a instanceof MediaStream&&this.callbacks.onLocalStream?.(a),c instanceof MediaStream&&this.callbacks.onRemoteStream?.(c)}}),r.init(!0),this.initialized=!0}async startCall(e){if(!this.phone||!this.initialized)throw new Error("AudioCodes SIP adapter is not initialized");if(this.activeCall)throw new Error("A Contact Center call is already active");const n=e.call.callType==="video"?this.phone.VIDEO:this.phone.AUDIO;this.activeCall=this.phone.call(n,Sh(e))}async terminate(){try{this.activeCall?.terminate?.()}finally{this.activeCall=null}}async deinit(){await this.terminate();try{this.initialized?this.phone?.logout?.():this.phone?.deinit?.()}finally{this.phone=null,this.initialized=!1}}setMuted(e){this.activeCall?.muteAudio?.(e)}setCameraEnabled(e){this.activeCall?.muteVideo?.(!e)}startScreenShare(e){this.activeCall?.startScreenSharing?.(e)}stopScreenShare(){this.activeCall?.stopScreenSharing?.()}}class wh{constructor(e){this.sessionManager=e}sessionManager;onMessage(e){return this.sessionManager.on("message",e)}onDisconnected(e){return this.sessionManager.on("disconnected",e)}isConnected(){return this.sessionManager.isConnected()}getSessionId(){return this.sessionManager.getSessionId()}getSessionCapabilities(){return this.sessionManager.getSessionCapabilities()}sendSbcDetailsRequest(e){this.sessionManager.send({type:"contact_center.sbc_details_request",sessionId:this.sessionManager.getSessionId()??void 0,requestId:e})}sendCallResponse(e,n,i){this.sessionManager.send({type:"contact_center.call_response",sessionId:this.sessionManager.getSessionId()??void 0,callId:n.callId,conversationId:n.conversationId,mediaSessionId:n.mediaSessionId??n.callId,decision:e,callType:n.callType,...i?{reason:i}:{}})}}function Ge(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function V(t){return typeof t=="string"&&t.trim().length>0?t.trim():void 0}function Eh(t){return typeof t=="boolean"?t:void 0}function Di(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"&&e.trim().length>0):[]}function xh(t){return Array.isArray(t)?t.filter(e=>Ge(e)):[]}function Ch(t,e){return t==="video"||e===!0?"video":"audio"}function cn(t){return V(t.callId)??V(t.mediaSessionId)??V(t.callSid)??V(t.conversationId)}function Co(t){if(!Ge(t))return;const e={firstName:V(t.firstName),lastName:V(t.lastName),profileIcon:V(t.profileIcon),userId:V(t.userId)};return Object.values(e).some(Boolean)?e:void 0}function Pi(t){if(!Ge(t))return;const e={sipURI:V(t.sipURI)??V(t.sipUri),sipUser:V(t.sipUser),sipPassword:V(t.sipPassword),addresses:Di(t.addresses),domain:V(t.domain),iceServers:Array.isArray(t.iceServers)?t.iceServers.filter(n=>Ge(n)):void 0};return Object.values(e).some(n=>Array.isArray(n)?n.length>0:n)?e:void 0}function ko(t){if(!Ge(t))return;const e={userId:V(t.userId),sipUser:V(t.sipUser),sipPassword:V(t.sipPassword),sipAuthUser:V(t.sipAuthUser),displayName:V(t.displayName)};return Object.values(e).some(Boolean)?e:void 0}function kh(t){if(!Ge(t))return;const e=Di(t.addresses),n=V(t.domain);if(!(e.length===0||!n))return{addresses:e,domain:n,iceServers:xh(t.iceServers)}}function zn(t,e){const n=cn(t);if(!n)return;const i=Eh(t.videoCall)??t.callType==="video",s=Ch(t.callType,i),r=V(t.displayName)??V(t.agentName)??V(t.agentDisplayName),o=Pi(t.endpoint)??Pi(t),a=ko(t.customer);return{callId:n,conversationId:V(t.conversationId),mediaSessionId:V(t.mediaSessionId)??n,callType:s,videoCall:s==="video",...r?{displayName:r}:{},...Co(t.agent)?{agent:Co(t.agent)}:{},...o?{endpoint:o}:{},...a?{customer:a}:{},...e?{rawEvent:e}:{}}}function To(t){const e=t,n=V(t.providerEventType),i=V(t.action);if(n==="call_agent_webrtc"&&i==="invite"){const s=zn(e,t);return s?{type:"incomingCall",call:s}:null}if(n==="call_agent_webrtc_accepted"||i==="accepted"){const s=zn(e,t),r=Pi(t.endpoint),o=ko(t.customer);return s&&r&&o?{type:"endpointReleased",call:s,endpoint:r,customer:o}:null}return n==="call_agent_webrtc_terminated"||n==="call_agent_webrtc_rejected"||n==="call_agent_webrtc_failed"||i==="terminated"||i==="cancelled"||i==="failed"?{type:"callTerminated",callId:cn(e),reason:V(t.reason)??i??n}:n==="webrtc_screenshare"?{type:"screenShareRequested",callId:cn(e),requestId:V(e.requestId)??V(e.idempotencyKey)}:n==="video_call_recording_request"?{type:"recordingConsentRequested",callId:cn(e),requestId:V(e.requestId)??V(e.idempotencyKey)}:null}function Th(t){if(t.type==="contact_center.sbc_details_response")return{type:"sbcDetailsResponse",requestId:V(t.requestId),sessionId:V(t.sessionId),ready:t.ready===!0,responseData:kh(t.responseData),warnings:Di(t.warnings)};if(t.type==="contact_center.call_agent_webrtc"){const e=Ge(t.call)?t.call:t,n=zn(e,t);return n?{type:"incomingCall",call:n}:null}if(t.type==="call_agent_webrtc"){const e=zn(t,t);return e?{type:"incomingCall",call:e}:null}return t.type==="contact_center.terminate_agent_webrtc"||t.type==="terminate_agent_webrtc"?{type:"callTerminated",callId:cn(t),reason:V(t.reason)??"terminated"}:t.type==="agent_media"&&Ge(t.event)?To(t.event):t.type==="agent_transfer_event"&&Ge(t.event)&&t.event.type==="agent:media"&&Ge(t.event.data)?To(t.event.data):null}function Ah(){const t=globalThis.location?.hostname;return t==="localhost"||t==="127.0.0.1"||t==="::1"}function Ih(){return typeof globalThis.navigator>"u"?{supported:!1,reason:"Contact Center requires a browser runtime"}:typeof globalThis.navigator.mediaDevices?.getUserMedia!="function"?{supported:!1,reason:"Browser media APIs are not available"}:globalThis.isSecureContext===!1&&!Ah()?{supported:!1,reason:"Contact Center media requires HTTPS or localhost"}:{supported:!0}}function Mh(){const t=globalThis.navigator?.mediaDevices;if(!t||typeof t.getUserMedia!="function")throw new Error("Browser media devices are not available");return t}function wt(t,e){t&&(t.srcObject=e)}class _h{localStream=null;remoteStream=null;displayStream=null;localElement=null;remoteElement=null;async requestUserMedia(e){this.stopStream(this.localStream);const n=await Mh().getUserMedia({audio:e.audio,video:e.video});return this.localStream=n,wt(this.localElement,n),n}async requestDisplayMedia(){const e=globalThis.navigator?.mediaDevices;if(!e||typeof e.getDisplayMedia!="function")throw new Error("Display capture is not available");return this.stopStream(this.displayStream),this.displayStream=await e.getDisplayMedia({video:!0,audio:!1}),this.displayStream}attachLocalMedia(e){this.localElement=e,wt(e,this.localStream)}attachRemoteMedia(e){this.remoteElement=e,wt(e,this.remoteStream)}setLocalStream(e){this.localStream!==e&&this.stopStream(this.localStream),this.localStream=e,wt(this.localElement,e)}setRemoteStream(e){this.remoteStream!==e&&this.stopStream(this.remoteStream),this.remoteStream=e,wt(this.remoteElement,e)}setAudioMuted(e){this.localStream?.getAudioTracks().forEach(n=>{n.enabled=!e})}setCameraEnabled(e){this.localStream?.getVideoTracks().forEach(n=>{n.enabled=e})}cleanup(){this.stopStream(this.localStream),this.stopStream(this.remoteStream),this.stopStream(this.displayStream),this.localStream=null,this.remoteStream=null,this.displayStream=null,wt(this.localElement,null),wt(this.remoteElement,null)}stopStream(e){e?.getTracks().forEach(n=>{try{n.stop()}catch{}})}}const Rh=1e4,Nh=15e3;let Ao=0;function Lh(){return Ao+=1,`cc-${Date.now()}-${Ao}`}function ln(t){return{addresses:[...t.addresses],domain:t.domain,iceServers:t.iceServers.map(e=>({...e}))}}function Io(t){return t?{...t}:void 0}function Dh(t,e){return!!(t&&e&&(t.sipUser||t.sipURI)&&e.sipUser&&e.sipPassword)}class Mo extends ke{config;debug;transport;mediaLifecycle;requestIdFactory;unsubscribeMessage;unsubscribeDisconnected;state={status:"disabled",reason:"Contact Center is not enabled in SDK config"};sbcDetails=null;pendingSbcRequest=null;pendingEndpointRelease=null;currentCall=null;adapter=null;constructor(e,n,i=!1,s={}){super(),this.config=n,this.debug=i,this.transport=new wh(e),this.mediaLifecycle=new _h,this.requestIdFactory=s.requestIdFactory??Lh,this.createAdapter=s.adapterFactory??(r=>new xo(r)),this.unsubscribeMessage=this.transport.onMessage(r=>this.handleMessage(r)),this.unsubscribeDisconnected=this.transport.onDisconnected(()=>this.handleDisconnected()),this.refreshCapabilityState()}createAdapter;getState(){return{...this.state,capabilities:Io(this.state.capabilities),sbcDetails:this.state.sbcDetails?ln(this.state.sbcDetails):void 0,call:this.state.call?{...this.state.call}:void 0}}isSupported(){const e=Ih();if(!e.supported)return e;const n=this.getContactCenterCapabilities();return this.isConfigEnabled()?n?.enabled?n.sbcDetails?{supported:!0,capabilities:n}:{supported:!1,reason:"Contact Center SBC details are not enabled for this session",capabilities:n}:{supported:!1,reason:n?.disabledReason??"Contact Center is not enabled for this session",capabilities:n}:{supported:!1,reason:"Contact Center is not enabled in SDK config"}}async requestSbcDetails(){if(this.sbcDetails){this.setState("ready",{sbcDetails:this.sbcDetails});return}const e=this.isSupported();if(!e.supported){this.setUnsupported(e.reason??"Contact Center is not supported",e.capabilities);return}if(!this.transport.isConnected()){const i=new Error("Contact Center requires an active SDK session");throw this.setError(i),i}if(this.pendingSbcRequest)return new Promise((i,s)=>{const r=this.pendingSbcRequest.resolve,o=this.pendingSbcRequest.reject;this.pendingSbcRequest.resolve=()=>{r(),i()},this.pendingSbcRequest.reject=a=>{o(a),s(a)}});const n=this.requestIdFactory();return this.setState("sbc_pending",{capabilities:e.capabilities}),new Promise((i,s)=>{const r=setTimeout(()=>{if(this.pendingSbcRequest?.requestId!==n)return;this.pendingSbcRequest=null;const o=new Error("Timed out waiting for Contact Center SBC details");this.setError(o),s(o)},this.config?.timeouts?.sbcDetailsMs??Rh);this.pendingSbcRequest={requestId:n,resolve:i,reject:s,timeout:r};try{this.transport.sendSbcDetailsRequest(n)}catch(o){clearTimeout(r),this.pendingSbcRequest=null;const a=o instanceof Error?o:new Error(String(o));this.setError(a),s(a)}})}async acceptCall(e){const n=this.currentCall;if(!n||n.callId!==e.callId)throw new Error("No matching Contact Center call is pending");if(await this.requestSbcDetails(),!this.sbcDetails)throw new Error("Contact Center SBC details are unavailable");const i=e.media?.video??n.videoCall;this.setState("permission_pending",{call:n});try{const s=await this.mediaLifecycle.requestUserMedia({audio:e.media?.audio!==!1,video:i});this.emit("localStream",{stream:s});const r=this.waitForEndpointRelease(n);this.setState("connecting",{call:n}),this.transport.sendCallResponse("accepted",n);const o=await r;if(!Dh(o.endpoint,o.customer))throw new Error("Contact Center endpoint or customer SIP identity is incomplete");this.adapter=this.createAdapter({onConnected:()=>this.setState("in_call",{call:o.call}),onTerminated:a=>this.finishCall(a??"terminated"),onLocalStream:a=>{this.mediaLifecycle.setLocalStream(a),this.emit("localStream",{stream:a})},onRemoteStream:a=>{this.mediaLifecycle.setRemoteStream(a),this.emit("remoteStream",{stream:a})},onError:a=>this.setError(a)}),await this.adapter.initialize({sbcDetails:this.sbcDetails,customer:o.customer}),await this.adapter.startCall({call:o.call,endpoint:o.endpoint,customer:o.customer}),this.currentCall=o.call,this.setState("in_call",{call:o.call}),this.emit("callAccepted",o.call)}catch(s){const r=s instanceof Error?s:new Error(String(s));this.mediaLifecycle.cleanup(),this.setError(r);try{this.transport.sendCallResponse("terminated",n,r.message)}catch{}throw r}}async rejectCall(e,n){const i=this.currentCall;!i||i.callId!==e||(this.transport.sendCallResponse("rejected",i,n),this.currentCall=null,this.cancelPendingEndpointRelease("Contact Center call was rejected"),this.mediaLifecycle.cleanup(),this.setState("ended",{reason:n??"rejected"}),this.emit("callRejected",{callId:e,reason:n}))}async endCall(e){const n=this.currentCall;if(n)try{this.transport.sendCallResponse("terminated",n,e)}catch{}await this.finishCall(e??"ended")}async mute(e){this.mediaLifecycle.setAudioMuted(e),await this.adapter?.setMuted?.(e)}async setCameraEnabled(e){this.mediaLifecycle.setCameraEnabled(e),await this.adapter?.setCameraEnabled?.(e)}async startScreenShare(e){if(!this.currentCall||this.currentCall.callId!==e)throw new Error("No matching Contact Center call is active");const n=await this.mediaLifecycle.requestDisplayMedia();await this.adapter?.startScreenShare?.(n)}async stopScreenShare(){await this.adapter?.stopScreenShare?.()}attachLocalMedia(e){this.mediaLifecycle.attachLocalMedia(e)}attachRemoteMedia(e){this.mediaLifecycle.attachRemoteMedia(e)}dispose(){this.unsubscribeMessage(),this.unsubscribeDisconnected(),this.cancelPendingSbcRequest("Contact Center client disposed"),this.cancelPendingEndpointRelease("Contact Center client disposed");const e=this.adapter;this.adapter=null,this.currentCall=null,this.sbcDetails=null,e?.deinit?.(),this.mediaLifecycle.cleanup(),this.setState("disabled",{reason:"Contact Center client disposed"}),this.removeAllListeners()}handleMessage(e){e.type==="session_start"&&this.refreshCapabilityState();const n=Th(e);n&&this.handleNormalizedEvent(n)}handleNormalizedEvent(e){switch(e.type){case"sbcDetailsResponse":this.handleSbcDetailsResponse(e);break;case"incomingCall":this.handleIncomingCall(e.call);break;case"endpointReleased":this.handleEndpointRelease(e);break;case"callTerminated":this.finishCall(e.reason);break;case"screenShareRequested":this.emit("screenShareRequested",{callId:e.callId,requestId:e.requestId});break;case"recordingConsentRequested":this.emit("recordingConsentRequested",{callId:e.callId,requestId:e.requestId});break}}handleSbcDetailsResponse(e){if(this.pendingSbcRequest&&e.requestId&&this.pendingSbcRequest.requestId!==e.requestId)return;const n=this.pendingSbcRequest;if(n&&(clearTimeout(n.timeout),this.pendingSbcRequest=null),!e.ready||!e.responseData){const i=e.warnings[0]??"Contact Center SBC details are unavailable";this.setUnsupported(i,this.getContactCenterCapabilities()),n?.resolve();return}this.sbcDetails=ln(e.responseData),this.setState("ready",{sbcDetails:this.sbcDetails}),this.emit("ready",{sbcDetails:ln(this.sbcDetails)}),n?.resolve()}handleIncomingCall(e){const n=this.isSupported();if(!n.supported){this.setUnsupported(n.reason??"Contact Center is not supported",n.capabilities);return}this.currentCall=e,this.setState("incoming",{call:e}),this.emit("incomingCall",e)}handleEndpointRelease(e){const n=this.pendingEndpointRelease;!n||n.callId!==e.call.callId||(clearTimeout(n.timeout),this.pendingEndpointRelease=null,n.resolve({endpoint:e.endpoint,customer:e.customer,call:{...this.currentCall,...e.call,endpoint:e.endpoint,customer:e.customer}}))}waitForEndpointRelease(e){return this.cancelPendingEndpointRelease("A newer Contact Center call accept is pending"),new Promise((n,i)=>{const s=setTimeout(()=>{this.pendingEndpointRelease?.callId===e.callId&&(this.pendingEndpointRelease=null,i(new Error("Timed out waiting for Contact Center endpoint release")))},this.config?.timeouts?.endpointReleaseMs??Nh);this.pendingEndpointRelease={callId:e.callId,resolve:n,reject:i,timeout:s}})}refreshCapabilityState(){if(!this.isConfigEnabled()){this.setState("disabled",{reason:"Contact Center is not enabled in SDK config"});return}if(!this.transport.isConnected()){this.setState("disabled",{reason:"SDK session is not connected"});return}const e=this.getContactCenterCapabilities();if(!e?.enabled){this.setUnsupported(e?.disabledReason??"Contact Center is not enabled for this session",e);return}if(!e.sbcDetails){this.setUnsupported("Contact Center SBC details are not enabled for this session",e);return}if(!this.sbcDetails&&!this.pendingSbcRequest){this.requestSbcDetails().catch(n=>{this.debug&&console.warn("[ContactCenterClient] SBC details request failed",n)});return}this.setState("ready",{capabilities:e,sbcDetails:this.sbcDetails??void 0})}async finishCall(e){const n=this.currentCall?.callId;this.cancelPendingEndpointRelease("Contact Center call ended");try{await this.adapter?.terminate(),await this.adapter?.deinit?.()}finally{this.adapter=null,this.currentCall=null,this.mediaLifecycle.cleanup(),this.setState("ended",{reason:e}),this.emit("callEnded",{callId:n,reason:e})}}handleDisconnected(){this.cancelPendingSbcRequest("SDK session disconnected"),this.cancelPendingEndpointRelease("SDK session disconnected"),this.adapter?.deinit?.(),this.adapter=null,this.currentCall=null,this.sbcDetails=null,this.mediaLifecycle.cleanup(),this.setState("disabled",{reason:"SDK session is not connected"})}cancelPendingSbcRequest(e){if(!this.pendingSbcRequest)return;const n=this.pendingSbcRequest;this.pendingSbcRequest=null,clearTimeout(n.timeout),n.reject(new Error(e))}cancelPendingEndpointRelease(e){if(!this.pendingEndpointRelease)return;const n=this.pendingEndpointRelease;this.pendingEndpointRelease=null,clearTimeout(n.timeout),n.reject(new Error(e))}getContactCenterCapabilities(){return this.transport.getSessionCapabilities()?.contactCenter}isConfigEnabled(){return this.config?.enabled===!0}setUnsupported(e,n){this.setState("unsupported",{reason:e,capabilities:n}),this.emit("unsupported",{reason:e,capabilities:n})}setError(e){this.setState("error",{error:e,reason:e.message}),this.emit("error",{error:e})}setState(e,n={}){const i={status:e,capabilities:Io(n.capabilities??this.getContactCenterCapabilities()),...this.sbcDetails?{sbcDetails:ln(this.sbcDetails)}:{},...n};i.sbcDetails&&(i.sbcDetails=ln(i.sbcDetails)),this.state=i,this.emit("stateChange",this.getState())}}const _o="disconnect",Ro=["keydown","mousedown","mousemove","pointerdown","scroll","touchstart"],No=["pagehide","beforeunload"];function Ph(t,e){const n=t?.trim();if(!n)throw new Error(`SDK config ${e} is required.`);return n}function Et(t){const e=t?.trim();return e&&e.length>0?e:void 0}function zh(t){if(t===void 0||t===!1)return t;if(!Number.isFinite(t)||t<=0)throw new Error("SDK config staleSessionRefreshMs must be a positive number or false.");return t}function Oh(t){if(t===void 0)return;if(!Number.isFinite(t.timeoutMs)||t.timeoutMs<=0)throw new Error("SDK config idleDisconnect.timeoutMs must be a positive number.");const e=t.behavior??_o;if(e!=="disconnect"&&e!=="end_session")throw new Error("SDK config idleDisconnect.behavior must be disconnect or end_session.");return{timeoutMs:t.timeoutMs,behavior:e}}function $h(t){const e=Et(t.projectId),n=Ph(t.endpoint,"endpoint"),i=Et(t.apiKey),s=Et(t.bootstrapToken),r=t.bootstrapTokenProvider,o=Et(t.wsPath),a=Oh(t.idleDisconnect),c=zh(t.staleSessionRefreshMs),l=t.clientSessionIdentifier===!0,u=t.clientSessionIdentifier!==!1;if(r!==void 0&&typeof r!="function")throw new Error("SDK config bootstrapTokenProvider must be a function.");if([!!i,!!s,!!r].filter(Boolean).length!==1)throw new Error("SDK config must provide exactly one bootstrap credential: apiKey, bootstrapToken, or bootstrapTokenProvider.");if(s||r){if(l)throw new Error("SDK config clientSessionIdentifier requires apiKey bootstrap.");if(!e)throw new Error("SDK config projectId is required for bootstrap-token configs.");return{projectId:e??"",endpoint:n,...o?{wsPath:o}:{},debug:t.debug,webSocketConstructor:t.webSocketConstructor,voice:t.voice,contactCenter:t.contactCenter,sessionMetadata:t.sessionMetadata,languageDetection:t.languageDetection,...c!==void 0?{staleSessionRefreshMs:c}:{},...a?{idleDisconnect:a}:{},...s?{bootstrapToken:s}:{bootstrapTokenProvider:r}}}if(!i)throw new Error("SDK config apiKey is required.");return{...e?{projectId:e}:{},endpoint:n,...o?{wsPath:o}:{},debug:t.debug,webSocketConstructor:t.webSocketConstructor,voice:t.voice,contactCenter:t.contactCenter,sessionMetadata:t.sessionMetadata,languageDetection:t.languageDetection,...c!==void 0?{staleSessionRefreshMs:c}:{},...a?{idleDisconnect:a}:{},apiKey:i,channelId:Et(t.channelId),channelName:Et(t.channelName),deploymentSlug:Et(t.deploymentSlug),userContext:t.userContext,clientSessionIdentifier:u}}class Lt extends ke{config;tokenManager;sessionManager;defaultTransport;chatClient=null;voiceClient=null;contactCenterClient=null;idleTimer=null;idleTrackingActive=!1;pageSessionEndTrackingActive=!1;sessionEndRequested=!1;constructor(e){super(),this.config=$h(e),this.tokenManager=new pu(this.config),this.sessionManager=new lr(this.config,this.tokenManager),this.defaultTransport=new wo(this.sessionManager,this.config.debug),this.setupEventForwarding()}async connect(e){const n=performance.now();if(this.config.debug&&console.log("[AgentSDK:Timing] connect:start",{atMs:n}),await this.sessionManager.connect(e),this.config.debug){const i=performance.now();console.log("[AgentSDK:Timing] session:ready",{atMs:i,elapsedMs:Math.round(i-n)})}this.sessionEndRequested=!1,this.startIdleTracking(),this.startPageSessionEndTracking(),this.chatClient&&(this.chatClient.hydratePersistedHistory(),this.config.debug&&console.log("[AgentSDK] history hydration scheduled after session ready",{atMs:performance.now(),connectElapsedMs:Math.round(performance.now()-n)}))}async continueFromInvitation(e,n="web"){return this.sessionManager.continueFromInvitation(e,n)}async continueFromNotification(e){return this.sessionManager.continueFromNotification(e)}async submitContinuityInvitation(e,n){return this.sessionManager.submitContinuityInvitation(e,n)}disconnect(){this.stopIdleTracking(),this.stopPageSessionEndTracking(),this.voiceClient&&this.voiceClient.stop(),this.contactCenterClient&&(this.contactCenterClient.dispose(),this.contactCenterClient=null),this.sessionManager.disconnect()}endSession(){this.sessionEndRequested||(this.sessionEndRequested=!0,this.stopIdleTracking(),this.stopPageSessionEndTracking(),this.voiceClient&&this.voiceClient.stop(),this.tokenManager.requestNewSession(),this.sessionManager.endSession())}chat(){if(!this.chatClient){const e=this.sessionManager;this.chatClient=new on(this.defaultTransport,{getAuthToken:()=>e.getAuthToken(),getProjectId:()=>e.getProjectId(),getSessionId:()=>e.getSessionId(),getEndpoint:()=>e.getEndpoint()},this.config.debug,this.sessionManager,{staleSessionRefreshMs:this.config.staleSessionRefreshMs})}return this.sessionManager.isConnected()&&this.chatClient.hydratePersistedHistory(),this.chatClient}voice(){return this.voiceClient||(this.voiceClient=new Pn(this.sessionManager,this.config.debug,this.config.voice)),this.voiceClient}contactCenter(){return this.contactCenterClient||(this.contactCenterClient=new Mo(this.sessionManager,this.config.contactCenter,this.config.debug)),this.contactCenterClient}isConnected(){return this.sessionManager.isConnected()}getSessionId(){return this.sessionManager.getSessionId()}getSessionScope(){return this.sessionManager.getScope()}getInitialAssistantMessageState(){return this.sessionManager.getInitialAssistantMessageState()}async loadWidgetConfig(){return await this.tokenManager.getToken(),this.tokenManager.getWidgetConfig()}async discoverLiveSession(){return this.sessionManager.discoverLiveSession()}async joinLiveSession(e,n,i){return this.sessionManager.joinLiveSession(e,n,i)}async getOmnichannelConsent(e,n){return this.sessionManager.getOmnichannelConsent(e,n)}async grantOmnichannelConsent(e){return this.sessionManager.grantOmnichannelConsent(e)}async revokeOmnichannelConsent(e){return this.sessionManager.revokeOmnichannelConsent(e)}onLiveSessionEnded(e){return this.sessionManager.onLiveSessionEnded(e)}onParticipantChange(e){return this.sessionManager.onParticipantChange(e)}getActiveLiveSessionId(){return this.sessionManager.getActiveLiveSessionId()}getLiveTranscriptMode(){return this.sessionManager.getLiveTranscriptMode()}getSessionManager(){return this.sessionManager}setupEventForwarding(){this.sessionManager.on("connected",()=>{this.sessionEndRequested=!1,this.startIdleTracking(),this.startPageSessionEndTracking(),this.emit("connected",void 0)}),this.sessionManager.on("disconnected",()=>{this.stopIdleTracking(),this.stopPageSessionEndTracking(),this.emit("disconnected",void 0)}),this.sessionManager.on("error",({error:e})=>{this.emit("error",{error:e})}),this.sessionManager.on("clientMessageSent",()=>{this.resetIdleTimer()}),this.sessionManager.on("message",e=>{if(e.type==="session_start"){const n=this.sessionManager.getSessionCapabilities();this.emit("sessionStart",{sessionId:e.sessionId,projectId:typeof e.projectId=="string"?e.projectId:void 0,channelId:typeof e.channelId=="string"?e.channelId:void 0,...n?{capabilities:n}:{},initialAssistantMessage:this.sessionManager.getInitialAssistantMessageState()})}else e.type==="initial_assistant_message_status"?this.emit("initialAssistantMessageStatus",this.sessionManager.getInitialAssistantMessageState()):(e.type==="session_end"||e.type==="session_ended")&&this.emit("sessionEnd",void 0)})}startIdleTracking(){if(!this.config.idleDisconnect||this.idleTrackingActive)return;const e=this.getIdleEventTarget();if(e){this.idleTrackingActive=!0;for(const n of Ro)e.addEventListener(n,this.handleIdleActivity,{passive:!0,capture:!0});this.resetIdleTimer()}}stopIdleTracking(){if(this.idleTimer&&(clearTimeout(this.idleTimer),this.idleTimer=null),!this.idleTrackingActive)return;const e=this.getIdleEventTarget();if(e)for(const n of Ro)e.removeEventListener(n,this.handleIdleActivity,{capture:!0});this.idleTrackingActive=!1}handleIdleActivity=()=>{this.resetIdleTimer()};resetIdleTimer(){!this.config.idleDisconnect||!this.idleTrackingActive||(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.handleIdleTimeout()},this.config.idleDisconnect.timeoutMs))}handleIdleTimeout(){const e=this.config.idleDisconnect;if(!e)return;const n=e.behavior??_o;if(this.emit("idleTimeout",{timeoutMs:e.timeoutMs,behavior:n}),n==="end_session"){this.endSession();return}this.disconnect()}startPageSessionEndTracking(){if(this.pageSessionEndTrackingActive)return;const e=this.getPageLifecycleEventTarget();if(e){this.pageSessionEndTrackingActive=!0;for(const n of No)e.addEventListener(n,this.handlePageSessionEnd,{capture:!0})}}stopPageSessionEndTracking(){if(!this.pageSessionEndTrackingActive)return;const e=this.getPageLifecycleEventTarget();if(e)for(const n of No)e.removeEventListener(n,this.handlePageSessionEnd,{capture:!0});this.pageSessionEndTrackingActive=!1}handlePageSessionEnd=()=>{this.isConnected()&&this.endSession()};getIdleEventTarget(){return typeof globalThis.addEventListener=="function"?globalThis:null}getPageLifecycleEventTarget(){return typeof globalThis.addEventListener=="function"?globalThis:null}static init(e){const n=new Lt(e);return typeof window<"u"&&(window.__agentSDK=n),n}}function xt(t){return t.providerEventType==="call_agent_webrtc"&&t.action==="invite"?"callInvite":t.providerEventType==="webrtc_screenshare"?t.action==="invite"?"screenShare":"terminal":t.mediaKind==="cobrowse"?t.action==="invite"?"coBrowseInvite":"terminal":t.providerEventType==="video_call_recording_request"?t.action==="invite"?"recordingConsent":"terminal":t.providerEventType==="call_agent_webrtc_terminated"||t.providerEventType==="call_agent_webrtc_rejected"||t.providerEventType==="call_agent_webrtc_failed"||t.action==="accepted"||t.action==="rejected"||t.action==="cancelled"||t.action==="terminated"||t.action==="failed"?"terminal":"ignored"}const Lo={groupAriaLabel:"Agent transfer survey",likeLabel:"👍 Yes",dislikeLabel:"👎 No",submitLabel:"Submit",submittingLabel:"Submitting…",pendingMessage:"Submitting your feedback…",successMessage:"Thanks for your feedback.",errorMessage:"We could not submit your feedback. Please try again.",commentPlaceholder:"Additional comments (optional)",scoreAriaLabel:(t,e)=>`Rate ${t} out of ${e}`},Uh={active:"★",inactive:"☆"},Fh={nps:10,csat:5,likeDislike:1};function jh(t){const e=Fh[t.surveyType],n=t.max;return typeof n!="number"||!Number.isFinite(n)||n<1?e:Math.min(Math.floor(n),e)}function Dt(t){return typeof t=="string"&&t.trim().length>0?t:void 0}function Do(t,e={}){const n={...Lo,...e},i=jh(t),s=t.surveyType==="likeDislike"?[{score:1,label:n.likeLabel,ariaLabel:n.likeLabel},{score:0,label:n.dislikeLabel,ariaLabel:n.dislikeLabel}]:Array.from({length:t.surveyType==="nps"?i+1:i},(c,l)=>{const u=t.surveyType==="nps"?l:l+1;return{score:u,label:String(u),ariaLabel:n.scoreAriaLabel(u,i),...t.surveyType==="csat"?{glyph:Uh}:{}}}),r=t.commentVisibility,o=t.commentRatings,a=t.surveyType==="csat"?"cumulative":"single";return{ratingType:t.surveyType,fillMode:a,isChoiceActive:(c,l)=>l===null?!1:a==="cumulative"?c<=l:c===l,max:i,groupAriaLabel:n.groupAriaLabel,choices:s,submitLabel:Dt(t.submitLabel)??n.submitLabel,submittingLabel:n.submittingLabel,pendingMessage:Dt(t.pendingMessage)??n.pendingMessage,successMessage:Dt(t.successMessage)??n.successMessage,errorMessage:Dt(t.errorMessage)??n.errorMessage,...Dt(t.commentPrompt)?{commentPrompt:t.commentPrompt}:{},commentPlaceholder:Dt(t.commentPlaceholder)??n.commentPlaceholder,shouldShowComment:c=>r==="always"?!0:r==="never"||c===null?!1:r==="conditional"&&o&&o.length>0?o.includes(c):!0}}class Re extends Error{code;status;requestId;constructor(e){super(e.message),this.name="OutboundDialError",this.code=e.code,this.status=e.status,e.requestId!==void 0&&(this.requestId=e.requestId),Object.setPrototypeOf(this,Re.prototype)}}function Pt(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Ee(t){return typeof t=="string"&&t.length>0?t:void 0}function Bh(t){return t.endsWith("/")?t.slice(0,-1):t}function Hh(t){if(!Pt(t))throw new Re({code:"MALFORMED_RESPONSE",message:"Outbound dial response did not contain a data object.",status:200});const e=Ee(t.outboundCallId),n=Ee(t.phase),i=Ee(t.initiationState);if(!e||!n||!i)throw new Re({code:"MALFORMED_RESPONSE",message:"Outbound dial response was missing required fields.",status:200});return{outboundCallId:e,phase:n,initiationState:i}}function qh(t){if(!Pt(t))throw new Re({code:"MALFORMED_RESPONSE",message:"Outbound terminate response did not contain a data object.",status:200});const e=Ee(t.outboundCallId),n=Ee(t.phase);if(!e||!n)throw new Re({code:"MALFORMED_RESPONSE",message:"Outbound terminate response was missing required fields.",status:200});return{outboundCallId:e,phase:n,outcome:Ee(t.outcome)??null}}const Wh=["accepted","dialing","ringing","in_progress","terminal"];function Po(t){let e="",n="";for(const a of t.split(`
`))a===""||a.startsWith(":")||(a.startsWith("event:")?e=a.slice(6).trim():a.startsWith("data:")&&(n+=a.slice(5).trim()));if(e!=="snapshot"&&e!=="phase")return null;let i;try{i=JSON.parse(n)}catch{return null}if(!Pt(i))return null;const s=Ee(i.outboundCallId),r=Ee(i.phase);if(!s||!r||!Wh.includes(r)||typeof i.version!="number")return null;const o={type:e,outboundCallId:s,phase:r,outcome:Ee(i.outcome)??null,version:i.version};return Array.isArray(i.statusHistory)&&(o.statusHistory=i.statusHistory),o}class zo{baseUrl;projectSlug;env;apiKey;fetchImpl;constructor(e){const n=Ee(e.baseUrl),i=Ee(e.projectSlug),s=Ee(e.env),r=Ee(e.apiKey);if(!n||!i||!s||!r)throw new Error("OutboundDialClient requires baseUrl, projectSlug, env, and apiKey to be non-empty strings.");const o=e.fetchImpl??globalThis.fetch;if(typeof o!="function")throw new Error("OutboundDialClient requires a fetch implementation — provide fetchImpl or run where global fetch exists.");this.baseUrl=Bh(n),this.projectSlug=i,this.env=s,this.apiKey=r,this.fetchImpl=o.bind(globalThis)}endpoint(){return`${this.baseUrl}/api/v1/project/${encodeURIComponent(this.projectSlug)}/${encodeURIComponent(this.env)}/outbound-calls`}async dial(e){let n;try{n=await this.fetchImpl(this.endpoint(),{method:"POST",headers:{"content-type":"application/json","x-api-key":this.apiKey},body:JSON.stringify(e)})}catch(s){throw new Re({code:"NETWORK_ERROR",message:s instanceof Error?s.message:String(s),status:0})}const i=await this.readBody(n);if(!n.ok||!this.isSuccessEnvelope(i))throw this.toError(i,n.status);return Hh(i.data)}async terminate(e){const n=`${this.endpoint()}/${encodeURIComponent(e)}/terminate`;let i;try{i=await this.fetchImpl(n,{method:"POST",headers:{"x-api-key":this.apiKey}})}catch(r){throw new Re({code:"NETWORK_ERROR",message:r instanceof Error?r.message:String(r),status:0})}const s=await this.readBody(i);if(!i.ok||!this.isSuccessEnvelope(s))throw this.toError(s,i.status);return qh(s.data)}eventsEndpoint(e){return`${this.endpoint()}/${encodeURIComponent(e)}/events`}async*streamEvents(e,n={}){let i;try{i=await this.fetchImpl(this.eventsEndpoint(e),{method:"GET",headers:{"x-api-key":this.apiKey,accept:"text/event-stream"},...n.signal?{signal:n.signal}:{}})}catch(a){throw new Re({code:"NETWORK_ERROR",message:a instanceof Error?a.message:String(a),status:0})}if(!i.ok)throw this.toError(await this.readBody(i),i.status);if(!i.body)throw new Re({code:"NETWORK_ERROR",message:"Outbound status stream returned no readable body.",status:i.status});const s=i.body.getReader(),r=new TextDecoder;let o="";try{for(;;){const{value:a,done:c}=await s.read();if(c)break;o+=r.decode(a,{stream:!0});let l;for(;(l=o.indexOf(`

`))!==-1;){const u=o.slice(0,l);o=o.slice(l+2);const h=Po(u);if(h&&(yield h,h.phase==="terminal"))return}}}finally{await s.cancel().catch(()=>{})}}async readBody(e){const n=await e.text().catch(i=>{throw new Re({code:"NETWORK_ERROR",message:i instanceof Error?i.message:"Failed to read response body.",status:e.status})});if(n.length!==0)try{return JSON.parse(n)}catch{return}}isSuccessEnvelope(e){return Pt(e)&&e.success===!0}toError(e,n){const i=Pt(e)&&Pt(e.error)?e.error:void 0,s=Ee(i?.code)??"OUTBOUND_DIAL_FAILED",r=Ee(i?.message)??`Outbound dial request failed with status ${n}.`,o=Ee(i?.requestId);return new Re({code:s,message:r,status:n,...o!==void 0?{requestId:o}:{}})}}function Vh(t,e){return new zo(t).dial(e)}function Oo(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var zi,$o;function Uo(){if($o)return zi;$o=1;function t(y,v){(v==null||v>y.length)&&(v=y.length);for(var N=0,O=Array(v);N<v;N++)O[N]=y[N];return O}function e(y){if(Array.isArray(y))return y}function n(y,v){var N=y==null?null:typeof Symbol<"u"&&y[Symbol.iterator]||y["@@iterator"];if(N!=null){var O,W,oe,Ce,yn=[],De=!0,vn=!1;try{if(oe=(N=N.call(y)).next,v!==0)for(;!(De=(O=oe.call(N)).done)&&(yn.push(O.value),yn.length!==v);De=!0);}catch(Is){vn=!0,W=Is}finally{try{if(!De&&N.return!=null&&(Ce=N.return(),Object(Ce)!==Ce))return}finally{if(vn)throw W}}return yn}}function i(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function s(y,v){return e(y)||n(y,v)||r(y,v)||i()}function r(y,v){if(y){if(typeof y=="string")return t(y,v);var N={}.toString.call(y).slice(8,-1);return N==="Object"&&y.constructor&&(N=y.constructor.name),N==="Map"||N==="Set"?Array.from(y):N==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(N)?t(y,v):void 0}}const o=Object.entries,a=Object.setPrototypeOf,c=Object.isFrozen,l=Object.getPrototypeOf,u=Object.getOwnPropertyDescriptor;let h=Object.freeze,g=Object.seal,S=Object.create,k=typeof Reflect<"u"&&Reflect,D=k.apply,_=k.construct;h||(h=function(v){return v}),g||(g=function(v){return v}),D||(D=function(v,N){for(var O=arguments.length,W=new Array(O>2?O-2:0),oe=2;oe<O;oe++)W[oe-2]=arguments[oe];return v.apply(N,W)}),_||(_=function(v){for(var N=arguments.length,O=new Array(N>1?N-1:0),W=1;W<N;W++)O[W-1]=arguments[W];return new v(...O)});const P=p(Array.prototype.forEach),U=p(Array.prototype.lastIndexOf),K=p(Array.prototype.pop),ie=p(Array.prototype.push),Q=p(Array.prototype.splice),q=Array.isArray,b=p(String.prototype.toLowerCase),T=p(String.prototype.toString),C=p(String.prototype.match),A=p(String.prototype.replace),z=p(String.prototype.indexOf),ee=p(String.prototype.trim),Z=p(Number.prototype.toString),Te=p(Boolean.prototype.toString),Ae=typeof BigInt>"u"?null:p(BigInt.prototype.toString),qt=typeof Symbol>"u"?null:p(Symbol.prototype.toString),H=p(Object.prototype.hasOwnProperty),Ue=p(Object.prototype.toString),me=p(RegExp.prototype.test),Le=x(TypeError);function p(y){return function(v){v instanceof RegExp&&(v.lastIndex=0);for(var N=arguments.length,O=new Array(N>1?N-1:0),W=1;W<N;W++)O[W-1]=arguments[W];return D(y,v,O)}}function x(y){return function(){for(var v=arguments.length,N=new Array(v),O=0;O<v;O++)N[O]=arguments[O];return _(y,N)}}function M(y,v){let N=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;if(a&&a(y,null),!q(v))return y;let O=v.length;for(;O--;){let W=v[O];if(typeof W=="string"){const oe=N(W);oe!==W&&(c(v)||(v[O]=oe),W=oe)}y[W]=!0}return y}function te(y){for(let v=0;v<y.length;v++)H(y,v)||(y[v]=null);return y}function $(y){const v=S(null);for(const O of o(y)){var N=s(O,2);const W=N[0],oe=N[1];H(y,W)&&(q(oe)?v[W]=te(oe):oe&&typeof oe=="object"&&oe.constructor===Object?v[W]=$(oe):v[W]=oe)}return v}function ce(y){switch(typeof y){case"string":return y;case"number":return Z(y);case"boolean":return Te(y);case"bigint":return Ae?Ae(y):"0";case"symbol":return qt?qt(y):"Symbol()";case"undefined":return Ue(y);case"function":case"object":{if(y===null)return Ue(y);const v=y,N=J(v,"toString");if(typeof N=="function"){const O=N(v);return typeof O=="string"?O:Ue(O)}return Ue(y)}default:return Ue(y)}}function J(y,v){for(;y!==null;){const O=u(y,v);if(O){if(O.get)return p(O.get);if(typeof O.value=="function")return p(O.value)}y=l(y)}function N(){return null}return N}function le(y){try{return me(y,""),!0}catch{return!1}}const re=h(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Ie=h(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),ks=h(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),_f=h(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Ts=h(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Rf=h(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Oc=h(["#text"]),$c=h(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),As=h(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Uc=h(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),ni=h(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Nf=g(/{{[\w\W]*|^[\w\W]*}}/g),Lf=g(/<%[\w\W]*|^[\w\W]*%>/g),Df=g(/\${[\w\W]*/g),Pf=g(/^data-[\-\w.\u00B7-\uFFFF]+$/),zf=g(/^aria-[\-\w]+$/),Fc=g(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Of=g(/^(?:\w+script|data):/i),$f=g(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Uf=g(/^html$/i),Ff=g(/^[a-z][.\w]*(-[.\w]+)+$/i),jc=g(/<[/\w!]/g),jf=g(/<[/\w]/g),Bf=g(/<\/no(script|embed|frames)/i),Hf=g(/\/>/i),Ke={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},qf=function(){return typeof window>"u"?null:window},Wf=function(v,N){if(typeof v!="object"||typeof v.createPolicy!="function")return null;let O=null;const W="data-tt-policy-suffix";N&&N.hasAttribute(W)&&(O=N.getAttribute(W));const oe="dompurify"+(O?"#"+O:"");try{return v.createPolicy(oe,{createHTML(Ce){return Ce},createScriptURL(Ce){return Ce}})}catch{return console.warn("TrustedTypes policy "+oe+" could not be created."),null}},Bc=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},pt=function(v,N,O,W){return H(v,N)&&q(v[N])?M(W.base?$(W.base):{},v[N],W.transform):O};function Hc(){let y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:qf();const v=E=>Hc(E);if(v.version="3.4.11",v.removed=[],!y||!y.document||y.document.nodeType!==Ke.document||!y.Element)return v.isSupported=!1,v;let N=y.document;const O=N,W=O.currentScript;y.DocumentFragment;const oe=y.HTMLTemplateElement,Ce=y.Node,yn=y.Element,De=y.NodeFilter,vn=y.NamedNodeMap;vn===void 0&&(y.NamedNodeMap||y.MozNamedAttrMap),y.HTMLFormElement;const Is=y.DOMParser,ii=y.trustedTypes,Tt=yn.prototype,Gf=J(Tt,"cloneNode"),qc=J(Tt,"remove"),Kf=J(Tt,"nextSibling"),Sn=J(Tt,"childNodes"),wn=J(Tt,"parentNode"),Wc=J(Tt,"shadowRoot"),Ms=J(Tt,"attributes"),Pe=Ce&&Ce.prototype?J(Ce.prototype,"nodeType"):null,mt=Ce&&Ce.prototype?J(Ce.prototype,"nodeName"):null;if(typeof oe=="function"){const E=N.createElement("template");E.content&&E.content.ownerDocument&&(N=E.content.ownerDocument)}let _e,At="",_s,Vc=!1,En=0;const Gc=function(){if(En>0)throw Le('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},Wt=function(d){Gc(),En++;try{return _e.createHTML(d)}finally{En--}},Yf=function(d){Gc(),En++;try{return _e.createScriptURL(d)}finally{En--}},Xf=function(){return Vc||(_s=Wf(ii,W),Vc=!0),_s},si=N,Rs=si.implementation,Kc=si.createNodeIterator,Jf=si.createDocumentFragment,Qf=si.getElementsByTagName,Zf=O.importNode;let fe=Bc();v.isSupported=typeof o=="function"&&typeof wn=="function"&&Rs&&Rs.createHTMLDocument!==void 0;const eg=Nf,tg=Lf,ng=Df,ig=Pf,sg=zf,rg=Of,Yc=$f,og=Ff;let Xc=Fc,de=null;const Jc=M({},[...re,...Ie,...ks,...Ts,...Oc]);let ue=null;const Qc=M({},[...$c,...As,...Uc,...ni]);let he=Object.seal(S(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),xn=null,Zc=null;const ft=Object.seal(S(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let el=!0,Ns=!0,tl=!1,nl=!0,gt=!1,Cn=!0,It=!1,Ls=!1,Ds=null,Ps=null,zs=!1,Vt=!1,ri=!1,oi=!1,il=!0,sl=!1;const rl="user-content-";let Os=!0,$s=!1,Gt={},Ye=null;const Us=M({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let ol=null;const al=M({},["audio","video","img","source","image","track"]);let Fs=null;const cl=M({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),ai="http://www.w3.org/1998/Math/MathML",ci="http://www.w3.org/2000/svg",Xe="http://www.w3.org/1999/xhtml";let Kt=Xe,js=!1,Bs=null;const ag=M({},[ai,ci,Xe],T),ll=h(["mi","mo","mn","ms","mtext"]);let Hs=M({},ll);const dl=h(["annotation-xml"]);let qs=M({},dl);const cg=M({},["title","style","font","a","script"]);let kn=null;const lg=["application/xhtml+xml","text/html"],dg="text/html";let pe=null,Yt=null;const ug=N.createElement("form"),ul=function(d){return d instanceof RegExp||d instanceof Function},Ws=function(){let d=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(Yt&&Yt===d)return;(!d||typeof d!="object")&&(d={}),d=$(d),kn=lg.indexOf(d.PARSER_MEDIA_TYPE)===-1?dg:d.PARSER_MEDIA_TYPE,pe=kn==="application/xhtml+xml"?T:b,de=pt(d,"ALLOWED_TAGS",Jc,{transform:pe}),ue=pt(d,"ALLOWED_ATTR",Qc,{transform:pe}),Bs=pt(d,"ALLOWED_NAMESPACES",ag,{transform:T}),Fs=pt(d,"ADD_URI_SAFE_ATTR",cl,{transform:pe,base:cl}),ol=pt(d,"ADD_DATA_URI_TAGS",al,{transform:pe,base:al}),Ye=pt(d,"FORBID_CONTENTS",Us,{transform:pe}),xn=pt(d,"FORBID_TAGS",$({}),{transform:pe}),Zc=pt(d,"FORBID_ATTR",$({}),{transform:pe}),Gt=H(d,"USE_PROFILES")?d.USE_PROFILES&&typeof d.USE_PROFILES=="object"?$(d.USE_PROFILES):d.USE_PROFILES:!1,el=d.ALLOW_ARIA_ATTR!==!1,Ns=d.ALLOW_DATA_ATTR!==!1,tl=d.ALLOW_UNKNOWN_PROTOCOLS||!1,nl=d.ALLOW_SELF_CLOSE_IN_ATTR!==!1,gt=d.SAFE_FOR_TEMPLATES||!1,Cn=d.SAFE_FOR_XML!==!1,It=d.WHOLE_DOCUMENT||!1,Vt=d.RETURN_DOM||!1,ri=d.RETURN_DOM_FRAGMENT||!1,oi=d.RETURN_TRUSTED_TYPE||!1,zs=d.FORCE_BODY||!1,il=d.SANITIZE_DOM!==!1,sl=d.SANITIZE_NAMED_PROPS||!1,Os=d.KEEP_CONTENT!==!1,$s=d.IN_PLACE||!1,Xc=le(d.ALLOWED_URI_REGEXP)?d.ALLOWED_URI_REGEXP:Fc,Kt=typeof d.NAMESPACE=="string"?d.NAMESPACE:Xe,Hs=H(d,"MATHML_TEXT_INTEGRATION_POINTS")&&d.MATHML_TEXT_INTEGRATION_POINTS&&typeof d.MATHML_TEXT_INTEGRATION_POINTS=="object"?$(d.MATHML_TEXT_INTEGRATION_POINTS):M({},ll),qs=H(d,"HTML_INTEGRATION_POINTS")&&d.HTML_INTEGRATION_POINTS&&typeof d.HTML_INTEGRATION_POINTS=="object"?$(d.HTML_INTEGRATION_POINTS):M({},dl);const m=H(d,"CUSTOM_ELEMENT_HANDLING")&&d.CUSTOM_ELEMENT_HANDLING&&typeof d.CUSTOM_ELEMENT_HANDLING=="object"?$(d.CUSTOM_ELEMENT_HANDLING):S(null);if(he=S(null),H(m,"tagNameCheck")&&ul(m.tagNameCheck)&&(he.tagNameCheck=m.tagNameCheck),H(m,"attributeNameCheck")&&ul(m.attributeNameCheck)&&(he.attributeNameCheck=m.attributeNameCheck),H(m,"allowCustomizedBuiltInElements")&&typeof m.allowCustomizedBuiltInElements=="boolean"&&(he.allowCustomizedBuiltInElements=m.allowCustomizedBuiltInElements),g(he),gt&&(Ns=!1),ri&&(Vt=!0),Gt&&(de=M({},Oc),ue=S(null),Gt.html===!0&&(M(de,re),M(ue,$c)),Gt.svg===!0&&(M(de,Ie),M(ue,As),M(ue,ni)),Gt.svgFilters===!0&&(M(de,ks),M(ue,As),M(ue,ni)),Gt.mathMl===!0&&(M(de,Ts),M(ue,Uc),M(ue,ni))),ft.tagCheck=null,ft.attributeCheck=null,H(d,"ADD_TAGS")&&(typeof d.ADD_TAGS=="function"?ft.tagCheck=d.ADD_TAGS:q(d.ADD_TAGS)&&(de===Jc&&(de=$(de)),M(de,d.ADD_TAGS,pe))),H(d,"ADD_ATTR")&&(typeof d.ADD_ATTR=="function"?ft.attributeCheck=d.ADD_ATTR:q(d.ADD_ATTR)&&(ue===Qc&&(ue=$(ue)),M(ue,d.ADD_ATTR,pe))),H(d,"ADD_URI_SAFE_ATTR")&&q(d.ADD_URI_SAFE_ATTR)&&M(Fs,d.ADD_URI_SAFE_ATTR,pe),H(d,"FORBID_CONTENTS")&&q(d.FORBID_CONTENTS)&&(Ye===Us&&(Ye=$(Ye)),M(Ye,d.FORBID_CONTENTS,pe)),H(d,"ADD_FORBID_CONTENTS")&&q(d.ADD_FORBID_CONTENTS)&&(Ye===Us&&(Ye=$(Ye)),M(Ye,d.ADD_FORBID_CONTENTS,pe)),Os&&(de["#text"]=!0),It&&M(de,["html","head","body"]),de.table&&(M(de,["tbody"]),delete xn.tbody),d.TRUSTED_TYPES_POLICY){if(typeof d.TRUSTED_TYPES_POLICY.createHTML!="function")throw Le('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof d.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Le('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const w=_e;_e=d.TRUSTED_TYPES_POLICY;try{At=Wt("")}catch(R){throw _e=w,R}}else d.TRUSTED_TYPES_POLICY===null?(_e=void 0,At=""):(_e===void 0&&(_e=Xf()),_e&&typeof At=="string"&&(At=Wt("")));h&&h(d),Yt=d},hl=M({},[...Ie,...ks,..._f]),pl=M({},[...Ts,...Rf]),hg=function(d,m,w){return m.namespaceURI===Xe?d==="svg":m.namespaceURI===ai?d==="svg"&&(w==="annotation-xml"||Hs[w]):!!hl[d]},pg=function(d,m,w){return m.namespaceURI===Xe?d==="math":m.namespaceURI===ci?d==="math"&&qs[w]:!!pl[d]},mg=function(d,m,w){return m.namespaceURI===ci&&!qs[w]||m.namespaceURI===ai&&!Hs[w]?!1:!pl[d]&&(cg[d]||!hl[d])},fg=function(d){let m=wn(d);(!m||!m.tagName)&&(m={namespaceURI:Kt,tagName:"template"});const w=b(d.tagName),R=b(m.tagName);return Bs[d.namespaceURI]?d.namespaceURI===ci?hg(w,m,R):d.namespaceURI===ai?pg(w,m,R):d.namespaceURI===Xe?mg(w,m,R):!!(kn==="application/xhtml+xml"&&Bs[d.namespaceURI]):!1},bt=function(d){ie(v.removed,{element:d});try{wn(d).removeChild(d)}catch{if(qc(d),!wn(d))throw Le("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},ml=function(d){const m=Sn(d);if(m){const R=[];P(m,j=>{ie(R,j)}),P(R,j=>{try{qc(j)}catch{}})}const w=Ms(d);if(w)for(let R=w.length-1;R>=0;--R){const j=w[R],Y=j&&j.name;if(typeof Y=="string")try{d.removeAttribute(Y)}catch{}}},Mt=function(d,m){try{ie(v.removed,{attribute:m.getAttributeNode(d),from:m})}catch{ie(v.removed,{attribute:null,from:m})}if(m.removeAttribute(d),d==="is")if(Vt||ri)try{bt(m)}catch{}else try{m.setAttribute(d,"")}catch{}},gg=function(d){const m=Ms(d);if(m)for(let w=m.length-1;w>=0;--w){const R=m[w],j=R&&R.name;if(!(typeof j!="string"||ue[pe(j)]))try{d.removeAttribute(j)}catch{}}},bg=function(d){const m=[d];for(;m.length>0;){const w=m.pop();(Pe?Pe(w):w.nodeType)===Ke.element&&gg(w);const j=Sn(w);if(j)for(let Y=j.length-1;Y>=0;--Y)m.push(j[Y])}},fl=function(d){let m=null,w=null;if(zs)d="<remove></remove>"+d;else{const Y=C(d,/^[\r\n\t ]+/);w=Y&&Y[0]}kn==="application/xhtml+xml"&&Kt===Xe&&(d='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+d+"</body></html>");const R=_e?Wt(d):d;if(Kt===Xe)try{m=new Is().parseFromString(R,kn)}catch{}if(!m||!m.documentElement){m=Rs.createDocument(Kt,"template",null);try{m.documentElement.innerHTML=js?At:R}catch{}}const j=m.body||m.documentElement;return d&&w&&j.insertBefore(N.createTextNode(w),j.childNodes[0]||null),Kt===Xe?Qf.call(m,It?"html":"body")[0]:It?m.documentElement:j},gl=function(d){return Kc.call(d.ownerDocument||d,d,De.SHOW_ELEMENT|De.SHOW_COMMENT|De.SHOW_TEXT|De.SHOW_PROCESSING_INSTRUCTION|De.SHOW_CDATA_SECTION,null)},li=function(d){return d=A(d,eg," "),d=A(d,tg," "),d=A(d,ng," "),d},Vs=function(d){var m;d.normalize();const w=Kc.call(d.ownerDocument||d,d,De.SHOW_TEXT|De.SHOW_COMMENT|De.SHOW_CDATA_SECTION|De.SHOW_PROCESSING_INSTRUCTION,null);let R=w.nextNode();for(;R;)R.data=li(R.data),R=w.nextNode();const j=(m=d.querySelectorAll)===null||m===void 0?void 0:m.call(d,"template");j&&P(j,Y=>{Xt(Y.content)&&Vs(Y.content)})},di=function(d){const m=mt?mt(d):null;return typeof m!="string"||pe(m)!=="form"?!1:typeof d.nodeName!="string"||typeof d.textContent!="string"||typeof d.removeChild!="function"||d.attributes!==Ms(d)||typeof d.removeAttribute!="function"||typeof d.setAttribute!="function"||typeof d.namespaceURI!="string"||typeof d.insertBefore!="function"||typeof d.hasChildNodes!="function"||d.nodeType!==Pe(d)||d.childNodes!==Sn(d)},Xt=function(d){if(!Pe||typeof d!="object"||d===null)return!1;try{return Pe(d)===Ke.documentFragment}catch{return!1}},Tn=function(d){if(!Pe||typeof d!="object"||d===null)return!1;try{return typeof Pe(d)=="number"}catch{return!1}};function Qe(E,d,m){E.length!==0&&P(E,w=>{w.call(v,d,m,Yt)})}const yg=function(d,m){return!!(Cn&&d.hasChildNodes()&&!Tn(d.firstElementChild)&&me(jc,d.textContent)&&me(jc,d.innerHTML)||Cn&&d.namespaceURI===Xe&&m==="style"&&Tn(d.firstElementChild)||d.nodeType===Ke.processingInstruction||Cn&&d.nodeType===Ke.comment&&me(jf,d.data))},vg=function(d,m){if(!xn[m]&&vl(m)&&(he.tagNameCheck instanceof RegExp&&me(he.tagNameCheck,m)||he.tagNameCheck instanceof Function&&he.tagNameCheck(m)))return!1;if(Os&&!Ye[m]){const w=wn(d),R=Sn(d);if(R&&w){const j=R.length;for(let Y=j-1;Y>=0;--Y){const ve=$s?R[Y]:Gf(R[Y],!0);w.insertBefore(ve,Kf(d))}}}return bt(d),!0},bl=function(d){if(Qe(fe.beforeSanitizeElements,d,null),di(d))return bt(d),!0;const m=pe(mt?mt(d):d.nodeName);if(Qe(fe.uponSanitizeElement,d,{tagName:m,allowedTags:de}),yg(d,m))return bt(d),!0;if(xn[m]||!(ft.tagCheck instanceof Function&&ft.tagCheck(m))&&!de[m])return vg(d,m);if((Pe?Pe(d):d.nodeType)===Ke.element&&!fg(d)||(m==="noscript"||m==="noembed"||m==="noframes")&&me(Bf,d.innerHTML))return bt(d),!0;if(gt&&d.nodeType===Ke.text){const R=li(d.textContent);d.textContent!==R&&(ie(v.removed,{element:d.cloneNode()}),d.textContent=R)}return Qe(fe.afterSanitizeElements,d,null),!1},yl=function(d,m,w){if(Zc[m]||il&&(m==="id"||m==="name")&&(w in N||w in ug))return!1;const R=ue[m]||ft.attributeCheck instanceof Function&&ft.attributeCheck(m,d);if(!(Ns&&me(ig,m))){if(!(el&&me(sg,m))){if(R){if(!Fs[m]){if(!me(Xc,A(w,Yc,""))){if(!((m==="src"||m==="xlink:href"||m==="href")&&d!=="script"&&z(w,"data:")===0&&ol[d])){if(!(tl&&!me(rg,A(w,Yc,"")))){if(w)return!1}}}}}else if(!(vl(d)&&(he.tagNameCheck instanceof RegExp&&me(he.tagNameCheck,d)||he.tagNameCheck instanceof Function&&he.tagNameCheck(d))&&(he.attributeNameCheck instanceof RegExp&&me(he.attributeNameCheck,m)||he.attributeNameCheck instanceof Function&&he.attributeNameCheck(m,d))||m==="is"&&he.allowCustomizedBuiltInElements&&(he.tagNameCheck instanceof RegExp&&me(he.tagNameCheck,w)||he.tagNameCheck instanceof Function&&he.tagNameCheck(w))))return!1}}return!0},Sg=M({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),vl=function(d){return!Sg[b(d)]&&me(og,d)},wg=function(d,m,w,R){if(_e&&typeof ii=="object"&&typeof ii.getAttributeType=="function"&&!w)switch(ii.getAttributeType(d,m)){case"TrustedHTML":return Wt(R);case"TrustedScriptURL":return Yf(R)}return R},Eg=function(d,m,w,R){try{w?d.setAttributeNS(w,m,R):d.setAttribute(m,R),di(d)?bt(d):K(v.removed)}catch{Mt(m,d)}},Sl=function(d){Qe(fe.beforeSanitizeAttributes,d,null);const m=d.attributes;if(!m||di(d))return;const w={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:ue,forceKeepAttr:void 0};let R=m.length;const j=pe(d.nodeName);for(;R--;){const Y=m[R],ve=Y.name,ge=Y.namespaceURI,Fe=Y.value,We=pe(ve),Ks=Fe;let Me=ve==="value"?Ks:ee(Ks);if(w.attrName=We,w.attrValue=Me,w.keepAttr=!0,w.forceKeepAttr=void 0,Qe(fe.uponSanitizeAttribute,d,w),Me=w.attrValue,sl&&(We==="id"||We==="name")&&z(Me,rl)!==0&&(Mt(ve,d),Me=rl+Me),Cn&&me(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,Me)){Mt(ve,d);continue}if(We==="attributename"&&C(Me,"href")){Mt(ve,d);continue}if(!w.forceKeepAttr){if(!w.keepAttr){Mt(ve,d);continue}if(!nl&&me(Hf,Me)){Mt(ve,d);continue}if(gt&&(Me=li(Me)),!yl(j,We,Me)){Mt(ve,d);continue}Me=wg(j,We,ge,Me),Me!==Ks&&Eg(d,ve,ge,Me)}}Qe(fe.afterSanitizeAttributes,d,null)},ui=function(d){let m=null;const w=gl(d);for(Qe(fe.beforeSanitizeShadowDOM,d,null);m=w.nextNode();)if(Qe(fe.uponSanitizeShadowNode,m,null),bl(m),Sl(m),Xt(m.content)&&ui(m.content),(Pe?Pe(m):m.nodeType)===Ke.element){const j=Wc(m);Xt(j)&&(Gs(j),ui(j))}Qe(fe.afterSanitizeShadowDOM,d,null)},Gs=function(d){const m=[{node:d,shadow:null}];for(;m.length>0;){const w=m.pop();if(w.shadow){ui(w.shadow);continue}const R=w.node,Y=(Pe?Pe(R):R.nodeType)===Ke.element,ve=Sn(R);if(ve)for(let ge=ve.length-1;ge>=0;--ge)m.push({node:ve[ge],shadow:null});if(Y){const ge=mt?mt(R):null;if(typeof ge=="string"&&pe(ge)==="template"){const Fe=R.content;Xt(Fe)&&m.push({node:Fe,shadow:null})}}if(Y){const ge=Wc(R);Xt(ge)&&m.push({node:null,shadow:ge},{node:ge,shadow:null})}}};return v.sanitize=function(E){let d=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},m=null,w=null,R=null,j=null;if(js=!E,js&&(E="<!-->"),typeof E!="string"&&!Tn(E)&&(E=ce(E),typeof E!="string"))throw Le("dirty is not a string, aborting");if(!v.isSupported)return E;Ls?(de=Ds,ue=Ps):Ws(d),(fe.uponSanitizeElement.length>0||fe.uponSanitizeAttribute.length>0)&&(de=$(de)),fe.uponSanitizeAttribute.length>0&&(ue=$(ue)),v.removed=[];const Y=$s&&typeof E!="string"&&Tn(E);if(Y){const Fe=mt?mt(E):E.nodeName;if(typeof Fe=="string"){const We=pe(Fe);if(!de[We]||xn[We])throw Le("root node is forbidden and cannot be sanitized in-place")}if(di(E))throw Le("root node is clobbered and cannot be sanitized in-place");try{Gs(E)}catch(We){throw ml(E),We}}else if(Tn(E))m=fl("<!---->"),w=m.ownerDocument.importNode(E,!0),w.nodeType===Ke.element&&w.nodeName==="BODY"||w.nodeName==="HTML"?m=w:m.appendChild(w),Gs(w);else{if(!Vt&&!gt&&!It&&E.indexOf("<")===-1)return _e&&oi?Wt(E):E;if(m=fl(E),!m)return Vt?null:oi?At:""}m&&zs&&bt(m.firstChild);const ve=gl(Y?E:m);try{for(;R=ve.nextNode();)bl(R),Sl(R),Xt(R.content)&&ui(R.content)}catch(Fe){throw Y&&ml(E),Fe}if(Y)return P(v.removed,Fe=>{Fe.element&&bg(Fe.element)}),gt&&Vs(E),E;if(Vt){if(gt&&Vs(m),ri)for(j=Jf.call(m.ownerDocument);m.firstChild;)j.appendChild(m.firstChild);else j=m;return(ue.shadowroot||ue.shadowrootmode)&&(j=Zf.call(O,j,!0)),j}let ge=It?m.outerHTML:m.innerHTML;return It&&de["!doctype"]&&m.ownerDocument&&m.ownerDocument.doctype&&m.ownerDocument.doctype.name&&me(Uf,m.ownerDocument.doctype.name)&&(ge="<!DOCTYPE "+m.ownerDocument.doctype.name+`>
`+ge),gt&&(ge=li(ge)),_e&&oi?Wt(ge):ge},v.setConfig=function(){let E=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Ws(E),Ls=!0,Ds=de,Ps=ue},v.clearConfig=function(){Yt=null,Ls=!1,Ds=null,Ps=null,_e=_s,At=""},v.isValidAttribute=function(E,d,m){Yt||Ws({});const w=pe(E),R=pe(d);return yl(w,R,m)},v.addHook=function(E,d){typeof d=="function"&&H(fe,E)&&ie(fe[E],d)},v.removeHook=function(E,d){if(H(fe,E)){if(d!==void 0){const m=U(fe[E],d);return m===-1?void 0:Q(fe[E],m,1)[0]}return K(fe[E])}},v.removeHooks=function(E){H(fe,E)&&(fe[E]=[])},v.removeAllHooks=function(){fe=Bc()},v}var Vf=Hc();return zi=Vf,zi}var Oi,Fo;function Gh(){return Fo||(Fo=1,Oi=self.DOMPurify||(self.DOMPurify=Uo().default||Uo())),Oi}var Kh=Gh();const $i=Oo(Kh),jo=50;function Yh(t){return t instanceof Error?t:new Error(String(t))}function Xh(t){return[`[rich-content] extract() failed for renderer "${t.rendererType}" on message "${t.sourceMessage.id}"`,`message: ${t.error.message}`,`stack: ${t.error.stack??"(no stack available)"}`].join(`
`)}class Bo extends ke{renderers=[];register(e){if(this.renderers.length>=jo)throw new Error(`TemplateRegistry: cannot register renderer "${e.type}" — maximum of ${jo} renderers reached`);this.renderers.push(e)}match(e){const n=[];for(const i of this.renderers)try{const s=i.extract(e);s!==void 0&&n.push({renderer:i,data:s})}catch(s){const r={rendererType:i.type,sourceMessage:e,error:Yh(s)};console.warn(Xh(r)),this.emit("matchError",r)}return n}get size(){return this.renderers.length}}const ye=new Bo,Jh=["image/png","image/jpeg","image/jpg","image/gif","image/webp","image/avif","image/bmp","image/x-icon","image/vnd.microsoft.icon"];function Qh(t){const e=/^data:([^;,]+);base64,([a-z0-9+/]+={0,2})$/i.exec(t);if(!e)return!1;const n=e[1].toLowerCase();return Jh.includes(n)}function se(t,e){const n=t.trim();if(!n)return!1;try{const i=new URL(n,"https://agentplatform.local"),s=new Set(["http:","https:","mailto:","tel:"]);return e?.allowDataImages&&i.protocol==="data:"?Qh(n):s.has(i.protocol)}catch{return!1}}function On(t){return t&&se(t)?t:void 0}function $n(t){window.open(t,"_blank","noopener")}const Un=100,Ho={"chart.loading":"Loading chart...","chart.error":"Failed to load chart","chart.label":"Chart","chart.bar":"Bar chart","chart.line":"Line chart","chart.pie":"Pie chart","table.showMore":"Show more","table.showLess":"Show less","table.label":"Data table","file.download":"Download","progress.label":"Progress","video.label":"Video","audio.label":"Audio","image.label":"Image","carousel.label":"Carousel","carousel.previous":"Previous","carousel.next":"Next","actions.label":"Actions","feedback.submit":"Submit","feedback.submitting":"Submitting...","feedback.thanks":"Thanks for your feedback.","feedback.error":"Could not save feedback. Try again.","feedback.expired":"This survey has expired.","feedback.unavailable":"This survey could not be loaded.","feedback.commentPrompt":"What could we improve?","feedback.label":"Feedback","feedback.starLabel":"{count} star","feedback.starsLabel":"{count} stars","feedback.thumbsUp":"Thumbs up","feedback.thumbsDown":"Thumbs down","feedback.commentPlaceholder":"Tell us what went wrong (optional)","feedback.send":"Send","feedback.skip":"Skip","list.label":"List","form.submit":"Submit","form.label":"Form","kpi.trend":"Trend","quickReplies.label":"Quick replies","channelFallback.label":"Channel-optimized content","channelFallback.description":"This response includes rich content optimized for another channel and is shown here in a safe fallback view.","channelFallback.variant.adaptive_card":"Adaptive Card payload","channelFallback.variant.slack":"Slack Block Kit payload","channelFallback.variant.ag_ui":"AG-UI payload","channelFallback.variant.whatsapp":"WhatsApp payload","liveSync.available":"A live session is available.","liveSync.availableWithParticipants":"A live session is available with {count} {participantLabel}.","liveSync.participant":"participant","liveSync.participants":"participants","liveSync.join":"Join Session","liveSync.joining":"Joining...","liveSync.dismiss":"Dismiss","liveSync.allow":"Allow live transcript sync","liveSync.allowing":"Allowing...","liveSync.retry":"Retry","liveSync.retryDiscovery":"Retry live session discovery","liveSync.discoveryFailed":"Live session discovery failed","liveSync.consentUpdateFailed":"Unable to update consent"};let dn={};function I(t){return t in dn?dn[t]:t in Ho?Ho[t]:t}function Zh(t){const e={...dn,...t},n=Object.keys(e);if(n.length>Un){console.warn(`TemplateStrings: ${n.length} overrides exceed limit of ${Un}. Truncating to first ${Un} entries.`);const i={};for(let s=0;s<Un;s++)i[n[s]]=e[n[s]];dn=i}else dn=e}const Ui=[{type:"markdown",webRenderMode:"native",studioPreviewMode:"native"},{type:"adaptive_card",webRenderMode:"fallback",studioPreviewMode:"fallback"},{type:"html",webRenderMode:"native",studioPreviewMode:"limited"},{type:"slack",webRenderMode:"fallback",studioPreviewMode:"fallback"},{type:"ag_ui",webRenderMode:"fallback",studioPreviewMode:"fallback"},{type:"whatsapp",webRenderMode:"fallback",studioPreviewMode:"fallback"},{type:"carousel",webRenderMode:"native",studioPreviewMode:"native"},{type:"quick_replies",webRenderMode:"native",studioPreviewMode:"native"},{type:"list",webRenderMode:"native",studioPreviewMode:"native"},{type:"image",webRenderMode:"native",studioPreviewMode:"native"},{type:"video",webRenderMode:"native",studioPreviewMode:"native"},{type:"audio",webRenderMode:"native",studioPreviewMode:"native"},{type:"file",webRenderMode:"native",studioPreviewMode:"native"},{type:"kpi",webRenderMode:"native",studioPreviewMode:"native"},{type:"table",webRenderMode:"native",studioPreviewMode:"native"},{type:"chart",webRenderMode:"native",studioPreviewMode:"native"},{type:"form",webRenderMode:"native",studioPreviewMode:"native"},{type:"progress",webRenderMode:"native",studioPreviewMode:"native"},{type:"feedback",webRenderMode:"native",studioPreviewMode:"native"}],qo=Ui.filter(t=>t.webRenderMode==="fallback").map(t=>t.type);function Fi(t,e){return e==null?!1:typeof e=="string"?e.trim().length>0:Array.isArray(e)?e.length>0:t==="carousel"?typeof e=="object"&&e!==null&&"cards"in e&&Array.isArray(e.cards)&&e.cards.length>0:!0}function Wo(t){if(!t)return!1;for(const e of Ui)if(Fi(e.type,t[e.type]))return!0;return!1}function Vo(t){return t?Fi("markdown",t.markdown)||Fi("html",t.html):!1}function Go(t){return typeof t.content=="string"&&t.content.trim().length>0&&!Vo(t.richContent)}const ep=["text","title","subtitle","label","prompt","description","alt","altText","speak"],Fn=3,Ko=160;function tp(t){return t.startsWith("{")||t.startsWith("[")}function Yo(t){return t.length<=Ko?t:`${t.slice(0,Ko-1)}…`}function ji(t,e,n=!1){if(!(e.length>=Fn||t===null||t===void 0)){if(typeof t=="string"){const i=t.trim();n&&i&&e.push(i);return}if(Array.isArray(t)){for(const i of t)if(ji(i,e,n),e.length>=Fn)return;return}if(typeof t=="object")for(const[i,s]of Object.entries(t)){const r=ep.includes(i);if(r&&typeof s=="string"&&s.trim()){if(e.push(s.trim()),e.length>=Fn)return;continue}if(ji(s,e,r),e.length>=Fn)return}}}function Xo(t){const e=t.trim();if(e){if(!tp(e))return Yo(e);try{const n=JSON.parse(e),i=[];if(ji(n,i),i.length>0)return Yo(i.join(" • "))}catch{return}}}var Bi={exports:{}},B={};var Jo;function np(){if(Jo)return B;Jo=1;var t=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),r=Symbol.for("react.provider"),o=Symbol.for("react.context"),a=Symbol.for("react.forward_ref"),c=Symbol.for("react.suspense"),l=Symbol.for("react.memo"),u=Symbol.for("react.lazy"),h=Symbol.iterator;function g(p){return p===null||typeof p!="object"?null:(p=h&&p[h]||p["@@iterator"],typeof p=="function"?p:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,D={};function _(p,x,M){this.props=p,this.context=x,this.refs=D,this.updater=M||S}_.prototype.isReactComponent={},_.prototype.setState=function(p,x){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,x,"setState")},_.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function P(){}P.prototype=_.prototype;function U(p,x,M){this.props=p,this.context=x,this.refs=D,this.updater=M||S}var K=U.prototype=new P;K.constructor=U,k(K,_.prototype),K.isPureReactComponent=!0;var ie=Array.isArray,Q=Object.prototype.hasOwnProperty,q={current:null},b={key:!0,ref:!0,__self:!0,__source:!0};function T(p,x,M){var te,$={},ce=null,J=null;if(x!=null)for(te in x.ref!==void 0&&(J=x.ref),x.key!==void 0&&(ce=""+x.key),x)Q.call(x,te)&&!b.hasOwnProperty(te)&&($[te]=x[te]);var le=arguments.length-2;if(le===1)$.children=M;else if(1<le){for(var re=Array(le),Ie=0;Ie<le;Ie++)re[Ie]=arguments[Ie+2];$.children=re}if(p&&p.defaultProps)for(te in le=p.defaultProps,le)$[te]===void 0&&($[te]=le[te]);return{$$typeof:t,type:p,key:ce,ref:J,props:$,_owner:q.current}}function C(p,x){return{$$typeof:t,type:p.type,key:x,ref:p.ref,props:p.props,_owner:p._owner}}function A(p){return typeof p=="object"&&p!==null&&p.$$typeof===t}function z(p){var x={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(M){return x[M]})}var ee=/\/+/g;function Z(p,x){return typeof p=="object"&&p!==null&&p.key!=null?z(""+p.key):x.toString(36)}function Te(p,x,M,te,$){var ce=typeof p;(ce==="undefined"||ce==="boolean")&&(p=null);var J=!1;if(p===null)J=!0;else switch(ce){case"string":case"number":J=!0;break;case"object":switch(p.$$typeof){case t:case e:J=!0}}if(J)return J=p,$=$(J),p=te===""?"."+Z(J,0):te,ie($)?(M="",p!=null&&(M=p.replace(ee,"$&/")+"/"),Te($,x,M,"",function(Ie){return Ie})):$!=null&&(A($)&&($=C($,M+(!$.key||J&&J.key===$.key?"":(""+$.key).replace(ee,"$&/")+"/")+p)),x.push($)),1;if(J=0,te=te===""?".":te+":",ie(p))for(var le=0;le<p.length;le++){ce=p[le];var re=te+Z(ce,le);J+=Te(ce,x,M,re,$)}else if(re=g(p),typeof re=="function")for(p=re.call(p),le=0;!(ce=p.next()).done;)ce=ce.value,re=te+Z(ce,le++),J+=Te(ce,x,M,re,$);else if(ce==="object")throw x=String(p),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.");return J}function Ae(p,x,M){if(p==null)return p;var te=[],$=0;return Te(p,te,"","",function(ce){return x.call(M,ce,$++)}),te}function qt(p){if(p._status===-1){var x=p._result;x=x(),x.then(function(M){(p._status===0||p._status===-1)&&(p._status=1,p._result=M)},function(M){(p._status===0||p._status===-1)&&(p._status=2,p._result=M)}),p._status===-1&&(p._status=0,p._result=x)}if(p._status===1)return p._result.default;throw p._result}var H={current:null},Ue={transition:null},me={ReactCurrentDispatcher:H,ReactCurrentBatchConfig:Ue,ReactCurrentOwner:q};function Le(){throw Error("act(...) is not supported in production builds of React.")}return B.Children={map:Ae,forEach:function(p,x,M){Ae(p,function(){x.apply(this,arguments)},M)},count:function(p){var x=0;return Ae(p,function(){x++}),x},toArray:function(p){return Ae(p,function(x){return x})||[]},only:function(p){if(!A(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},B.Component=_,B.Fragment=n,B.Profiler=s,B.PureComponent=U,B.StrictMode=i,B.Suspense=c,B.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=me,B.act=Le,B.cloneElement=function(p,x,M){if(p==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+p+".");var te=k({},p.props),$=p.key,ce=p.ref,J=p._owner;if(x!=null){if(x.ref!==void 0&&(ce=x.ref,J=q.current),x.key!==void 0&&($=""+x.key),p.type&&p.type.defaultProps)var le=p.type.defaultProps;for(re in x)Q.call(x,re)&&!b.hasOwnProperty(re)&&(te[re]=x[re]===void 0&&le!==void 0?le[re]:x[re])}var re=arguments.length-2;if(re===1)te.children=M;else if(1<re){le=Array(re);for(var Ie=0;Ie<re;Ie++)le[Ie]=arguments[Ie+2];te.children=le}return{$$typeof:t,type:p.type,key:$,ref:ce,props:te,_owner:J}},B.createContext=function(p){return p={$$typeof:o,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},p.Provider={$$typeof:r,_context:p},p.Consumer=p},B.createElement=T,B.createFactory=function(p){var x=T.bind(null,p);return x.type=p,x},B.createRef=function(){return{current:null}},B.forwardRef=function(p){return{$$typeof:a,render:p}},B.isValidElement=A,B.lazy=function(p){return{$$typeof:u,_payload:{_status:-1,_result:p},_init:qt}},B.memo=function(p,x){return{$$typeof:l,type:p,compare:x===void 0?null:x}},B.startTransition=function(p){var x=Ue.transition;Ue.transition={};try{p()}finally{Ue.transition=x}},B.unstable_act=Le,B.useCallback=function(p,x){return H.current.useCallback(p,x)},B.useContext=function(p){return H.current.useContext(p)},B.useDebugValue=function(){},B.useDeferredValue=function(p){return H.current.useDeferredValue(p)},B.useEffect=function(p,x){return H.current.useEffect(p,x)},B.useId=function(){return H.current.useId()},B.useImperativeHandle=function(p,x,M){return H.current.useImperativeHandle(p,x,M)},B.useInsertionEffect=function(p,x){return H.current.useInsertionEffect(p,x)},B.useLayoutEffect=function(p,x){return H.current.useLayoutEffect(p,x)},B.useMemo=function(p,x){return H.current.useMemo(p,x)},B.useReducer=function(p,x,M){return H.current.useReducer(p,x,M)},B.useRef=function(p){return H.current.useRef(p)},B.useState=function(p){return H.current.useState(p)},B.useSyncExternalStore=function(p,x,M){return H.current.useSyncExternalStore(p,x,M)},B.useTransition=function(){return H.current.useTransition()},B.version="18.3.1",B}var Qo;function Zo(){return Qo||(Qo=1,Bi.exports=np()),Bi.exports}var ip=Zo();const f=Oo(ip);function ea(t){return typeof t=="string"&&t.trim().length>0}const sp={type:"markdown",extract(t){if(ea(t.richContent?.markdown))return{html:Ne(pn(t.richContent.markdown))};if(ea(t.richContent?.html))return{html:Ne(t.richContent.html)}},render(t,e){return f.createElement("div",{className:"rich-text",dangerouslySetInnerHTML:{__html:t.html}})},renderDOM(t,e){const n=document.createElement("div");return n.className="rich-text",n.innerHTML=t.html,n}};ye.register(sp);const ta={display:"grid",gap:"8px",marginTop:"8px"},na={border:"1px solid var(--border, #d0d7de)",borderRadius:"10px",padding:"10px 12px",background:"var(--surface-secondary, rgba(15, 23, 42, 0.03))"},ia={fontSize:"0.85rem",fontWeight:600,marginBottom:"4px"},sa={fontSize:"0.8rem",lineHeight:1.45,color:"var(--text-secondary, #475569)"};function ra(t){return I(`channelFallback.variant.${t}`)}function oa(t){return t.preview??I("channelFallback.description")}function rp(t){return f.createElement("div",{key:t.type,className:"rich-channel-fallback-item",style:na},f.createElement("div",{className:"rich-channel-fallback-title",style:ia},ra(t.type)),f.createElement("div",{className:"rich-channel-fallback-body",style:sa},oa(t)))}function op(t){const e=document.createElement("div");e.className="rich-channel-fallback-item",Object.assign(e.style,na);const n=document.createElement("div");n.className="rich-channel-fallback-title",Object.assign(n.style,ia),n.textContent=ra(t.type),e.appendChild(n);const i=document.createElement("div");return i.className="rich-channel-fallback-body",Object.assign(i.style,sa),i.textContent=oa(t),e.appendChild(i),e}const ap={type:"channel_fallback",extract(t){const e=[];for(const n of qo){const i=t.richContent?.[n];typeof i!="string"||i.trim().length===0||e.push({type:n,preview:Xo(i)})}return e.length>0?{items:e}:void 0},render(t,e){return f.createElement("div",{className:"rich-channel-fallback",role:"note","aria-label":I("channelFallback.label"),style:ta},...t.items.map(rp))},renderDOM(t,e){const n=document.createElement("div");n.className="rich-channel-fallback",n.setAttribute("role","note"),n.setAttribute("aria-label",I("channelFallback.label")),Object.assign(n.style,ta);for(const i of t.items)n.appendChild(op(i));return n}};ye.register(ap);const cp=".rich-actions, .rich-carousel-card, .rich-quick-replies",aa="button.rich-btn, button.rich-quick-reply, input[data-action-id], select[data-action-id]";function ca(t){return t.closest(cp)??t.parentElement??t}function st(t,e){const n=ca(t);return n.dataset.actionSubmitted==="true"?!1:(n.dataset.actionSubmitted="true",n.querySelectorAll(aa).forEach(s=>{s.disabled=!0,s instanceof HTMLButtonElement&&s.setAttribute("aria-pressed",s===t?"true":"false")}),t.classList.add(e),!0)}function rt(t,e){const n=ca(t);delete n.dataset.actionSubmitted,n.querySelectorAll(aa).forEach(s=>{s.disabled=!1,s instanceof HTMLButtonElement&&s.removeAttribute("aria-pressed")}),t.classList.remove(e)}const ot={loading:"eager",decoding:"async",referrerPolicy:"no-referrer"};function at(t){const e=t?.trim();return e&&se(e,{allowDataImages:!0})?e:void 0}function un(t){t.loading=ot.loading,t.decoding=ot.decoding,t.referrerPolicy=ot.referrerPolicy}function lp(t){const{data:e,ctx:n}=t,i=f.useRef(null),s=a=>{i.current?.scrollBy({left:a,behavior:"smooth"})},r=e.cards.map((a,c)=>{const l=at(a.image_url);return f.createElement("div",{key:`card-${c}`,className:"rich-carousel-card",role:"group","aria-label":a.title,...a.default_action_url&&se(a.default_action_url)?{style:{cursor:"pointer"},onClick:u=>{u.target.closest(".rich-btn")||window.open(a.default_action_url,"_blank","noopener")}}:{}},l?f.createElement("img",{className:"rich-carousel-image",src:l,alt:a.title,...ot}):null,f.createElement("div",{className:"rich-carousel-body"},f.createElement("div",{className:"rich-carousel-title"},a.title),a.subtitle?f.createElement("div",{className:"rich-carousel-subtitle"},a.subtitle):null,a.buttons&&a.buttons.length>0?f.createElement("div",{className:"rich-button-group"},...a.buttons.map(u=>{const h=On(u.url);return f.createElement("button",{key:u.id,className:"rich-btn",onClick:g=>{if(h){$n(h);return}if(st(g.currentTarget,"rich-btn-clicked"))try{n.onAction(u.id,u.value??u.id,{...n.actionRenderId?{renderId:n.actionRenderId}:{},displayText:u.label?.trim()||u.value||u.id})}catch(S){throw rt(g.currentTarget,"rich-btn-clicked"),S}}},u.label)})):null))}),o=[f.createElement("div",{key:"track",className:"rich-carousel-track",ref:i},...r)];return e.cards.length>1&&o.push(f.createElement("button",{key:"nav-left",className:"rich-carousel-nav rich-carousel-nav-left","aria-label":I("carousel.previous"),onClick:()=>s(-220)},"‹"),f.createElement("button",{key:"nav-right",className:"rich-carousel-nav rich-carousel-nav-right","aria-label":I("carousel.next"),onClick:()=>s(220)},"›")),f.createElement("div",{className:"rich-carousel",role:"region","aria-label":I("carousel.label")},...o)}function dp(t,e){const n=document.createElement("div");n.className="rich-carousel",n.setAttribute("role","region"),n.setAttribute("aria-label",I("carousel.label"));const i=document.createElement("div");i.className="rich-carousel-track";for(const s of t.cards){const r=document.createElement("div");r.className="rich-carousel-card",r.setAttribute("role","group"),r.setAttribute("aria-label",s.title);const o=at(s.image_url);if(o){const l=document.createElement("img");l.className="rich-carousel-image",l.src=o,l.alt=s.title,un(l),r.appendChild(l)}const a=document.createElement("div");a.className="rich-carousel-body";const c=document.createElement("div");if(c.className="rich-carousel-title",c.textContent=s.title,a.appendChild(c),s.subtitle){const l=document.createElement("div");l.className="rich-carousel-subtitle",l.textContent=s.subtitle,a.appendChild(l)}if(s.buttons&&s.buttons.length>0){const l=document.createElement("div");l.className="rich-button-group";for(const u of s.buttons)l.appendChild(up(u,e));a.appendChild(l)}r.appendChild(a),s.default_action_url&&se(s.default_action_url)&&(r.style.cursor="pointer",r.addEventListener("click",l=>{l.target.closest(".rich-btn")||window.open(s.default_action_url,"_blank","noopener")})),i.appendChild(r)}if(n.appendChild(i),t.cards.length>1){const s=document.createElement("button");s.className="rich-carousel-nav rich-carousel-nav-left",s.innerHTML="&#8249;",s.setAttribute("aria-label",I("carousel.previous")),s.addEventListener("click",()=>{i.scrollBy({left:-220,behavior:"smooth"})});const r=document.createElement("button");r.className="rich-carousel-nav rich-carousel-nav-right",r.innerHTML="&#8250;",r.setAttribute("aria-label",I("carousel.next")),r.addEventListener("click",()=>{i.scrollBy({left:220,behavior:"smooth"})}),n.appendChild(s),n.appendChild(r)}return n}function up(t,e){const n=document.createElement("button");n.className="rich-btn",n.textContent=t.label;const i=On(t.url);return n.addEventListener("click",()=>{if(i){$n(i);return}if(st(n,"rich-btn-clicked"))try{e.onAction(t.id,t.value??t.id,{...e.actionRenderId?{renderId:e.actionRenderId}:{},displayText:t.label?.trim()||t.value||t.id})}catch(s){throw rt(n,"rich-btn-clicked"),s}}),n}const hp={type:"carousel",extract(t){const e=t.richContent?.carousel;if(e&&e.cards.length>0)return e},render(t,e){return f.createElement(lp,{data:t,ctx:e})},renderDOM(t,e){return dp(t,e)}};ye.register(hp);const pp={type:"image",extract(t){return t.richContent?.image},render(t,e){if(!se(t.url,{allowDataImages:!0}))return f.createElement("div",{className:"rich-image rich-image-blocked"});const n=[f.createElement("img",{key:"img",className:"rich-image-content",src:t.url,alt:t.alt??"",...ot})];return t.caption&&n.push(f.createElement("figcaption",{key:"caption",className:"rich-image-caption"},t.caption)),f.createElement("figure",{className:"rich-image",role:"img","aria-label":t.alt??t.caption??I("image.label")},...n)},renderDOM(t,e){if(!se(t.url,{allowDataImages:!0})){const s=document.createElement("div");return s.className="rich-image rich-image-blocked",s}const n=document.createElement("figure");n.className="rich-image",n.setAttribute("role","img"),n.setAttribute("aria-label",t.alt??t.caption??I("image.label"));const i=document.createElement("img");if(i.className="rich-image-content",i.src=t.url,i.alt=t.alt??"",un(i),n.appendChild(i),t.caption){const s=document.createElement("figcaption");s.className="rich-image-caption",s.textContent=t.caption,n.appendChild(s)}return n}};ye.register(pp);const mp={type:"video",extract(t){return t.richContent?.video},render(t,e){if(!se(t.url))return f.createElement("div",{className:"rich-video rich-video-blocked"});const n=[f.createElement("video",{key:"video",className:"rich-video-player",src:t.url,controls:!0,"aria-label":t.alt??t.caption??I("video.label")})];return t.caption&&n.push(f.createElement("div",{key:"caption",className:"rich-video-caption"},t.caption)),f.createElement("div",{className:"rich-video"},...n)},renderDOM(t,e){if(!se(t.url)){const s=document.createElement("div");return s.className="rich-video rich-video-blocked",s}const n=document.createElement("div");n.className="rich-video";const i=document.createElement("video");if(i.className="rich-video-player",i.src=t.url,i.controls=!0,i.setAttribute("aria-label",t.alt??t.caption??I("video.label")),n.appendChild(i),t.caption){const s=document.createElement("div");s.className="rich-video-caption",s.textContent=t.caption,n.appendChild(s)}return n}};ye.register(mp);const fp={type:"audio",extract(t){return t.richContent?.audio},render(t,e){if(!se(t.url))return f.createElement("div",{className:"rich-audio rich-audio-blocked"});const n=[f.createElement("audio",{key:"audio",className:"rich-audio-player",src:t.url,controls:!0,"aria-label":t.alt??t.caption??I("audio.label")})];return t.caption&&n.push(f.createElement("div",{key:"caption",className:"rich-audio-caption"},t.caption)),f.createElement("div",{className:"rich-audio"},...n)},renderDOM(t,e){if(!se(t.url)){const s=document.createElement("div");return s.className="rich-audio rich-audio-blocked",s}const n=document.createElement("div");n.className="rich-audio";const i=document.createElement("audio");if(i.className="rich-audio-player",i.src=t.url,i.controls=!0,i.setAttribute("aria-label",t.alt??t.caption??I("audio.label")),n.appendChild(i),t.caption){const s=document.createElement("div");s.className="rich-audio-caption",s.textContent=t.caption,n.appendChild(s)}return n}};ye.register(fp);function Hi(t){return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}const gp={type:"file",extract(t){return t.richContent?.file},render(t,e){if(!se(t.url))return f.createElement("div",{className:"rich-file rich-file-blocked"});const n=[t.filename];return t.size_bytes!==void 0&&t.size_bytes!==null&&n.push(Hi(t.size_bytes)),f.createElement("div",{className:"rich-file",role:"group","aria-label":t.filename},f.createElement("div",{key:"info",className:"rich-file-info"},f.createElement("span",{key:"name",className:"rich-file-name"},t.filename),t.size_bytes!==void 0&&t.size_bytes!==null?f.createElement("span",{key:"size",className:"rich-file-size"},Hi(t.size_bytes)):null),f.createElement("a",{key:"link",className:"rich-file-download",href:t.url,download:t.filename,onClick:i=>{i.preventDefault(),sn(t.url,{filename:t.filename})},"aria-label":`${I("file.download")} ${t.filename}`},I("file.download")))},renderDOM(t,e){if(!se(t.url)){const o=document.createElement("div");return o.className="rich-file rich-file-blocked",o}const n=document.createElement("div");n.className="rich-file",n.setAttribute("role","group"),n.setAttribute("aria-label",t.filename);const i=document.createElement("div");i.className="rich-file-info";const s=document.createElement("span");if(s.className="rich-file-name",s.textContent=t.filename,i.appendChild(s),t.size_bytes!==void 0&&t.size_bytes!==null){const o=document.createElement("span");o.className="rich-file-size",o.textContent=Hi(t.size_bytes),i.appendChild(o)}n.appendChild(i);const r=document.createElement("a");return r.className="rich-file-download",r.href=t.url,r.download=t.filename,r.textContent=I("file.download"),r.setAttribute("aria-label",`${I("file.download")} ${t.filename}`),r.addEventListener("click",o=>{o.preventDefault(),sn(t.url,{filename:t.filename})}),n.appendChild(r),n}};ye.register(gp);function bp(t,e){const n=[],i=at(t.image_url);i&&n.push(f.createElement("img",{key:"img",className:"rich-list-image",src:i,alt:t.title,...ot}));const s=[f.createElement("div",{key:"title",className:"rich-list-item-title"},t.title)];t.subtitle&&s.push(f.createElement("div",{key:"subtitle",className:"rich-list-item-subtitle"},t.subtitle)),n.push(f.createElement("div",{key:"text",className:"rich-list-item-text"},...s));const r={key:`item-${e}`,className:"rich-list-item",role:"listitem"};return t.default_action_url&&se(t.default_action_url)&&(r.style={cursor:"pointer"},r.onClick=()=>{window.open(t.default_action_url,"_blank","noopener")}),f.createElement("div",r,...n)}const yp={type:"list",extract(t){const e=t.richContent?.list;if(e&&e.items.length>0)return e},render(t,e){const n=[];return t.title&&n.push(f.createElement("div",{key:"title",className:"rich-list-title"},t.title)),n.push(f.createElement("div",{key:"items",className:"rich-list-items",role:"list"},...t.items.map((i,s)=>bp(i,s)))),f.createElement("div",{className:"rich-list",role:"region","aria-label":t.title??I("list.label")},...n)},renderDOM(t,e){const n=document.createElement("div");if(n.className="rich-list",n.setAttribute("role","region"),n.setAttribute("aria-label",t.title??I("list.label")),t.title){const s=document.createElement("div");s.className="rich-list-title",s.textContent=t.title,n.appendChild(s)}const i=document.createElement("div");i.className="rich-list-items",i.setAttribute("role","list");for(const s of t.items){const r=document.createElement("div");r.className="rich-list-item",r.setAttribute("role","listitem");const o=at(s.image_url);if(o){const l=document.createElement("img");l.className="rich-list-image",l.src=o,l.alt=s.title,un(l),r.appendChild(l)}const a=document.createElement("div");a.className="rich-list-item-text";const c=document.createElement("div");if(c.className="rich-list-item-title",c.textContent=s.title,a.appendChild(c),s.subtitle){const l=document.createElement("div");l.className="rich-list-item-subtitle",l.textContent=s.subtitle,a.appendChild(l)}r.appendChild(a),s.default_action_url&&se(s.default_action_url)&&(r.style.cursor="pointer",r.addEventListener("click",()=>{window.open(s.default_action_url,"_blank","noopener")})),i.appendChild(r)}return n.appendChild(i),n}};ye.register(yp);function la(t){switch(t){case"up":return"↑";case"down":return"↓";case"flat":return"→";default:return""}}function da(t){switch(t){case"up":return"rich-kpi-trend-up";case"down":return"rich-kpi-trend-down";case"flat":return"rich-kpi-trend-flat";default:return""}}const vp={type:"kpi",extract(t){return t.richContent?.kpi},render(t,e){const n=[],i=at(t.icon_url);i&&n.push(f.createElement("img",{key:"icon",className:"rich-kpi-icon",src:i,alt:"","aria-hidden":"true",...ot})),n.push(f.createElement("div",{key:"label",className:"rich-kpi-label"},t.label));const s=t.unit?`${t.value} ${t.unit}`:String(t.value);return n.push(f.createElement("div",{key:"value",className:"rich-kpi-value"},s)),t.trend&&n.push(f.createElement("div",{key:"trend",className:`rich-kpi-trend ${da(t.trend)}`,"aria-label":`${I("kpi.trend")}: ${t.trend}`},la(t.trend))),f.createElement("div",{className:"rich-kpi",role:"group","aria-label":`${t.label}: ${s}`},...n)},renderDOM(t,e){const n=document.createElement("div");n.className="rich-kpi",n.setAttribute("role","group");const i=t.unit?`${t.value} ${t.unit}`:String(t.value);n.setAttribute("aria-label",`${t.label}: ${i}`);const s=at(t.icon_url);if(s){const a=document.createElement("img");a.className="rich-kpi-icon",a.src=s,a.alt="",a.setAttribute("aria-hidden","true"),un(a),n.appendChild(a)}const r=document.createElement("div");r.className="rich-kpi-label",r.textContent=t.label,n.appendChild(r);const o=document.createElement("div");if(o.className="rich-kpi-value",o.textContent=i,n.appendChild(o),t.trend){const a=document.createElement("div");a.className=`rich-kpi-trend ${da(t.trend)}`,a.textContent=la(t.trend),a.setAttribute("aria-label",`${I("kpi.trend")}: ${t.trend}`),n.appendChild(a)}return n}};ye.register(vp);const ua=10;function Sp(t){const{data:e}=t,n=e.max_visible_rows??ua,[i,s]=f.useState(!1),r=e.rows.length>n,o=i?e.rows:e.rows.slice(0,n),a=e.columns.map(u=>f.createElement("th",{key:u.key,scope:"col",className:"rich-table-th",style:u.align?{textAlign:u.align}:void 0},u.header)),c=o.map((u,h)=>f.createElement("tr",{key:`row-${h}`,className:"rich-table-row"},...e.columns.map(g=>f.createElement("td",{key:g.key,className:"rich-table-td",style:g.align?{textAlign:g.align}:void 0},String(u[g.key]??""))))),l=[f.createElement("table",{key:"table",className:"rich-table-element",role:"table"},f.createElement("thead",{key:"thead"},f.createElement("tr",{key:"header-row"},...a)),f.createElement("tbody",{key:"tbody"},...c))];return r&&l.push(f.createElement("button",{key:"toggle",className:"rich-table-toggle","aria-expanded":i,onClick:()=>s(!i)},I(i?"table.showLess":"table.showMore"))),f.createElement("div",{className:"rich-table",role:"region","aria-label":I("table.label")},...l)}const wp={type:"table",extract(t){const e=t.richContent?.table;if(e&&e.columns.length>0&&e.rows.length>0)return e},render(t,e){return f.createElement(Sp,{data:t})},renderDOM(t,e){const n=t.max_visible_rows??ua,i=t.rows.length>n;let s=!1;const r=document.createElement("div");r.className="rich-table",r.setAttribute("role","region"),r.setAttribute("aria-label",I("table.label"));const o=document.createElement("table");o.className="rich-table-element",o.setAttribute("role","table");const a=document.createElement("thead"),c=document.createElement("tr");for(const h of t.columns){const g=document.createElement("th");g.className="rich-table-th",g.scope="col",g.textContent=h.header,h.align&&(g.style.textAlign=h.align),c.appendChild(g)}a.appendChild(c),o.appendChild(a);const l=document.createElement("tbody"),u=()=>{l.innerHTML="";const h=s?t.rows:t.rows.slice(0,n);for(const g of h){const S=document.createElement("tr");S.className="rich-table-row";for(const k of t.columns){const D=document.createElement("td");D.className="rich-table-td",D.textContent=String(g[k.key]??""),k.align&&(D.style.textAlign=k.align),S.appendChild(D)}l.appendChild(S)}};if(u(),o.appendChild(l),r.appendChild(o),i){const h=document.createElement("button");h.className="rich-table-toggle",h.textContent=I("table.showMore"),h.setAttribute("aria-expanded","false"),h.addEventListener("click",()=>{s=!s,h.textContent=I(s?"table.showLess":"table.showMore"),h.setAttribute("aria-expanded",String(s)),u()}),r.appendChild(h)}return r}};ye.register(wp);const zt=["#4F46E5","#059669","#D97706","#DC2626","#7C3AED","#DB2777","#2563EB","#0891B2"],ct="http://www.w3.org/2000/svg";function ha(t,e){return t.color??zt[e%zt.length]}function pa(t,e=8){return t.length>e?t.slice(0,e-1)+"…":t}function qi(t,e){const n=document.createElementNS(ct,"svg");return n.setAttribute("viewBox",t),n.setAttribute("class","rich-chart-svg"),n.setAttribute("role","img"),n.setAttribute("aria-label",e),n}function Wi(t,e){const n=document.createElementNS(ct,"title");n.textContent=e,t.appendChild(n)}function ma(t){const e=qi("0 0 300 200",I("chart.bar")),n=Math.max(...t.map(r=>r.value),1),i=Math.max(20,Math.floor(260/t.length)-10),s=160;return t.forEach((r,o)=>{const a=r.value/n*s,c=20+o*(i+10),l=s-a,u=document.createElementNS(ct,"rect");u.setAttribute("x",String(c)),u.setAttribute("y",String(l)),u.setAttribute("width",String(i)),u.setAttribute("height",String(a)),u.setAttribute("fill",ha(r,o)),u.setAttribute("rx","2"),Wi(u,`${r.label}: ${r.value}`),e.appendChild(u);const h=document.createElementNS(ct,"text");h.setAttribute("x",String(c+i/2)),h.setAttribute("y","180"),h.setAttribute("text-anchor","middle"),h.setAttribute("font-size","10"),h.setAttribute("fill","currentColor"),h.textContent=pa(r.label),e.appendChild(h)}),e}function Ep(t){const e=qi("0 0 300 200",I("chart.line")),n=Math.max(...t.map(c=>c.value),1),i=160,s=260,r=t[0]?.color??zt[0],o=t.map((c,l)=>({x:20+l/Math.max(t.length-1,1)*s,y:i-c.value/n*i,point:c})),a=document.createElementNS(ct,"polyline");return a.setAttribute("points",o.map(c=>`${c.x},${c.y}`).join(" ")),a.setAttribute("fill","none"),a.setAttribute("stroke",r),a.setAttribute("stroke-width","2"),a.setAttribute("stroke-linejoin","round"),e.appendChild(a),o.forEach((c,l)=>{const u=document.createElementNS(ct,"circle");u.setAttribute("cx",String(c.x)),u.setAttribute("cy",String(c.y)),u.setAttribute("r","3"),u.setAttribute("fill",r),Wi(u,`${c.point.label}: ${c.point.value}`),e.appendChild(u);const h=document.createElementNS(ct,"text");h.setAttribute("x",String(c.x)),h.setAttribute("y","180"),h.setAttribute("text-anchor","middle"),h.setAttribute("font-size","10"),h.setAttribute("fill","currentColor"),h.textContent=pa(c.point.label),e.appendChild(h)}),e}function xp(t){const e=qi("0 0 200 200",I("chart.pie")),n=t.reduce((a,c)=>a+c.value,0)||1,i=100,s=100,r=80;let o=-Math.PI/2;return t.forEach((a,c)=>{const l=a.value/n*2*Math.PI,u=o+l,h=l>Math.PI?1:0,g=i+r*Math.cos(o),S=s+r*Math.sin(o),k=i+r*Math.cos(u),D=s+r*Math.sin(u),_=`M ${i} ${s} L ${g} ${S} A ${r} ${r} 0 ${h} 1 ${k} ${D} Z`,P=document.createElementNS(ct,"path");P.setAttribute("d",_),P.setAttribute("fill",ha(a,c)),Wi(P,`${a.label}: ${a.value}`),e.appendChild(P),o=u}),e}const fa=100;function Cp(t){const e=document.createElement("div");if(e.className="rich-chart",e.setAttribute("role","figure"),e.setAttribute("aria-label",t.title??I("chart.label")),t.title){const s=document.createElement("div");s.className="rich-chart-title",s.textContent=t.title,e.appendChild(s)}const n=t.data.length>fa?t.data.slice(0,fa):t.data;let i;switch(t.type){case"bar":i=ma(n);break;case"line":i=Ep(n);break;case"pie":i=xp(n);break;default:i=ma(n)}return e.appendChild(i),e}const kp=f.lazy(()=>Promise.resolve().then(()=>Mf));class Tp extends f.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?f.createElement("div",{className:"rich-chart-error",role:"alert"},I("chart.error")):this.props.children}}const Ap={type:"chart",extract(t){return t.richContent?.chart},render(t,e){return f.createElement(Tp,null,f.createElement(f.Suspense,{fallback:f.createElement("div",{className:"rich-chart-loading",role:"status"},I("chart.loading"))},f.createElement(kp,{data:t})))},renderDOM(t,e){return Cp(t)}};ye.register(Ap);function Ip(t){const e=document.createElement("div");e.className="rich-form-field rich-select-wrapper";const n=`rich-field-${t.id}`;if(t.label){const r=document.createElement("label");r.className="rich-select-label",r.setAttribute("for",n),r.textContent=t.label,e.appendChild(r)}const i=document.createElement("select");i.className="rich-select",i.id=n,i.setAttribute("data-field-id",t.id),t.required&&(i.required=!0);const s=document.createElement("option");s.value="",s.textContent=t.placeholder??t.label??"Select...",s.disabled=!0,s.selected=!0,i.appendChild(s);for(const r of t.options??[]){const o=document.createElement("option");o.value=r.id,o.textContent=r.label,i.appendChild(o)}return e.appendChild(i),e}function Mp(t){const e=document.createElement("div");e.className="rich-form-field rich-input-wrapper";const n=`rich-field-${t.id}`;if(t.label){const s=document.createElement("label");s.className="rich-input-label",s.setAttribute("for",n),s.textContent=t.label,e.appendChild(s)}const i=document.createElement("input");return i.className="rich-input",i.id=n,i.type=t.input_type??"text",i.setAttribute("data-field-id",t.id),t.placeholder&&(i.placeholder=t.placeholder),t.required&&(i.required=!0),e.appendChild(i),e}function _p(t,e){const n=document.createElement("div");n.className="rich-form-field";const i=document.createElement("button");return i.className="rich-btn",i.textContent=t.label,i.type="button",i.addEventListener("click",()=>{e.onAction(t.id,t.value??t.id,e.actionRenderId?{renderId:e.actionRenderId}:void 0)}),n.appendChild(i),n}function ga(t){const e={},n=t.querySelectorAll("input[data-field-id], select[data-field-id]");for(const i of n){const s=i.getAttribute("data-field-id");s&&(e[s]=i.value)}return e}function ba(t){const e=t.querySelectorAll("input[data-field-id], select[data-field-id]");for(const n of e)if(!n.checkValidity())return n.reportValidity(),!1;return!0}function Rp(t,e){if(t.type==="select"){const n=`rich-field-${t.id}`,i=[f.createElement("option",{key:"placeholder",value:"",disabled:!0},t.placeholder??t.label??"Select..."),...(t.options??[]).map(s=>f.createElement("option",{key:s.id,value:s.id},s.label))];return f.createElement("div",{key:t.id,className:"rich-form-field rich-select-wrapper"},t.label?f.createElement("label",{className:"rich-select-label",htmlFor:n},t.label):null,f.createElement("select",{id:n,className:"rich-select","data-field-id":t.id,required:t.required??void 0,defaultValue:""},...i))}if(t.type==="input"){const n=`rich-field-${t.id}`;return f.createElement("div",{key:t.id,className:"rich-form-field rich-input-wrapper"},t.label?f.createElement("label",{className:"rich-input-label",htmlFor:n},t.label):null,f.createElement("input",{id:n,className:"rich-input",type:t.input_type??"text","data-field-id":t.id,placeholder:t.placeholder??void 0,required:t.required??void 0}))}return f.createElement("div",{key:t.id,className:"rich-form-field"},f.createElement("button",{className:"rich-btn",type:"button",onClick:()=>e.onAction(t.id,t.value??t.id,e.actionRenderId?{renderId:e.actionRenderId}:void 0)},t.label))}const Np={type:"form",extract(t){const e=t.richContent?.form;if(e&&e.fields.length>0)return e},render(t,e){const n=[];t.title&&n.push(f.createElement("div",{key:"title",className:"rich-form-title"},t.title));for(const i of t.fields)n.push(Rp(i,e));return n.push(f.createElement("button",{key:"submit",className:"rich-btn rich-btn-primary rich-form-submit",type:"button",onClick:i=>{const s=i.target.closest(".rich-form");if(!(s instanceof HTMLElement)||!ba(s))return;const r=ga(s);e.onAction("form-submit",JSON.stringify(r),{formData:r,...e.actionRenderId?{renderId:e.actionRenderId}:{}})}},t.submit_label??I("form.submit"))),f.createElement("div",{className:"rich-form",role:"form","aria-label":t.title??I("form.label")},...n)},renderDOM(t,e){const n=document.createElement("div");if(n.className="rich-form",n.setAttribute("role","form"),n.setAttribute("aria-label",t.title??I("form.label")),t.title){const s=document.createElement("div");s.className="rich-form-title",s.textContent=t.title,n.appendChild(s)}for(const s of t.fields)s.type==="select"?n.appendChild(Ip(s)):s.type==="input"?n.appendChild(Mp(s)):n.appendChild(_p(s,e));const i=document.createElement("button");return i.className="rich-btn rich-btn-primary rich-form-submit",i.type="button",i.textContent=t.submit_label??I("form.submit"),i.addEventListener("click",()=>{if(!ba(n))return;const s=ga(n);e.onAction("form-submit",JSON.stringify(s),{formData:s,...e.actionRenderId?{renderId:e.actionRenderId}:{}})}),n.appendChild(i),n}};ye.register(Np);const ya=100,hn=36,lt=40,dt=40,Ot=2*Math.PI*hn;function Lp(t){const{value:e,max:n,label:i}=t,s=Math.min(100,Math.max(0,e/n*100));return f.createElement("div",{className:"rich-progress rich-progress-bar",role:"progressbar","aria-valuenow":e,"aria-valuemin":0,"aria-valuemax":n,"aria-label":i},f.createElement("div",{className:"rich-progress-label"},i),f.createElement("div",{className:"rich-progress-track"},f.createElement("div",{className:"rich-progress-fill",style:{width:`${s}%`}})),f.createElement("div",{className:"rich-progress-value"},`${Math.round(s)}%`))}function Dp(t){const{value:e,max:n,label:i}=t,s=Math.min(100,Math.max(0,e/n*100)),r=Ot-s/100*Ot;return f.createElement("div",{className:"rich-progress rich-progress-circle",role:"progressbar","aria-valuenow":e,"aria-valuemin":0,"aria-valuemax":n,"aria-label":i},f.createElement("svg",{viewBox:"0 0 80 80",className:"rich-progress-svg"},f.createElement("circle",{cx:lt,cy:dt,r:hn,className:"rich-progress-circle-bg",fill:"none",strokeWidth:6}),f.createElement("circle",{cx:lt,cy:dt,r:hn,className:"rich-progress-circle-fill",fill:"none",strokeWidth:6,strokeDasharray:Ot,strokeDashoffset:r,strokeLinecap:"round",transform:`rotate(-90 ${lt} ${dt})`}),f.createElement("text",{x:lt,y:dt,textAnchor:"middle",dominantBaseline:"central",className:"rich-progress-circle-text",fontSize:"14"},`${Math.round(s)}%`)),f.createElement("div",{className:"rich-progress-label"},i))}const Pp={type:"progress",extract(t){return t.richContent?.progress},render(t,e){const n=t.max??ya,i=t.label??I("progress.label");return t.variant==="circle"?f.createElement(Dp,{value:t.value,max:n,label:i}):f.createElement(Lp,{value:t.value,max:n,label:i})},renderDOM(t,e){const n=t.max??ya,i=t.label??I("progress.label"),s=Math.min(100,Math.max(0,t.value/n*100));return t.variant==="circle"?Op(s,t.value,n,i):zp(s,t.value,n,i)}};function zp(t,e,n,i){const s=document.createElement("div");s.className="rich-progress rich-progress-bar",s.setAttribute("role","progressbar"),s.setAttribute("aria-valuenow",String(e)),s.setAttribute("aria-valuemin","0"),s.setAttribute("aria-valuemax",String(n)),s.setAttribute("aria-label",i);const r=document.createElement("div");r.className="rich-progress-label",r.textContent=i,s.appendChild(r);const o=document.createElement("div");o.className="rich-progress-track";const a=document.createElement("div");a.className="rich-progress-fill",a.style.width=`${t}%`,o.appendChild(a),s.appendChild(o);const c=document.createElement("div");return c.className="rich-progress-value",c.textContent=`${Math.round(t)}%`,s.appendChild(c),s}function Op(t,e,n,i){const s="http://www.w3.org/2000/svg",r=Ot-t/100*Ot,o=document.createElement("div");o.className="rich-progress rich-progress-circle",o.setAttribute("role","progressbar"),o.setAttribute("aria-valuenow",String(e)),o.setAttribute("aria-valuemin","0"),o.setAttribute("aria-valuemax",String(n)),o.setAttribute("aria-label",i);const a=document.createElementNS(s,"svg");a.setAttribute("viewBox","0 0 80 80"),a.setAttribute("class","rich-progress-svg");const c=document.createElementNS(s,"circle");c.setAttribute("cx",String(lt)),c.setAttribute("cy",String(dt)),c.setAttribute("r",String(hn)),c.setAttribute("class","rich-progress-circle-bg"),c.setAttribute("fill","none"),c.setAttribute("stroke-width","6"),a.appendChild(c);const l=document.createElementNS(s,"circle");l.setAttribute("cx",String(lt)),l.setAttribute("cy",String(dt)),l.setAttribute("r",String(hn)),l.setAttribute("class","rich-progress-circle-fill"),l.setAttribute("fill","none"),l.setAttribute("stroke-width","6"),l.setAttribute("stroke-dasharray",String(Ot)),l.setAttribute("stroke-dashoffset",String(r)),l.setAttribute("stroke-linecap","round"),l.setAttribute("transform",`rotate(-90 ${lt} ${dt})`),a.appendChild(l);const u=document.createElementNS(s,"text");u.setAttribute("x",String(lt)),u.setAttribute("y",String(dt)),u.setAttribute("text-anchor","middle"),u.setAttribute("dominant-baseline","central"),u.setAttribute("class","rich-progress-circle-text"),u.setAttribute("font-size","14"),u.textContent=`${Math.round(t)}%`,a.appendChild(u),o.appendChild(a);const h=document.createElement("div");return h.className="rich-progress-label",h.textContent=i,o.appendChild(h),o}ye.register(Pp);const Vi=[{value:1,glyph:"😠",label:"Terrible"},{value:2,glyph:"🙁",label:"Poor"},{value:3,glyph:"😐",label:"Okay"},{value:4,glyph:"🙂",label:"Good"},{value:5,glyph:"😀",label:"Great"}],va=5,Gi=20,jn=0,Ki=10,Bn=5e3;function $t(t){return t==="star"||t==="stars"}function Yi(t){return $t(t.type)&&t.rating_display==="emoji"}function qe(t){return t==="text"}function Sa(t){return t==="thumbs"||t==="star"||t==="stars"||t==="scale"||t==="text"}function wa(t,e){return qe(t.type)?t.prompt:Qi(t,e)}const Xi="0";function Ea(t){return t<=6?"detractor":t<=8?"passive":"promoter"}function $p(t,e,n={}){if(!e)return;const i={...n.feedbackText?{feedbackText:n.feedbackText}:{},...n.amendsRating?{amendsRating:!0}:{},...n.followUpRating!==void 0?{followUpRating:n.followUpRating}:{},...n.followUpText?{followUpText:n.followUpText}:{}};if(t==="thumbs")return e!=="up"&&e!=="down"?void 0:{ratingType:"thumbs",ratingValue:e==="up"?1:0,...i};if(qe(t))return{ratingType:"text",ratingValue:Number(Xi),...i};const s=Number(e);if(Number.isInteger(s)){if(t==="scale")return s<jn||s>Ki?void 0:{ratingType:"scale",ratingValue:s,...i};if(!(s<1||s>Gi))return{ratingType:"star",ratingValue:s,...i}}}function xa(t,e,n,i={}){try{if(t.submitFeedback){const s=$p(e,n,i);if(s)return t.submitFeedback(s).then(()=>{})}return t.onAction("feedback",n),Promise.resolve()}catch(s){return Promise.reject(s)}}function Ca(t){return t?.code==="DUPLICATE_FEEDBACK"}function ka(t){return t?.code==="EXPIRED"}function ne(t,e){const n=t.getString?.(e);return typeof n=="string"&&n.trim().length>0?n:I(e)}function ut(t,e,n,i){const s=t[n];return typeof s=="string"&&s.trim().length>0?s:ne(e,i)}function Ji(t,e){const n=t.submit_label??t.submitLabel;return typeof n=="string"&&n.trim().length>0?n:ne(e,"feedback.submit")}function Qi(t,e){const n=t.comment_prompt;return typeof n=="string"&&n.trim().length>0?n:ne(e,"feedback.commentPrompt")}function Ta(t,e){const n=t.comment_placeholder;return typeof n=="string"&&n.trim().length>0?n:ne(e,"feedback.commentPlaceholder")}function Aa(t,e){return ne(t,e===1?"feedback.starLabel":"feedback.starsLabel").replace("{count}",String(e))}function Up(t,e){if(!$t(t.type)||typeof t.comment_threshold!="number"||!Number.isFinite(t.comment_threshold))return;const n=Math.floor(t.comment_threshold);if(!(n<1))return Math.min(n,e)}function Fp(t,e){if(e===null)return;if(t.type==="thumbs")return e==="up"?1:e==="down"?0:void 0;const n=Number(e);return Number.isFinite(n)?n:void 0}function Hn(t,e){if(!e)return;const n=t.follow_up;if(!n?.enabled||n.answer_type==="rating"&&Zi(t).length===0)return;const i=t.type==="thumbs"?e==="up"?"1":"0":e,s=n.questions?.[i];return s&&s.trim().length>0?s:void 0}function Ia(t,e,n){return Ut(t,e,n)||Hn(t,e)!==void 0}function Zi(t){switch(t.follow_up?.rating_type){case"thumbs":return[0,1];case"scale":return[0,1,2,3,4,5,6,7,8,9,10];case"star":return[1,2,3,4,5];default:return[]}}function jp(t){return t.follow_up?.rating_type==="star"&&t.rating_display==="emoji"}function Ma(t,e,n){if(t.follow_up?.rating_type==="thumbs")return{ariaLabel:ne(e,n===1?"feedback.thumbsUp":"feedback.thumbsDown"),text:n===1?"👍":"👎"};if(jp(t)){const i=Vi.find(s=>s.value===n);if(i)return{ariaLabel:`${i.value}, ${i.label}`,emoji:{glyph:i.glyph,label:i.label}}}return{ariaLabel:String(n),text:String(n)}}function Ut(t,e,n){if(qe(t.type))return!0;if(t.comment_visibility){if(t.comment_visibility==="always")return!0;if(t.comment_visibility==="never")return!1;const r=Fp(t,e);return r!==void 0&&(t.comment_ratings??[]).includes(r)}if(t.type==="thumbs")return e==="down";if(!$t(t.type)||!e)return!1;const i=Number(e),s=Up(t,n);return s!==void 0&&Number.isInteger(i)&&i>=1&&i<=s}function Bp(t){const{data:e,ctx:n}=t,[i,s]=f.useState(qe(e.type)?Xi:null),[r,o]=f.useState(""),[a,c]=f.useState("idle"),[l,u]=f.useState(""),[h,g]=f.useState(null),S=Math.min(e.max??va,Gi),k=a==="submitting"||a==="submitted"||a==="expired",D=a!=="submitted"&&Ut(e,i,S),_=a==="submitted"?void 0:Hn(e,i),P=(C,A={})=>{k||(c("submitting"),xa(n,e.type,C,A).then(()=>{c("submitted")}).catch(z=>{if(Ca(z)){c("submitted");return}if(ka(z)){c("expired");return}console.warn("[feedback-renderer] submitFeedback rejected:",z),c("error")}))},U=C=>{k||(s(C),Ut(e,C,S)||o(""),a==="error"&&c("idle"),u(""),g(null),e.type==="thumbs"&&!Ia(e,C,S)&&P(C))},K=C=>{if(!i||k)return;const A=C||D?r.trim():"",z=Hn(e,i)?{...h!==null?{followUpRating:h}:{},...l.trim().length>0?{followUpText:l.trim()}:{}}:{};P(i,{...A.length>0?{feedbackText:A}:{},...z})},ie=a==="submitting"?ut(e,n,"pending_message","feedback.submitting"):a==="submitted"?ut(e,n,"success_message","feedback.thanks"):a==="error"?ut(e,n,"error_message","feedback.error"):a==="expired"?ne(n,"feedback.expired"):"";if(!Sa(e.type))return f.createElement("div",{className:"rich-feedback rich-feedback-unavailable",role:"alert","aria-label":ne(n,"feedback.label")},f.createElement("div",{className:"rich-feedback-status rich-feedback-status-error"},ne(n,"feedback.unavailable")));let Q;if(qe(e.type))Q=null;else if(e.type==="thumbs")Q=f.createElement("div",{className:"rich-feedback-options",role:"radiogroup","aria-label":e.prompt,...n.actionRenderId?{"data-render-id":n.actionRenderId}:{}},f.createElement("button",{className:`rich-feedback-option ${i==="up"?"rich-feedback-selected":""}`,role:"radio","aria-checked":i==="up","aria-label":ne(n,"feedback.thumbsUp"),disabled:k,onClick:()=>U("up")},"👍"),f.createElement("button",{className:`rich-feedback-option ${i==="down"?"rich-feedback-selected":""}`,role:"radio","aria-checked":i==="down","aria-label":ne(n,"feedback.thumbsDown"),disabled:k,onClick:()=>U("down")},"👎"));else if(Yi(e))Q=f.createElement("div",{className:"rich-feedback-options rich-feedback-emoji-options",role:"radiogroup","aria-label":e.prompt,...n.actionRenderId?{"data-render-id":n.actionRenderId}:{}},...Vi.map(C=>f.createElement("button",{key:C.value,className:`rich-feedback-option rich-feedback-emoji ${i===String(C.value)?"rich-feedback-selected":""}`,role:"radio","aria-checked":i===String(C.value),"aria-label":`${C.value} — ${C.label}`,disabled:k,onClick:()=>U(String(C.value))},f.createElement("span",{className:"rich-feedback-emoji-glyph"},C.glyph),f.createElement("span",{className:"rich-feedback-emoji-label"},C.label))));else if($t(e.type)){const C=Array.from({length:S},(A,z)=>z+1);Q=f.createElement("div",{className:"rich-feedback-options",role:"radiogroup","aria-label":e.prompt,...n.actionRenderId?{"data-render-id":n.actionRenderId}:{}},...C.map(A=>f.createElement("button",{key:A,className:`rich-feedback-option rich-feedback-star ${i!==null&&A<=Number(i)?"rich-feedback-selected":""}`,role:"radio","aria-checked":i===String(A),"aria-label":Aa(n,A),disabled:k,onClick:()=>U(String(A))},i!==null&&A<=Number(i)?"★":"☆")))}else{const C=Array.from({length:Ki-jn+1},(A,z)=>z+jn);Q=f.createElement("div",{className:"rich-feedback-options rich-feedback-nps",role:"radiogroup","aria-label":e.prompt,...n.actionRenderId?{"data-render-id":n.actionRenderId}:{}},...C.map(A=>f.createElement("button",{key:A,className:`rich-feedback-option rich-feedback-scale rich-feedback-nps-${Ea(A)} ${i===String(A)?"rich-feedback-selected":""}`,role:"radio","aria-checked":i===String(A),"aria-label":String(A),disabled:k,onClick:()=>U(String(A))},String(A))))}const q=D?f.createElement("div",{className:"rich-feedback-comment"},qe(e.type)?null:f.createElement("div",{className:"rich-feedback-comment-prompt"},Qi(e,n)),f.createElement("textarea",{className:"rich-feedback-comment-input",maxLength:Bn,placeholder:Ta(e,n),"aria-label":wa(e,n),value:r,onChange:C=>o(C.target.value)}),e.type==="thumbs"?f.createElement("div",{className:"rich-feedback-comment-actions"},f.createElement("button",{className:"rich-btn rich-btn-secondary rich-feedback-skip",disabled:k,onClick:()=>K(!1)},ne(n,"feedback.skip")),f.createElement("button",{className:"rich-btn rich-btn-primary rich-feedback-send",disabled:k,onClick:()=>K(!0)},ne(n,"feedback.send"))):null):null,b=_?f.createElement("div",{className:"rich-feedback-followup"},f.createElement("div",{className:"rich-feedback-followup-prompt"},_),e.follow_up?.answer_type==="rating"?f.createElement("div",{className:"rich-feedback-followup-options",role:"radiogroup"},...Zi(e).map(C=>{const A=Ma(e,n,C);return f.createElement("button",{key:String(C),type:"button",role:"radio","aria-checked":h===C,"aria-label":A.ariaLabel,className:`rich-feedback-followup-option ${A.emoji?"rich-feedback-emoji ":""}${h===C?"rich-feedback-selected":""}`,disabled:k,onClick:()=>g(C)},...A.emoji?[f.createElement("span",{key:"glyph",className:"rich-feedback-emoji-glyph"},A.emoji.glyph),f.createElement("span",{key:"label",className:"rich-feedback-emoji-label"},A.emoji.label)]:[A.text])})):f.createElement("textarea",{className:"rich-feedback-followup-input",maxLength:Bn,"aria-label":_,value:l,disabled:k,onChange:C=>u(C.target.value)}),e.type==="thumbs"&&!D?f.createElement("div",{className:"rich-feedback-comment-actions"},f.createElement("button",{className:"rich-btn rich-btn-secondary rich-feedback-skip",disabled:k,onClick:()=>K(!1)},ne(n,"feedback.skip")),f.createElement("button",{className:"rich-btn rich-btn-primary rich-feedback-send",disabled:k,onClick:()=>K(!0)},ne(n,"feedback.send"))):null):null,T=e.type!=="thumbs"?f.createElement("button",{className:"rich-btn rich-btn-primary rich-feedback-submit",disabled:!i||k,onClick:()=>K(D)},a==="submitting"?ut(e,n,"pending_message","feedback.submitting"):Ji(e,n)):null;return f.createElement("div",{className:a==="expired"?"rich-feedback rich-feedback-expired":"rich-feedback","aria-label":ne(n,"feedback.label")},f.createElement("div",{className:"rich-feedback-prompt"},e.prompt),Q,q,b,T,ie?f.createElement("div",{className:`rich-feedback-status rich-feedback-status-${a}`,role:a==="error"||a==="expired"?"alert":"status","aria-live":"polite"},ie):null)}function Hp(t,e){const n=Math.min(t.max??va,Gi);let i=qe(t.type)?Xi:null,s="idle";const r=document.createElement("div");if(r.className="rich-feedback",r.setAttribute("aria-label",ne(e,"feedback.label")),e.actionRenderId&&(r.dataset.renderId=e.actionRenderId),!Sa(t.type)){const b=document.createElement("div");return b.className="rich-feedback-status rich-feedback-status-error",b.setAttribute("role","alert"),b.textContent=ne(e,"feedback.unavailable"),r.classList.add("rich-feedback-unavailable"),r.appendChild(b),r}const o=document.createElement("div");o.className="rich-feedback-prompt",o.textContent=t.prompt,r.appendChild(o);const a=document.createElement("div");a.className="rich-feedback-options",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label",t.prompt);const c=document.createElement("div");c.className="rich-feedback-status",c.setAttribute("aria-live","polite"),c.hidden=!0;let l=null,u=null,h=null;function g(b){r.querySelectorAll("button").forEach(C=>{C.disabled=b}),h&&t.type!=="thumbs"&&(h.disabled=b||!i)}function S(b){s=b;const T=s==="submitting"?ut(t,e,"pending_message","feedback.submitting"):s==="submitted"?ut(t,e,"success_message","feedback.thanks"):s==="error"?ut(t,e,"error_message","feedback.error"):s==="expired"?ne(e,"feedback.expired"):"";c.className=`rich-feedback-status rich-feedback-status-${s}`,c.setAttribute("role",s==="error"||s==="expired"?"alert":"status"),c.textContent=T,c.hidden=!T,r.classList.toggle("rich-feedback-expired",s==="expired"),h&&(h.textContent=s==="submitting"?ut(t,e,"pending_message","feedback.submitting"):Ji(t,e)),s==="submitted"&&Q(),g(s==="submitting"||s==="submitted"||s==="expired")}function k(b){if(!i||s==="submitting"||s==="submitted"||s==="expired")return;const T=b?.trim();S("submitting"),xa(e,t.type,i,{...T&&T.length>0?{feedbackText:T}:{},...D&&P!==null?{followUpRating:P}:{},...D&&_?.value.trim()?{followUpText:_.value.trim()}:{}}).then(()=>{S("submitted")}).catch(C=>{if(Ca(C)){S("submitted");return}if(ka(C)){S("expired");return}console.warn("[feedback-renderer] submitFeedback rejected:",C),S("error")})}let D=null,_=null,P=null;function U(){D?.remove(),D=null,_=null,P=null}function K(b){U(),D=document.createElement("div"),D.className="rich-feedback-followup";const T=document.createElement("div");if(T.className="rich-feedback-followup-prompt",T.textContent=b,D.appendChild(T),t.follow_up?.answer_type==="rating"){const C=document.createElement("div");C.className="rich-feedback-followup-options",C.setAttribute("role","radiogroup");for(const A of Zi(t)){const z=Ma(t,e,A),ee=document.createElement("button");if(ee.type="button",ee.className=`rich-feedback-followup-option${z.emoji?" rich-feedback-emoji":""}`,ee.setAttribute("role","radio"),ee.setAttribute("aria-checked","false"),ee.setAttribute("aria-label",z.ariaLabel),z.emoji){const Z=document.createElement("span");Z.className="rich-feedback-emoji-glyph",Z.textContent=z.emoji.glyph;const Te=document.createElement("span");Te.className="rich-feedback-emoji-label",Te.textContent=z.emoji.label,ee.append(Z,Te)}else ee.textContent=z.text??"";ee.addEventListener("click",()=>{P=A,C.querySelectorAll(".rich-feedback-followup-option").forEach(Z=>{const Te=Z===ee;Z.classList.toggle("rich-feedback-selected",Te),Z.setAttribute("aria-checked",String(Te))})}),C.appendChild(ee)}D.appendChild(C)}else _=document.createElement("textarea"),_.className="rich-feedback-followup-input",_.maxLength=Bn,_.setAttribute("aria-label",b),D.appendChild(_);if(t.type==="thumbs"&&!Ut(t,i,n)){const C=document.createElement("div");C.className="rich-feedback-comment-actions";const A=document.createElement("button");A.className="rich-btn rich-btn-secondary rich-feedback-skip",A.textContent=ne(e,"feedback.skip"),A.addEventListener("click",()=>k());const z=document.createElement("button");z.className="rich-btn rich-btn-primary rich-feedback-send",z.textContent=ne(e,"feedback.send"),z.addEventListener("click",()=>k()),C.append(A,z),D.appendChild(C)}r.insertBefore(D,h??c)}function ie(){if(!l){if(l=document.createElement("div"),l.className="rich-feedback-comment",!qe(t.type)){const b=document.createElement("div");b.className="rich-feedback-comment-prompt",b.textContent=Qi(t,e),l.appendChild(b)}if(u=document.createElement("textarea"),u.className="rich-feedback-comment-input",u.maxLength=Bn,u.placeholder=Ta(t,e),u.setAttribute("aria-label",wa(t,e)),l.appendChild(u),t.type==="thumbs"){const b=document.createElement("div");b.className="rich-feedback-comment-actions";const T=document.createElement("button");T.className="rich-btn rich-btn-secondary rich-feedback-skip",T.textContent=ne(e,"feedback.skip"),T.addEventListener("click",()=>k()),b.appendChild(T);const C=document.createElement("button");C.className="rich-btn rich-btn-primary rich-feedback-send",C.textContent=ne(e,"feedback.send"),C.addEventListener("click",()=>k(u?.value)),b.appendChild(C),l.appendChild(b)}r.insertBefore(l,h??c)}l.hidden=!1,u?.focus()}function Q(){l?.remove(),l=null,u=null}const q=b=>{if(s==="submitting"||s==="submitted")return;i=b,s==="error"&&S("idle");const T=a.querySelectorAll(".rich-feedback-option");if(Yi(t))T.forEach(A=>{const z=A.dataset.value===b;A.classList.toggle("rich-feedback-selected",z),A.setAttribute("aria-checked",String(z))});else if($t(t.type)){const A=Number(b);T.forEach((z,ee)=>{const Z=ee+1<=A;z.classList.toggle("rich-feedback-selected",Z),z.textContent=Z?"★":"☆",z.setAttribute("aria-checked",String(z.dataset.value===b))})}else T.forEach(A=>{const z=A.dataset.value===b;A.classList.toggle("rich-feedback-selected",z),A.setAttribute("aria-checked",String(z))});Ut(t,b,n)?ie():Q();const C=Hn(t,b);if(C?K(C):U(),t.type==="thumbs"&&!Ia(t,b,n)){k();return}if(t.type==="thumbs"&&b==="up"){h&&(h.disabled=!1);return}t.type==="thumbs"&&b==="down"||h&&(h.disabled=!1)};if(!qe(t.type))if(t.type==="thumbs")for(const b of["up","down"]){const T=document.createElement("button");T.className="rich-feedback-option",T.setAttribute("role","radio"),T.setAttribute("aria-checked","false"),T.setAttribute("aria-label",b==="up"?ne(e,"feedback.thumbsUp"):ne(e,"feedback.thumbsDown")),T.dataset.value=b,T.textContent=b==="up"?"👍":"👎",T.addEventListener("click",()=>q(b)),a.appendChild(T)}else if(Yi(t)){a.classList.add("rich-feedback-emoji-options");for(const b of Vi){const T=document.createElement("button");T.className="rich-feedback-option rich-feedback-emoji",T.setAttribute("role","radio"),T.setAttribute("aria-checked","false"),T.setAttribute("aria-label",`${b.value} — ${b.label}`),T.dataset.value=String(b.value);const C=document.createElement("span");C.className="rich-feedback-emoji-glyph",C.textContent=b.glyph;const A=document.createElement("span");A.className="rich-feedback-emoji-label",A.textContent=b.label,T.appendChild(C),T.appendChild(A),T.addEventListener("click",()=>q(String(b.value))),a.appendChild(T)}}else if($t(t.type))for(let b=1;b<=n;b++){const T=document.createElement("button");T.className="rich-feedback-option rich-feedback-star",T.setAttribute("role","radio"),T.setAttribute("aria-checked","false"),T.setAttribute("aria-label",Aa(e,b)),T.dataset.value=String(b),T.textContent="☆",T.addEventListener("click",()=>q(String(b))),a.appendChild(T)}else{a.classList.add("rich-feedback-nps");for(let b=jn;b<=Ki;b++){const T=document.createElement("button");T.className=`rich-feedback-option rich-feedback-scale rich-feedback-nps-${Ea(b)}`,T.setAttribute("role","radio"),T.setAttribute("aria-checked","false"),T.setAttribute("aria-label",String(b)),T.dataset.value=String(b),T.textContent=String(b),T.addEventListener("click",()=>q(String(b))),a.appendChild(T)}}return a.childElementCount>0&&r.appendChild(a),h=t.type==="thumbs"?null:document.createElement("button"),h&&(h.className="rich-btn rich-btn-primary rich-feedback-submit",h.textContent=Ji(t,e),h.disabled=!qe(t.type),h.addEventListener("click",()=>k(Ut(t,i,n)?u?.value:void 0)),r.appendChild(h)),r.appendChild(c),qe(t.type)&&ie(),r}const qp={type:"feedback",extract(t){return t.richContent?.feedback},render(t,e){return f.createElement(Bp,{data:t,ctx:e})},renderDOM(t,e){return Hp(t,e)}};ye.register(qp);function Ft(t,e){const n={...t?{renderId:t}:{},...e?{formData:e}:{}};return Object.keys(n).length>0?n:void 0}function _a(t,e){return{...e?{renderId:e}:{},displayText:t.label?.trim()||t.value||t.id}}function jt(t,e,n,i){i?t.onAction(e,n,i):t.onAction(e,n)}function Wp(t,e,n){const i=On(t.url),s=Ve(n),r=Zs(n,t.id);return f.createElement("button",{key:t.id,type:"button",className:r?"rich-btn rich-btn-clicked":"rich-btn",disabled:s,"aria-pressed":s?r:void 0,onClick:o=>{if(i){$n(i);return}if(st(o.currentTarget,"rich-btn-clicked"))try{jt(e,t.id,t.value??t.id,_a(t,n.renderId))}catch(a){throw rt(o.currentTarget,"rich-btn-clicked"),a}}},t.label)}function Vp(t,e,n,i){const s=[],r=Ve(i);t.label&&s.push(f.createElement("label",{key:`${t.id}-label`,className:"rich-select-label"},t.label));const o=[f.createElement("option",{key:"placeholder",value:"",disabled:!0},t.placeholder??t.label??"Select..."),...(t.options??[]).map(a=>f.createElement("option",{key:a.id,value:a.id},a.label))];return s.push(f.createElement("select",{key:`${t.id}-select`,className:"rich-select","data-action-id":t.id,required:t.required??void 0,disabled:r,defaultValue:"",onChange:n?void 0:a=>{if(a.target.value){if(!a.target.checkValidity()){a.target.reportValidity();return}jt(e,t.id,a.target.value,Ft(i.renderId))}}},...o)),f.createElement("div",{key:t.id,className:"rich-select-wrapper"},...s)}function Gp(t,e,n,i){const s=[],r=Ve(i);return t.label&&s.push(f.createElement("label",{key:`${t.id}-label`,className:"rich-input-label"},t.label)),s.push(f.createElement("input",{key:`${t.id}-input`,className:"rich-input",type:t.input_type??"text","data-action-id":t.id,placeholder:t.placeholder??void 0,required:t.required??void 0,disabled:r,onKeyDown:n?void 0:o=>{if(o.key==="Enter"){const a=o.currentTarget;if(!a.checkValidity()){a.reportValidity();return}jt(e,t.id,a.value,Ft(i.renderId))}}})),f.createElement("div",{key:t.id,className:"rich-input-wrapper"},...s)}function Kp(t,e,n){const i=document.createElement("button"),s=Zs(n,t.id);i.className=s?"rich-btn rich-btn-clicked":"rich-btn",i.textContent=t.label,Ve(n)&&(i.disabled=!0,i.setAttribute("aria-pressed",s?"true":"false"));const r=On(t.url);return i.addEventListener("click",()=>{if(r){$n(r);return}if(st(i,"rich-btn-clicked"))try{jt(e,t.id,t.value??t.id,_a(t,n.renderId))}catch(o){throw rt(i,"rich-btn-clicked"),o}}),i}function Yp(t,e,n,i){const s=document.createElement("div");s.className="rich-select-wrapper";const r=Ve(i);if(t.label){const c=document.createElement("label");c.className="rich-select-label",c.textContent=t.label,s.appendChild(c)}const o=document.createElement("select");o.className="rich-select",o.setAttribute("data-action-id",t.id),t.required&&(o.required=!0),r&&(o.disabled=!0);const a=document.createElement("option");a.value="",a.textContent=t.placeholder??t.label??"Select...",a.disabled=!0,a.selected=!0,o.appendChild(a);for(const c of t.options??[]){const l=document.createElement("option");l.value=c.id,l.textContent=c.label,o.appendChild(l)}return n||o.addEventListener("change",()=>{if(o.value){if(!o.checkValidity()){o.reportValidity();return}jt(e,t.id,o.value,Ft(i.renderId))}}),s.appendChild(o),s}function Xp(t,e,n,i){const s=document.createElement("div");s.className="rich-input-wrapper";const r=Ve(i);if(t.label){const a=document.createElement("label");a.className="rich-input-label",a.textContent=t.label,s.appendChild(a)}const o=document.createElement("input");return o.className="rich-input",o.type=t.input_type??"text",o.setAttribute("data-action-id",t.id),t.placeholder&&(o.placeholder=t.placeholder),t.required&&(o.required=!0),r&&(o.disabled=!0),o.addEventListener("keydown",a=>{if(a.key==="Enter"&&!n){if(!o.checkValidity()){o.reportValidity();return}jt(e,t.id,o.value,Ft(i.renderId))}}),s.appendChild(o),s}function Ra(t){const e=t.querySelectorAll("input[data-action-id], select[data-action-id]");for(const n of e)if(!n.checkValidity())return n.reportValidity(),!1;return!0}function Na(t){const e={},n=t.querySelectorAll("input[data-action-id], select[data-action-id]");for(const i of n){const s=i.getAttribute("data-action-id");s&&(e[s]=i.value)}return e}const Jp={type:"actions",extract(t){if(t.actions&&t.actions.elements?.length>0)return t.actions},render(t,e){const n=!!t.submit_id,i=[],s=t.elements.filter(a=>a.type==="button"),r=t.elements.filter(a=>a.type==="select"),o=t.elements.filter(a=>a.type==="input");s.length>0&&i.push(f.createElement("div",{key:"btn-group",className:"rich-button-group"},...s.map(a=>Wp(a,e,t))));for(const a of r)i.push(Vp(a,e,n,t));for(const a of o)i.push(Gp(a,e,n,t));if(t.submit_label&&t.submit_id){const a=t.submit_id,c=Ve(t);i.push(f.createElement("button",{key:"submit",className:"rich-btn rich-btn-primary",disabled:c,onClick:l=>{const u=l.currentTarget.closest(".rich-actions");if(!(u instanceof HTMLElement)||!Ra(u))return;const h=Na(u);if(st(l.currentTarget,"rich-btn-clicked"))try{e.onAction(a,JSON.stringify(h),Ft(t.renderId,h))}catch(g){throw rt(l.currentTarget,"rich-btn-clicked"),g}}},t.submit_label))}return f.createElement("div",{className:"rich-actions",role:"group","aria-label":I("actions.label"),"data-testid":"action-handler","data-action-submitted":Ve(t)?"true":void 0},...i)},renderDOM(t,e){const n=document.createElement("div");n.className="rich-actions",n.setAttribute("role","group"),n.setAttribute("aria-label",I("actions.label")),Ve(t)&&(n.dataset.actionSubmitted="true");const i=!!t.submit_id,s=t.elements.filter(a=>a.type==="button"),r=t.elements.filter(a=>a.type==="select"),o=t.elements.filter(a=>a.type==="input");if(s.length>0){const a=document.createElement("div");a.className="rich-button-group";for(const c of s)a.appendChild(Kp(c,e,t));n.appendChild(a)}for(const a of r)n.appendChild(Yp(a,e,i,t));for(const a of o)n.appendChild(Xp(a,e,i,t));if(t.submit_label&&t.submit_id){const a=t.submit_id,c=document.createElement("button");c.className="rich-btn rich-btn-primary",c.textContent=t.submit_label,Ve(t)&&(c.disabled=!0),c.addEventListener("click",()=>{if(!Ra(n))return;const l=Na(n);if(st(c,"rich-btn-clicked"))try{e.onAction(a,JSON.stringify(l),Ft(t.renderId,l))}catch(u){throw rt(c,"rich-btn-clicked"),u}}),n.appendChild(c)}return n}};ye.register(Jp);const Qp={type:"quick_replies",extract(t){const e=t.richContent?.quick_replies;if(e&&e.length>0)return e},render(t,e){const n=t.map(i=>{const s=[],r=at(i.icon_url);return r&&s.push(f.createElement("img",{key:`${i.id}-icon`,className:"rich-quick-reply-icon",src:r,alt:"","aria-hidden":"true",...ot})),s.push(i.label),f.createElement("button",{key:i.id,className:"rich-quick-reply","aria-label":i.label,onClick:o=>{if(st(o.currentTarget,"rich-quick-reply-clicked"))try{e.onAction(i.id,i.label,{displayText:i.label})}catch(a){throw rt(o.currentTarget,"rich-quick-reply-clicked"),a}}},...s)});return f.createElement("div",{className:"rich-quick-replies",role:"group","aria-label":I("quickReplies.label")},...n)},renderDOM(t,e){const n=document.createElement("div");n.className="rich-quick-replies",n.setAttribute("role","group"),n.setAttribute("aria-label",I("quickReplies.label"));for(const i of t){const s=document.createElement("button");s.className="rich-quick-reply",s.setAttribute("aria-label",i.label);const r=at(i.icon_url);if(r){const o=document.createElement("img");o.className="rich-quick-reply-icon",o.src=r,o.alt="",o.setAttribute("aria-hidden","true"),un(o),s.appendChild(o)}s.appendChild(document.createTextNode(i.label)),s.addEventListener("click",()=>{if(st(s,"rich-quick-reply-clicked"))try{e.onAction(i.id,i.label,{displayText:i.label})}catch(o){throw rt(s,"rich-quick-reply-clicked"),o}}),n.appendChild(s)}return n}};ye.register(Qp);function La(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Zp(t){return t.pageNumber&&t.pageNumber>0?`${t.title} (p. ${t.pageNumber})`:t.title}function es(t,e){return!e||e.length===0?t:t.replace(/\s*\[(\d+)\]/g,(n,i)=>{const s=parseInt(i,10),r=e.find(c=>c.index===s);if(!r)return n;const o=La(r.url),a=La(r.title||`Source ${s}`);return`<a href="${o}" target="_blank" rel="noopener noreferrer" class="sdk-citation-pill" title="${a}">${s}</a>`})}function ts(t){if(!t||t.length===0)return null;const e=t.filter(r=>typeof r.index=="number"&&typeof r.url=="string"&&r.url.length>0);if(e.length===0)return null;const n=document.createElement("div");n.className="sdk-citation-list",n.setAttribute("data-testid","citation-list");const i=document.createElement("div");i.className="sdk-citation-list-header",i.textContent="Sources",n.appendChild(i);const s=document.createElement("ul");s.className="sdk-citation-list-items",s.setAttribute("role","list"),s.setAttribute("aria-label","Citation sources");for(const r of e){const o=Zp(r),a=document.createElement("li"),c=document.createElement("a");c.href=r.url,c.target="_blank",c.rel="noopener noreferrer",c.className="sdk-citation-list-link",c.setAttribute("aria-label",`Open source: ${o}`);const l=document.createElement("span");l.className="sdk-citation-list-badge",l.textContent=String(r.index),c.appendChild(l),c.appendChild(document.createTextNode(o)),a.appendChild(c),s.appendChild(a)}return n.appendChild(s),n}function ns(t){return Wo(t.richContent)||!!(t.actions&&t.actions.elements.length>0)}function em(t){return t instanceof Error?t:new Error(String(t))}function tm(t,e,n){const i=em(n);document.dispatchEvent(new CustomEvent("rich-content:renderer-error",{detail:{rendererType:e,error:i.message}})),document.dispatchEvent(new CustomEvent("rich-content:render-error",{detail:{messageId:t,rendererType:e,error:i}}))}function is(t,e,n){const i=ye.match(e),s=Go({content:e.content,richContent:e.richContent});if(s){const r=document.createElement("div");r.className="rich-text message-markdown",r.innerHTML=Ne(es(pn(e.content),e.citations)),t.appendChild(r)}if(i.length>0){const r={theme:{},messageId:e.id,actionRenderId:e.actions?.renderId,...n.submitFeedback?{submitFeedback:n.submitFeedback}:{},onAction:(o,a,c)=>{const{label:l,...u}=c??{};Object.keys(u).length>0?n.onAction(o,a,u):n.onAction(o,a),document.dispatchEvent(new CustomEvent("template:action",{detail:{actionId:o,value:a,label:l,messageId:e.id}}))}};for(const{renderer:o,data:a}of i)try{t.appendChild(o.renderDOM(a,r))}catch(c){tm(e.id,o.type,c)}}else if(!s&&e.content){const r=document.createElement("div");r.className="rich-text message-markdown",r.innerHTML=Ne(es(pn(e.content),e.citations)),t.appendChild(r)}if(e.citations?.length){const r=ts(e.citations);r&&t.appendChild(r)}}function Da(t,e){const n=Array.from(t.children).find(s=>s.classList.contains("rich-actions"));if(!(n instanceof HTMLElement))return null;const i=document.createElement("div");return i.className="message-actions",i.dataset.messageId=e,i.appendChild(n),i}function Pa(t){return t.childElementCount>0||!!t.textContent?.trim()}function za(t,e,n,i){const s=t.querySelectorAll(".message-actions[data-message-id]");for(const r of s)r.dataset.messageId===i&&r!==n&&r.remove();n&&n!==e&&e.insertAdjacentElement("afterend",n)}function qn(t,e){return`<div class="message-markdown">${es(pn(t),e)}</div>`}function Oa(t,e){let n=e;for(;n<t.length&&!(t[n]??"").trim();)n+=1;return n}function pn(t){const e=ae(t),n=[],i=e.replace(/```(\w*)\n([\s\S]*?)```/g,(c,l,u)=>{const h=mm("CODEBLOCK",n.length),g=l?` class="language-${l}"`:"";return n.push(`<pre><code${g}>${u}</code></pre>`),h}),s=[],r=[],o=i.split(`
`),a=()=>{r.length!==0&&(s.push(`<p>${r.map(Ct).join("<br />")}</p>`),r.length=0)};for(let c=0;c<o.length;c+=1){const l=o[c]??"",u=l.trim();if(!u){a();continue}if(fm(u,"CODEBLOCK")){a(),s.push(u);continue}const h=/^(#{1,6})\s+(.+)$/.exec(l);if(h){a();const _=h[1].length;s.push(`<h${_}>${Ct(h[2])}</h${_}>`);continue}if(/^---+$/.test(u)){a(),s.push("<hr />");continue}const g=/^(?:&gt;|>)\s*(.*)$/.exec(l);if(g){a();const _=[g[1]];let P=c+1;for(;P<o.length;){const U=/^(?:&gt;|>)\s*(.*)$/.exec(o[P]??"");if(!U)break;_.push(U[1]),P+=1}s.push(`<blockquote>${_.map(Ct).join("<br />")}</blockquote>`),c=P-1;continue}const S=pm(o,c);if(S){a(),s.push(S.html),c=S.lastLineIndex;continue}const k=/^(\s*)[\-\*]\s+(.+)$/.exec(l);if(k){a();const _=(ie,Q)=>{const q=[];let b=ie;for(;b<o.length;){const T=o[b]??"";if(!T.trim()){const z=Oa(o,b+1),ee=z<o.length?o[z]??"":"",Z=/^(\s*)[\-\*]\s+(.+)$/.exec(ee);if(!Z||Z[1].length<Q)break;b=z;continue}const C=/^(\s*)[\-\*]\s+(.+)$/.exec(T);if(!C)break;const A=C[1].length;if(A<Q)break;if(A>Q){const[z,ee]=_(b,A),Z=q.pop()??"<li></li>";q.push(Z.replace(/<\/li>$/,`${z}</li>`)),b=ee}else q.push(`<li>${Ct(C[2])}</li>`),b+=1}return[`<ul>${q.join("")}</ul>`,b]},P=k[1].length,[U,K]=_(c,P);s.push(U),c=K-1;continue}const D=/^(\s*)\d+[.)]\s+(.+)$/.exec(l);if(D){a();const _=(ie,Q)=>{const q=[];let b=ie;for(;b<o.length;){const T=o[b]??"";if(!T.trim()){const z=Oa(o,b+1),ee=z<o.length?o[z]??"":"",Z=/^(\s*)\d+[.)]\s+(.+)$/.exec(ee);if(!Z||Z[1].length<Q)break;b=z;continue}const C=/^(\s*)\d+[.)]\s+(.+)$/.exec(T);if(!C)break;const A=C[1].length;if(A<Q)break;if(A>Q){const[z,ee]=_(b,A),Z=q.pop()??"<li></li>";q.push(Z.replace(/<\/li>$/,`${z}</li>`)),b=ee}else q.push(`<li>${Ct(C[2])}</li>`),b+=1}return[`<ol>${q.join("")}</ol>`,b]},P=D[1].length,[U,K]=_(c,P);s.push(U),c=K-1;continue}r.push(l)}return a(),gm(s.join(""),"CODEBLOCK",n)}const ss=new Set(["p","br","hr","strong","b","em","i","u","s","del","h1","h2","h3","h4","h5","h6","ul","ol","li","a","img","pre","code","blockquote","table","thead","tbody","tr","th","td","div","span"]),$a={a:["href","target","rel","class","title"],img:["src","alt","width","height"],td:["colspan","rowspan"],th:["colspan","rowspan"]},nm=["href","target","rel","class","title","src","alt","width","height","colspan","rowspan"],im=1,sm=3,rm=8;let Ua=!1;function om(){Ua||(Ua=!0,$i.addHook("uponSanitizeAttribute",(t,e)=>{const n=t.tagName?.toLowerCase();if(!n)return;const i=$a[n];(!i||!i.includes(e.attrName))&&(e.keepAttr=!1)}),$i.addHook("afterSanitizeAttributes",t=>{const e=t;if(!e.tagName)return;const n=e.tagName.toLowerCase();if(n==="a"){const i=e.getAttribute("href")||"";i&&!se(i)&&e.removeAttribute("href"),e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer");return}if(n==="img"){const i=e.getAttribute("src")||"";i&&!se(i,{allowDataImages:!0})&&e.removeAttribute("src")}}))}const am=/<\/?(script|style|iframe|object|embed|form|link|meta|base)\b[^>]*>/gi;function Fa(t,e){return new RegExp(`<\\s*${e}(?:\\s|>|/)`,"i").test(t)}function cm(t,e){for(const n of ss)if(Fa(t,n)&&!Fa(e,n))return!0;return!1}function lm(t,e){const n=$a[e]??[];for(const i of Array.from(t.attributes)){const s=i.name.toLowerCase();n.includes(s)||t.removeAttribute(i.name)}if(e==="a"){const i=t.getAttribute("href")||"";i&&!se(i)&&t.removeAttribute("href"),t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer");return}if(e==="img"){const i=t.getAttribute("src")||"";i&&!se(i,{allowDataImages:!0})&&t.removeAttribute("src")}}function dm(t){const e=t.parentNode;if(!e){t.remove();return}for(const n of Array.from(t.childNodes))e.insertBefore(n,t);t.remove()}function ja(t){for(const e of Array.from(t.childNodes)){if(e.nodeType===rm){e.remove();continue}if(e.nodeType===sm)continue;if(e.nodeType!==im){e.remove();continue}const n=e,i=n.tagName.toLowerCase();if(ja(n),!ss.has(i)){dm(n);continue}lm(n,i)}}function um(t){if(typeof document>"u")return"";const e=document.createElement("template");return e.innerHTML=t,ja(e.content),e.innerHTML}function hm(){return typeof window>"u"?!1:!!window.happyDOM}function Ne(t){om();const e=t.replace(am,""),n=$i.sanitize(e,{ALLOWED_TAGS:Array.from(ss),ALLOWED_ATTR:nm,KEEP_CONTENT:!0});return hm()&&cm(e,n)?um(e):n}function ae(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function pm(t,e){const n=rs(t[e]??""),i=rs(t[e+1]??"");if(n.length===0||i.length!==n.length||!i.every(c=>/^:?-{3,}:?$/.test(c)))return null;const s=[];let r=e+2;for(;r<t.length;){const c=t[r]??"";if(!c.trim())break;const l=rs(c);if(l.length!==n.length)break;s.push(l),r+=1}const o=`<thead><tr>${n.map(c=>`<th>${Ct(c)}</th>`).join("")}</tr></thead>`,a=s.length>0?`<tbody>${s.map(c=>`<tr>${c.map(l=>`<td>${Ct(l)}</td>`).join("")}</tr>`).join("")}</tbody>`:"";return{html:`<div class="rich-text-table-wrapper"><table>${o}${a}</table></div>`,lastLineIndex:r-1}}function rs(t){const e=t.trim();return e.includes("|")?e.replace(/^\|/,"").replace(/\|$/,"").split("|").map(i=>i.trim()):[]}function Ct(t){let e=t;const n=[];e=e.replace(/\*{3,}/g,o=>{const a=`@@LITERALASTERISKS${n.length}@@`;return n.push(o),a}),e=e.replace(/`([^`]+)`/g,"<code>$1</code>"),e=e.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(o,a,c)=>`<img${se(c,{allowDataImages:!0})?` src="${c}"`:""} alt="${a}" style="max-width:100%;border-radius:8px;" />`),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(o,a,c)=>`<a${se(c)?` href="${c}"`:""} target="_blank" rel="noopener noreferrer">${a}</a>`);const i=[];e=e.replace(new RegExp("https?:\\/\\/[^\\s<]+|(?<![@\\w])[\\w.-]*_[\\w.-]*(?:(?:\\.[\\w.-]+)|(?:[/?#][^\\s<]*))(?:[^\\s<]*)","g"),(o,a)=>{if(a>=2&&e.slice(a-2,a)==='="')return o;const c=`@@URL${i.length}@@`;return i.push({text:o,renderAsLink:/^https?:\/\//.test(o)}),c});const s=[];e=e.replace(/<[^>]+>/g,o=>{const a=`@@HTMLTAG${s.length}@@`;return s.push(o),a});const r=[];return e=e.replace(/(?:\/[^\s<]*[_/?#][^\s<]*|\?[^\s<]*|#[^\s<]*|(?:[A-Za-z0-9][A-Za-z0-9_-]*\/)+[A-Za-z0-9][A-Za-z0-9._-]*(?:[/?#][^\s<]*)?|(?:[A-Za-z0-9][A-Za-z0-9_-]*\.)+[A-Za-z0-9][A-Za-z0-9_-]*(?:[/?#][^\s<]*)?)/g,o=>{const a=`@@URLFRAGMENT${r.length}@@`;return r.push(o),a}),e=e.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),e=e.replace(/__(.+?)__/g,"<strong>$1</strong>"),e=e.replace(new RegExp("(?<!\\*)\\*(?!\\*)(.+?)(?<!\\*)\\*(?!\\*)","g"),"<em>$1</em>"),e=e.replace(new RegExp("(?<!_)_(?!_)(.+?)(?<!_)_(?!_)","g"),"<em>$1</em>"),e=e.replace(/@@URLFRAGMENT(\d+)@@/g,(o,a)=>r[Number(a)]??""),e=e.replace(/@@HTMLTAG(\d+)@@/g,(o,a)=>s[Number(a)]??""),e=e.replace(/@@URL(\d+)@@/g,(o,a)=>{const c=i[Number(a)];return c?c.renderAsLink?`<a${se(c.text)?` href="${c.text}"`:""} target="_blank" rel="noopener noreferrer">${c.text}</a>`:c.text:""}),e.replace(/@@LITERALASTERISKS(\d+)@@/g,(o,a)=>n[Number(a)]??"")}function mm(t,e){return`@@${t}_${e}@@`}function fm(t,e){return new RegExp(`^@@${e}_\\d+@@$`).test(t)}function gm(t,e,n){return t.replace(new RegExp(`@@${e}_(\\d+)@@`,"g"),(i,s)=>n[Number(s)]??"")}function os(t){return(e,n,i)=>{t?.submitAction(e,i?{...i,...n!==void 0?{value:n}:{}}:n)}}const kt={enabled:!0,visibility:"always",position:"below",timeFormat:"locale",dateFormat:"locale"},bm=new Set(["always","interaction"]),ym=new Set(["above","below"]),vm=new Set(["locale","12h","24h"]),Sm=new Set(["locale","mm-dd-yy","dd-mm-yy","mmm-dd-yyyy"]);function Wn(t,e,n){return typeof t=="string"&&e.has(t)?t:n}function Ba(t){return{enabled:typeof t?.messageTimestampEnabled=="boolean"?t.messageTimestampEnabled:kt.enabled,visibility:Wn(t?.messageTimestampVisibility,bm,kt.visibility),position:Wn(t?.messageTimestampPosition,ym,kt.position),timeFormat:Wn(t?.messageTimestampTimeFormat,vm,kt.timeFormat),dateFormat:Wn(t?.messageTimestampDateFormat,Sm,kt.dateFormat)}}function wm(t){const e=t instanceof Date?t:new Date(t);return Number.isNaN(e.getTime())?null:e}function Em(t,e){return e==="12h"?t.toLocaleTimeString(void 0,{hour:"numeric",minute:"2-digit",hour12:!0}):e==="24h"?t.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}):t.toLocaleTimeString(void 0,{hour:"numeric",minute:"2-digit"})}function as(t){return String(t).padStart(2,"0")}function xm(t,e){const n=as(t.getMonth()+1),i=as(t.getDate()),s=as(t.getFullYear()%100);return e==="mm-dd-yy"?`${n}/${i}/${s}`:e==="dd-mm-yy"?`${i}/${n}/${s}`:e==="mmm-dd-yyyy"?`${t.toLocaleDateString(void 0,{month:"short"})} ${i}, ${t.getFullYear()}`:t.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function Ha(t,e={...kt}){const n=wm(t);if(!n)return null;const i=Em(n,e.timeFormat),s=xm(n,e.dateFormat),r=`${s} • ${i}`,o=e.timeFormat==="locale"&&e.dateFormat==="locale"?n.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):`${s}, ${i}`;return{dateTime:n.toISOString(),text:r,label:o}}let Vn=null;function xe(t,e,n){const i=n?.trim();i&&t.setAttribute(e,i)}function Gn(t,e,n){typeof n=="boolean"&&t.setAttribute(e,String(n))}function cs(t,e,n){!n||Object.keys(n).length===0||t.setAttribute(e,JSON.stringify(n))}function Cm(t){return"bootstrapTokenProvider"in t&&typeof t.bootstrapTokenProvider=="function"?t.bootstrapTokenProvider:void 0}function km(t){if(typeof document>"u")throw new Error("AgentWidget.init requires a browser document or target element.");if(t)return t;if(document.body)return document.body;throw new Error("AgentWidget.init requires a browser document or target element.")}function Tm(t,e){xe(t,"project-id",e.projectId),xe(t,"endpoint",e.endpoint),"apiKey"in e&&typeof e.apiKey=="string"&&xe(t,"api-key",e.apiKey),"bootstrapToken"in e&&typeof e.bootstrapToken=="string"&&xe(t,"bootstrap-token",e.bootstrapToken);const n=Cm(e);n&&(t.bootstrapTokenProvider=n),"channelId"in e&&xe(t,"channel-id",e.channelId),"channelName"in e&&xe(t,"channel-name",e.channelName),"deploymentSlug"in e&&xe(t,"deployment-slug",e.deploymentSlug),Gn(t,"client-session-identifier",e.clientSessionIdentifier),Gn(t,"debug",e.debug),cs(t,"user-context",e.userContext),cs(t,"session-metadata",e.sessionMetadata),typeof e.idleDisconnect?.timeoutMs=="number"&&t.setAttribute("idle-disconnect-timeout-ms",String(e.idleDisconnect.timeoutMs)),xe(t,"idle-disconnect-behavior",e.idleDisconnect?.behavior),typeof e.languageDetection<"u"&&t.setAttribute("language-detection",e.languageDetection===!1?"false":"true");const i=e.voice?.vadConfig;xe(t,"vad-script-url",i?.vadScriptUrl),xe(t,"onnx-runtime-script-url",i?.onnxRuntimeScriptUrl),xe(t,"vad-base-asset-path",i?.baseAssetPath),xe(t,"onnx-wasm-base-path",i?.onnxWASMBasePath),xe(t,"vad-script-nonce",i?.scriptNonce)}function Am(t,e){xe(t,"mode",e.mode),xe(t,"position",e.position),Gn(t,"chat-enabled",e.chatEnabled),Gn(t,"voice-enabled",e.voiceEnabled),xe(t,"placeholder",e.placeholder),cs(t,"theme",e.theme)}function Im(t,e){e.continuityInvitationCode?.trim()&&(t.continuityInvitationCode=e.continuityInvitationCode.trim()),e.continuityInvitationSurface&&(t.continuityInvitationSurface=e.continuityInvitationSurface)}function qa(t){const e=t??Vn;e?.parentNode&&e.parentNode.removeChild(e),(!t||t===Vn)&&(Vn=null)}const Mm={init(t,e={}){(e.replace??!0)&&qa();const n=km(e.target),i=document.createElement("agent-widget");return i.setAttribute("data-agent-widget-managed","true"),Tm(i,t),Am(i,t),Im(i,t),n.appendChild(i),Vn=i,i},destroy:qa},_m=`
    /* ================================================================
       RICH CONTENT STYLES
       ================================================================ */

    /* Rich text (markdown/html rendered content) */
    .rich-text {
      box-sizing: border-box;
      min-width: 0;
      max-width: 100%;
      word-wrap: break-word;
      overflow-wrap: anywhere;
      overflow: visible;
    }

    .rich-text h1, .rich-text h2, .rich-text h3,
    .rich-text h4, .rich-text h5, .rich-text h6 {
      margin: 8px 0 4px;
      line-height: 1.3;
    }

    .rich-text h1 { font-size: 1.4em; }
    .rich-text h2 { font-size: 1.25em; }
    .rich-text h3 { font-size: 1.1em; }

    .rich-text p { margin: 4px 0; }

    .rich-text a {
      color: var(--primary);
      text-decoration: underline;
    }

    .rich-text code {
      background: rgba(0,0,0,0.06);
      padding: 1px 5px;
      border-radius: 4px;
      font-size: 0.9em;
      font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace;
    }

    .rich-text pre {
      box-sizing: border-box;
      max-width: 100%;
      min-width: 0;
      background: rgba(0,0,0,0.06);
      padding: 10px 12px;
      border-radius: 8px;
      overflow: visible;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      margin: 8px 0;
    }

    .rich-text pre code {
      background: none;
      padding: 0;
      white-space: inherit;
      overflow-wrap: inherit;
      word-break: inherit;
    }

    .rich-text ul, .rich-text ol {
      box-sizing: border-box;
      max-width: 100%;
      margin: 6px 0;
      margin-inline-start: 0.75em;
      list-style-position: outside;
    }

    .rich-text li {
      margin: 2px 0;
      padding-inline-start: 0.15em;
    }

    .rich-text ul { padding-inline-start: 1.75em; }
    .rich-text ol { padding-inline-start: 2em; }

    .rich-text li > ul,
    .rich-text li > ol {
      margin-top: 0.25em;
      margin-bottom: 0;
    }

    .rich-text img {
      max-width: 100%;
      border-radius: 8px;
      margin: 6px 0;
    }

    .rich-text hr {
      border: none;
      border-top: 1px solid var(--border);
      margin: 8px 0;
    }

    .rich-text blockquote {
      border-left: 3px solid var(--primary);
      padding-left: 12px;
      margin: 6px 0;
      color: var(--text-secondary);
    }

    .rich-text-table-wrapper {
      overflow: visible;
      max-width: 100%;
    }

    .rich-text table {
      width: 100%;
      min-width: 0;
      table-layout: fixed;
      border-collapse: collapse;
      margin: 8px 0;
      font-size: 0.95em;
    }

    .rich-text th,
    .rich-text td {
      border: 1px solid var(--border);
      padding: 8px 10px;
      text-align: left;
      vertical-align: top;
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    .rich-text thead {
      background: rgba(0,0,0,0.04);
    }

    .rich-text tbody tr:nth-child(even) {
      background: rgba(0,0,0,0.02);
    }

    /* Actions container */
    .rich-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 8px;
    }

    /* Top-level ActionSet controls are a sibling of the assistant bubble. */
    .message-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      width: 100%;
      max-width: 80%;
    }

    .message-actions .rich-content {
      width: 100%;
    }

    .message-actions .rich-actions,
    .message-actions .rich-button-group {
      margin-top: 0;
    }

    .message-actions .rich-btn {
      min-height: 40px;
    }

    .messages > .message-actions {
      align-self: flex-start;
      box-sizing: border-box;
      margin: calc(8px - var(--message-gap)) 16px 0;
      max-width: calc(100% - 32px);
    }

    /* Action-only responses use the action row as the message anchor. */
    .message.message-actions {
      padding: 0;
      border-radius: 0;
      background: transparent;
      color: inherit;
      white-space: normal;
    }

    /* Button group */
    .rich-button-group {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }

    /* Button */
    .rich-btn {
      padding: 7px 14px;
      border: 1px solid var(--primary);
      border-radius: 18px;
      background: transparent;
      color: var(--primary);
      font-size: 13px;
      font-family: var(--font);
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease, opacity 0.15s ease;
      white-space: nowrap;
    }

    .rich-btn:hover:not(:disabled) {
      background: var(--primary);
      color: var(--primary-foreground, #fff);
    }

    .rich-btn:disabled, .rich-btn-clicked {
      opacity: 0.5;
      cursor: default;
    }

    .rich-btn-primary {
      background: var(--primary);
      color: var(--primary-foreground, #fff);
      border-color: var(--primary);
      margin-top: 4px;
    }

    .rich-btn-primary:hover:not(:disabled) {
      background: var(--primary-hover);
      color: var(--primary-foreground, #fff);
    }

    .rich-btn-primary:disabled {
      opacity: 1;
      background: color-mix(in srgb, var(--text) 18%, var(--bg) 82%);
      color: color-mix(in srgb, var(--text) 72%, var(--bg) 28%);
      border-color: color-mix(in srgb, var(--border) 85%, var(--text) 15%);
    }

    /* Select */
    .rich-select-wrapper {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .rich-select-label {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .rich-select {
      padding: 8px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font-size: 13px;
      font-family: var(--font);
      cursor: pointer;
      outline: none;
    }

    .rich-select:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
    }

    /* Input */
    .rich-input-wrapper {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .rich-input-label {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .rich-input {
      padding: 8px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font-size: 13px;
      font-family: var(--font);
      outline: none;
    }

    .rich-input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
    }

    .rich-input::placeholder {
      color: var(--text-secondary);
    }

    /* Carousel */
    .rich-carousel {
      position: relative;
      margin-top: 8px;
    }

    .rich-carousel-track {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      -ms-overflow-style: none;
      padding: 4px 0;
    }

    .rich-carousel-track::-webkit-scrollbar {
      display: none;
    }

    .rich-carousel-card {
      flex: 0 0 200px;
      scroll-snap-align: start;
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      background: var(--bg);
      transition: box-shadow 0.2s ease;
    }

    .rich-carousel-card:hover {
      box-shadow: 0 2px 12px var(--shadow);
    }

    .rich-carousel-image {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
    }

    .rich-carousel-body {
      padding: 10px 12px;
    }

    .rich-carousel-title {
      font-weight: 600;
      font-size: 13px;
      color: var(--text);
      margin-bottom: 2px;
    }

    .rich-carousel-subtitle {
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 6px;
    }

    .rich-carousel-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;
      box-shadow: 0 2px 8px var(--shadow);
      transition: background 0.15s ease;
    }

    .rich-carousel-nav:hover {
      background: var(--bg-secondary);
    }

    .rich-carousel-nav-left { left: -6px; }
    .rich-carousel-nav-right { right: -6px; }

    /* Quick replies */
    .rich-quick-replies {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .rich-quick-reply {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border: 1px solid rgba(99, 102, 241, 0.18);
      border-radius: 999px;
      background: rgba(99, 102, 241, 0.08);
      color: var(--primary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
    }

    .rich-quick-reply:hover:not(:disabled) {
      background: rgba(99, 102, 241, 0.14);
      border-color: rgba(99, 102, 241, 0.28);
      transform: translateY(-1px);
    }

    .rich-quick-reply:disabled,
    .rich-quick-reply-clicked {
      opacity: 0.5;
      cursor: default;
    }

    .rich-quick-reply-icon {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }

    /* List */
    .rich-list {
      margin-top: 8px;
      display: grid;
      gap: 10px;
    }

    .rich-list-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
    }

    .rich-list-items {
      display: grid;
      gap: 10px;
    }

    .rich-list-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 14px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: color-mix(in srgb, var(--bg) 92%, var(--bg-secondary) 8%);
      transition: box-shadow 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
    }

    .rich-list-item:hover {
      border-color: color-mix(in srgb, var(--border) 65%, var(--primary) 35%);
      box-shadow: 0 8px 20px var(--shadow);
      transform: translateY(-1px);
    }

    .rich-list-image {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      object-fit: cover;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    .rich-list-item-text {
      min-width: 0;
    }

    .rich-list-item-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
      margin-bottom: 3px;
    }

    .rich-list-item-subtitle {
      font-size: 12px;
      line-height: 1.5;
      color: var(--text-secondary);
    }

    /* Media */
    .rich-image,
    .rich-video,
    .rich-audio,
    .rich-file {
      margin-top: 8px;
    }

    .rich-image,
    .rich-video {
      display: grid;
      gap: 8px;
    }

    .rich-image-content,
    .rich-video-player {
      width: 100%;
      border-radius: 14px;
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--bg-secondary) 88%, black 12%);
      display: block;
    }

    .rich-audio-player {
      width: 100%;
      border-radius: 14px;
    }

    .rich-image-caption,
    .rich-video-caption,
    .rich-audio-caption {
      font-size: 12px;
      line-height: 1.5;
      color: var(--text-secondary);
    }

    .rich-image-blocked,
    .rich-video-blocked,
    .rich-audio-blocked,
    .rich-file-blocked {
      min-height: 88px;
      border: 1px dashed var(--border);
      border-radius: 14px;
      background: repeating-linear-gradient(
        -45deg,
        color-mix(in srgb, var(--bg-secondary) 84%, transparent),
        color-mix(in srgb, var(--bg-secondary) 84%, transparent) 12px,
        transparent 12px,
        transparent 24px
      );
    }

    /* File */
    .rich-file {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 14px 16px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: color-mix(in srgb, var(--bg) 90%, var(--bg-secondary) 10%);
    }

    .rich-file-info {
      display: grid;
      gap: 4px;
      min-width: 0;
    }

    .rich-file-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
      word-break: break-word;
    }

    .rich-file-size {
      font-size: 12px;
      color: var(--text-secondary);
    }

    .rich-file-download {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      min-width: 92px;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(99, 102, 241, 0.1);
      color: var(--primary);
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
      transition: background 0.15s ease, transform 0.15s ease;
    }

    .rich-file-download:hover {
      background: rgba(99, 102, 241, 0.16);
      transform: translateY(-1px);
    }

    /* KPI */
    .rich-kpi {
      margin-top: 8px;
      display: grid;
      gap: 6px;
      padding: 16px;
      border-radius: 16px;
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--primary) 8%, var(--bg) 92%),
        color-mix(in srgb, var(--bg-secondary) 94%, var(--bg) 6%)
      );
      border: 1px solid color-mix(in srgb, var(--border) 70%, var(--primary) 30%);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    .rich-kpi-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      object-fit: cover;
    }

    .rich-kpi-label {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--text-secondary);
    }

    .rich-kpi-value {
      font-size: 28px;
      line-height: 1.1;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: var(--text);
    }

    .rich-kpi-trend {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      width: fit-content;
      padding: 4px 8px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
    }

    .rich-kpi-trend-up {
      background: rgba(34, 197, 94, 0.12);
      color: #15803d;
    }

    .rich-kpi-trend-down {
      background: rgba(239, 68, 68, 0.12);
      color: #dc2626;
    }

    .rich-kpi-trend-flat {
      background: rgba(148, 163, 184, 0.16);
      color: var(--text-secondary);
    }

    /* Table */
    .rich-table {
      margin-top: 8px;
      display: grid;
      gap: 10px;
      overflow: hidden;
    }

    .rich-table-element {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      background: var(--bg);
      font-size: 12px;
    }

    .rich-table-th,
    .rich-table-td {
      padding: 10px 12px;
      border-bottom: 1px solid var(--border);
    }

    .rich-table-th {
      background: color-mix(in srgb, var(--bg-secondary) 85%, var(--primary) 15%);
      color: var(--text);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .rich-table-row:nth-child(even) .rich-table-td {
      background: color-mix(in srgb, var(--bg-secondary) 70%, transparent);
    }

    .rich-table-row:last-child .rich-table-td,
    .rich-table-element thead tr:last-child .rich-table-th {
      border-bottom: none;
    }

    .rich-table-toggle {
      justify-self: start;
      padding: 0;
      border: none;
      background: transparent;
      color: var(--primary);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .rich-table-toggle:hover {
      text-decoration: underline;
    }

    /* Chart */
    .rich-chart {
      margin-top: 8px;
      display: grid;
      gap: 10px;
      padding: 14px 16px;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: color-mix(in srgb, var(--bg) 90%, var(--bg-secondary) 10%);
    }

    .rich-chart-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
    }

    .rich-chart-svg {
      width: 100%;
      height: auto;
      color: var(--text-secondary);
      overflow: visible;
    }

    .rich-chart-loading,
    .rich-chart-error {
      padding: 18px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--bg-secondary) 80%, transparent);
      color: var(--text-secondary);
      font-size: 12px;
    }

    .rich-chart-error {
      color: #dc2626;
    }

    /* Form */
    .rich-form {
      margin-top: 8px;
      display: grid;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: color-mix(in srgb, var(--bg) 92%, var(--bg-secondary) 8%);
    }

    .rich-form-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text);
    }

    .rich-form-field {
      display: grid;
      gap: 6px;
    }

    .rich-form-submit {
      justify-self: start;
    }

    /* Progress */
    .rich-progress {
      margin-top: 8px;
    }

    .rich-progress-bar {
      display: grid;
      gap: 8px;
    }

    .rich-progress-label,
    .rich-progress-value {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .rich-progress-track {
      height: 10px;
      border-radius: 999px;
      overflow: hidden;
      background: color-mix(in srgb, var(--bg-secondary) 82%, transparent);
      border: 1px solid color-mix(in srgb, var(--border) 88%, transparent);
    }

    .rich-progress-fill {
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, var(--primary), color-mix(in srgb, var(--primary) 70%, white 30%));
    }

    .rich-progress-circle {
      display: inline-grid;
      gap: 8px;
      justify-items: center;
    }

    .rich-progress-svg {
      width: 92px;
      height: 92px;
    }

    .rich-progress-circle-bg {
      stroke: color-mix(in srgb, var(--border) 76%, transparent);
    }

    .rich-progress-circle-fill {
      stroke: var(--primary);
    }

    .rich-progress-circle-text {
      fill: var(--text);
      font-weight: 700;
    }

    /* Feedback */
    .rich-feedback {
      margin-top: 8px;
      display: grid;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: color-mix(in srgb, var(--bg) 92%, var(--bg-secondary) 8%);
      box-sizing: border-box;
      max-width: 100%;
    }

    .rich-feedback-prompt {
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
    }

    .rich-feedback-options {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    /* ABLP-4616: the emoji CSAT scale. Five faces and their captions have to
       sit on ONE line inside a chat bubble — a caption that wraps reads as two
       separate choices — so the row does not wrap, the captions do not wrap,
       and the buttons share the width evenly however narrow the bubble is. */
    .rich-feedback-emoji-options {
      flex-wrap: nowrap;
      gap: 4px;
      align-items: stretch;
    }

    .rich-feedback-emoji {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 6px 2px;
      height: auto;
    }

    .rich-feedback-emoji-glyph {
      font-size: 20px;
      line-height: 1.1;
    }

    .rich-feedback-emoji-label {
      font-size: 10px;
      line-height: 1.2;
      white-space: nowrap;
      opacity: 0.75;
    }

    .rich-feedback-option {
      min-width: 38px;
      min-height: 38px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--bg);
      color: var(--text);
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }

    .rich-feedback-option:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--border) 60%, var(--primary) 40%);
      transform: translateY(-1px);
    }

    .rich-feedback-option:disabled {
      cursor: default;
      opacity: 0.65;
    }

    .rich-feedback-star {
      font-size: 18px;
      color: color-mix(in srgb, var(--text) 45%, var(--border) 55%);
    }

    .rich-feedback-scale {
      min-width: 34px;
      font-size: 12px;
      font-weight: 600;
    }

    /* NPS-style scale renders as a compact colour bar (0-10). */
    .rich-feedback-nps {
      gap: 4px;
    }

    .rich-feedback-nps-detractor {
      color: #b91c1c;
      border-color: color-mix(in srgb, #ef4444 45%, var(--border));
      background: color-mix(in srgb, #ef4444 10%, var(--bg));
    }

    .rich-feedback-nps-passive {
      color: #b45309;
      border-color: color-mix(in srgb, #f59e0b 50%, var(--border));
      background: color-mix(in srgb, #f59e0b 12%, var(--bg));
    }

    .rich-feedback-nps-promoter {
      color: #15803d;
      border-color: color-mix(in srgb, #22c55e 45%, var(--border));
      background: color-mix(in srgb, #22c55e 10%, var(--bg));
    }

    .rich-feedback-nps-detractor:hover:not(:disabled) {
      background: color-mix(in srgb, #ef4444 22%, var(--bg));
    }

    .rich-feedback-nps-passive:hover:not(:disabled) {
      background: color-mix(in srgb, #f59e0b 24%, var(--bg));
    }

    .rich-feedback-nps-promoter:hover:not(:disabled) {
      background: color-mix(in srgb, #22c55e 22%, var(--bg));
    }

    /* Selected NPS segment fills solid with its bucket colour. */
    .rich-feedback-scale.rich-feedback-nps-detractor.rich-feedback-selected {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
      box-shadow: none;
    }

    .rich-feedback-scale.rich-feedback-nps-passive.rich-feedback-selected {
      background: #f59e0b;
      color: #fff;
      border-color: #f59e0b;
      box-shadow: none;
    }

    .rich-feedback-scale.rich-feedback-nps-promoter.rich-feedback-selected {
      background: #22c55e;
      color: #fff;
      border-color: #22c55e;
      box-shadow: none;
    }

    .rich-feedback-selected {
      border-color: color-mix(in srgb, var(--primary) 60%, transparent);
      background: color-mix(in srgb, var(--primary) 14%, var(--bg) 86%);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .rich-feedback-star.rich-feedback-selected {
      color: #f59e0b;
    }

    /* Size to content instead of stretching the full grid width. */
    .rich-feedback-submit {
      justify-self: start;
      /* A submit label is authored copy and the DSL sets no length limit, so a
         long one would stretch the button past the card. Truncate rather than
         overflow: the label is a verb, and its first words carry it. */
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Match the Skip button (.rich-btn): primary-coloured outline at rest, then
       a solid primary fill on hover — so Send and the star/scale Submit read and
       react identically to Skip. */
    .rich-feedback-submit,
    .rich-feedback-send {
      background: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
    }

    .rich-feedback-submit:hover:not(:disabled),
    .rich-feedback-send:hover:not(:disabled) {
      background: var(--primary);
      color: var(--primary-foreground, #fff);
      border-color: var(--primary);
    }

    .rich-feedback-comment {
      display: grid;
      gap: 8px;
    }

    .rich-feedback-comment-prompt {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .rich-feedback-comment-input {
      width: 100%;
      min-height: 72px;
      box-sizing: border-box;
      resize: vertical;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font);
      font-size: 13px;
      line-height: 1.4;
    }

    .rich-feedback-comment-input::placeholder {
      color: var(--text-secondary);
    }

    .rich-feedback-comment-input:focus {
      outline: none;
      border-color: color-mix(in srgb, var(--primary) 55%, var(--border) 45%);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
    }

    /* ── Follow-up (ABLP-4001) ──────────────────────────────────────────
       Mirrors the comment box deliberately. Without these rules the follow-up
       rendered as an unstyled browser textarea: a white box on a themed chat,
       with its text colour inherited from the widget — dark text on dark, or
       invisible entirely. Every colour here comes from the same theme variables
       the rest of the card uses, so the follow-up matches whatever the host
       has configured instead of fighting it. */
    .rich-feedback-followup {
      display: grid;
      gap: 8px;
    }

    .rich-feedback-followup-prompt {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .rich-feedback-followup-options {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .rich-feedback-followup-option {
      min-width: 38px;
      min-height: 38px;
      padding: 0 10px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font);
      font-size: 13px;
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }

    .rich-feedback-followup-option:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--border) 60%, var(--primary) 40%);
      transform: translateY(-1px);
    }

    .rich-feedback-followup-option:disabled {
      cursor: default;
      opacity: 0.6;
    }

    .rich-feedback-followup-option.rich-feedback-selected {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }

    /* ABLP-5300: a star follow-up on an emoji survey draws the survey's faces,
       stacked glyph over label like the primary control. A two-class selector so
       the column layout and padding win over the base option's single-line
       padding defined above. */
    .rich-feedback-followup-option.rich-feedback-emoji {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 6px 2px;
      height: auto;
    }

    .rich-feedback-followup-input {
      width: 100%;
      min-height: 72px;
      box-sizing: border-box;
      resize: vertical;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font);
      font-size: 13px;
      line-height: 1.4;
    }

    .rich-feedback-followup-input::placeholder {
      color: var(--text-secondary);
    }

    .rich-feedback-followup-input:focus {
      outline: none;
      border-color: color-mix(in srgb, var(--primary) 55%, var(--border) 45%);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
    }

    .rich-feedback-comment-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: flex-end;
    }

    .rich-feedback-status {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      /* The thank-you and error messages are authored copy too. They may wrap,
         but an unbroken run of characters must not widen the card. */
      max-width: 100%;
      overflow-wrap: anywhere;
    }

    .rich-feedback-status-error {
      color: #dc2626;
    }

    /* ABLP-4616: the answer window closed. The whole card reads as spent, and
       the status line states why, so an expired survey is unmistakably done
       rather than looking like a transient error the reader should retry. */
    .rich-feedback-expired .rich-feedback-prompt,
    .rich-feedback-expired .rich-feedback-options,
    .rich-feedback-expired .rich-feedback-comment,
    .rich-feedback-expired .rich-feedback-submit {
      opacity: 0.5;
    }

    .rich-feedback-status-expired {
      color: var(--text-secondary);
    }

    /* Per-message feedback controls — rendered OUTSIDE the bubble, below it. */
    .message-feedback {
      align-self: flex-start;
      margin: -2px 16px 2px;
      max-width: calc(100% - 32px);
    }

    /* Outlined icon buttons, left-aligned under the message bubble. */
    .message-feedback-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-start;
    }

    .message-feedback-btn {
      font: inherit;
      font-size: 15px;
      line-height: 1;
      width: 40px;
      height: 34px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      border-radius: 10px;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--border);
      cursor: pointer;
      opacity: 0.9;
      transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.3, 1.4), opacity 0.15s ease,
        background 0.15s ease, border-color 0.15s ease;
    }

    .message-feedback-btn:hover:not(:disabled) {
      opacity: 1;
      transform: translateY(-1px);
      border-color: color-mix(in srgb, var(--primary) 45%, var(--border));
      background: color-mix(in srgb, var(--primary) 8%, var(--bg));
    }

    .message-feedback-btn:active:not(:disabled) {
      transform: scale(0.94);
    }

    .message-feedback-btn:disabled {
      cursor: default;
    }

    @keyframes message-feedback-pop {
      0% {
        transform: scale(1);
      }
      45% {
        transform: scale(1.35);
      }
      100% {
        transform: scale(1);
      }
    }

    .message-feedback-up {
      opacity: 1;
      background: rgba(34, 197, 94, 0.16);
      border-color: rgba(34, 197, 94, 0.6);
      animation: message-feedback-pop 0.32s ease;
    }

    .message-feedback-down {
      opacity: 1;
      background: rgba(239, 68, 68, 0.16);
      border-color: rgba(239, 68, 68, 0.6);
      animation: message-feedback-pop 0.32s ease;
    }

    .message-feedback-sent {
      opacity: 1;
    }

    .message-feedback-status {
      font-size: 11.5px;
      color: var(--text-secondary);
      margin-left: 4px;
    }

    .message-feedback-error {
      color: #ef4444;
    }

    .message-feedback-comment {
      margin-top: 8px;
      background: color-mix(in srgb, var(--bg-secondary) 85%, transparent);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px;
    }

    .message-feedback-comment-input {
      width: 100%;
      resize: vertical;
      min-height: 44px;
      max-height: 160px;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 6px 8px;
      font: inherit;
      font-size: 13px;
      outline: none;
    }

    .message-feedback-comment-input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 18%, transparent);
    }

    .message-feedback-comment-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 6px;
    }

    .message-feedback-counter {
      flex: 1;
      font-size: 11px;
      color: var(--text-secondary);
    }

    .message-feedback-ghost-btn,
    .message-feedback-primary-btn {
      border-radius: 8px;
      padding: 6px 10px;
      cursor: pointer;
      font: inherit;
      font-size: 12px;
    }

    .message-feedback-ghost-btn {
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-secondary);
    }

    .message-feedback-primary-btn {
      border: 1px solid var(--primary);
      background: var(--primary);
      color: var(--primary-foreground, #fff);
      font-weight: 600;
    }

    /* Rich message wrapper — override default message constraints */
    .message.rich {
      max-width: 95%;
    }

`,G={chat:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',sparkle:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"/><path d="M18 15l.9 3.1L22 19l-3.1.9L18 23l-.9-3.1L14 19l3.1-.9L18 15z"/><path d="M5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7L5 14z"/></svg>',smile:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',help:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.8 1c-.6 1.1-1.9 1.5-2.5 2.4-.3.4-.4.8-.4 1.6"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',star:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>',send:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',attach:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',mic:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>',micOff:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',phone:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',phoneOff:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',maximize:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',restore:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 3 9 9 3 9"/><polyline points="15 21 15 15 21 15"/><line x1="9" y1="9" x2="3" y2="3"/><line x1="15" y1="15" x2="21" y2="21"/></svg>',minimize:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>',close:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'},Wa="Agent Assistant",Va="Hi there 👋 Ask me anything about your account or our products.";function Rm(t){const e=t.trim(),n=/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/([^/]+)\/(.+)$/i.exec(e);if(n){const[,i,s,r,o]=n;return`https://raw.githubusercontent.com/${i}/${s}/${r}/${o}`}return e}function Ga(t){return typeof t=="string"&&t.trim().length>0?Rm(t):null}function Bt(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ka(t,e,n=""){return t?`${n?`<span class="${e}-fallback" data-theme-image-fallback hidden>${n}</span>`:""}<img data-theme-image class="${e}" src="${Bt(t)}" alt="" loading="lazy" decoding="async" />`:""}const Ya={chat:G.chat,sparkle:G.sparkle,smile:G.smile,help:G.help,star:G.star};function Xa(t){return t==="icon"||t==="icon-label"||t==="text"?t:"icon"}function Nm(t){return typeof t=="string"&&t in Ya?t:null}function Lm(t){return typeof t.launcherLabel=="string"&&t.launcherLabel.trim().length>0?t.launcherLabel.trim():"Chat with us"}function Ja(t,e){return t.launcherWelcomeEnabled!==!1&&e.trim().length>0}function Qa(t,e){const n=tc(t).toUpperCase();return`
    <div class="launcher-welcome" role="status">
      <button class="launcher-welcome-close" type="button" aria-label="Dismiss launcher welcome">
        ${G.close}
      </button>
      <div class="launcher-welcome-title">${Bt(n)}</div>
      <div class="launcher-welcome-body">${e}</div>
    </div>
  `}function Za(t){return Xa(t.launcherVariant)}function ec(t,e=G.chat){const n=Xa(t.launcherVariant),i=Nm(t.launcherIcon),r=`<span class="launcher-icon" aria-hidden="true">${i===null?Ka(Ga(t.logoUrl),"launcher-logo",e)||e:Ya[i]}</span>`,o=`<span class="launcher-label">${Bt(Lm(t))}</span>`;return n==="text"?o:n==="icon-label"?`${r}${o}`:r}function tc(t){return typeof t.assistantName=="string"&&t.assistantName.trim().length>0?t.assistantName.trim():Wa}function Dm(t){return(Array.from(t.trim()).find(n=>/[\p{L}\p{N}]/u.test(n))??Wa[0]).toUpperCase()}function Kn(t,e=tc(t),n){const i=Bt(Dm(e)),s=Ka(Ga(t.logoUrl),"header-logo",i),r=typeof n=="string"&&n.trim().length>0?`<span class="header-status">${Bt(n.trim())}</span>`:"";return`
    <div class="header-brand">
      <span class="header-avatar">
        ${s||`<span class="header-logo-fallback">${i}</span>`}
      </span>
      <span class="header-copy">
        <span class="header-title">${Bt(e)}</span>
        ${r}
      </span>
    </div>
  `}function nc(t){const e=n=>{n.hidden=!0;const i=n.previousElementSibling;i instanceof HTMLElement&&i.hasAttribute("data-theme-image-fallback")&&(i.hidden=!1)};t.querySelectorAll("img[data-theme-image]").forEach(n=>{n.addEventListener("error",()=>e(n),{once:!0}),n.complete&&n.naturalWidth===0&&e(n)})}const ls={s:44,m:56,l:68},ds={s:132,m:152,l:176},Yn={xs:4,s:8,m:12,l:16,xl:20},us={compact:{messagesPaddingY:16,messageGap:10,bubblePaddingY:9,bubblePaddingX:13,composerMargin:14,composerPaddingY:8,composerPaddingX:14},comfortable:{messagesPaddingY:20,messageGap:14,bubblePaddingY:11,bubblePaddingX:15,composerMargin:16,composerPaddingY:10,composerPaddingX:16},spacious:{messagesPaddingY:24,messageGap:18,bubblePaddingY:13,bubblePaddingX:18,composerMargin:18,composerPaddingY:12,composerPaddingX:18}};function mn(t,e,n,i){return typeof t!="number"||!Number.isFinite(t)?e:Math.min(i,Math.max(n,t))}function Pm(t,e){const n=`${e}px`;return{"bottom-right":`bottom: ${n}; right: ${n};`,"bottom-left":`bottom: ${n}; left: ${n};`,"top-right":`top: ${n}; right: ${n};`,"top-left":`top: ${n}; left: ${n};`}[t]}function zm(t){return typeof t=="string"&&t in ls?ls[t]:ls.m}function Om(t){return typeof t=="string"&&t in ds?ds[t]:ds.m}function $m(t,e,n){return t==="circle"?999:t==="rounded"?Math.round(n*.28):t==="square"?Math.max(6,Math.round(n*.12)):mn(e,n/2,0,999)}function Um(t){if(typeof t=="number"&&Number.isFinite(t))return mn(t,Yn.m,0,40);if(typeof t=="string"){const e=t.trim().toLowerCase();if(e in Yn)return Yn[e]}return Yn.m}function Fm(t){const e=typeof t=="string"?t.trim().toLowerCase():"";return e in us?us[e]:us.compact}function jm(t){return t.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n|\r|\f/g,"")}function hs(t,e){const n=Ei(t),i=n.darkMode||!1,s=n.primaryColor||"#6366f1",r=n.primaryHoverColor||rc(s,-10),o=n.primaryForegroundColor&&wr(n.primaryForegroundColor)||fn(s),a=n.headerBackgroundColor||s,c=a,l=rc(c,-10),u=fn(c),h=n.headerTextColor||fn(a),g=n.textColor||(i?"#f9fafb":"#1f2937"),S=n.textMutedColor||(i?"#9ca3af":"#6b7280"),k=n.backgroundColor||(i?"#1f2937":"#ffffff"),D=typeof n.backgroundImage=="string"&&n.backgroundImage.trim().length>0?`url("${jm(n.backgroundImage.trim())}")`:"none",_=n.surfaceColor||(i?"#374151":"#f3f4f6"),P=n.borderColor||(i?"#4b5563":"#e5e7eb"),U=n.userBubbleColor||s,K=n.userBubbleTextColor||"#ffffff",ie=n.assistantBubbleColor||_,Q=n.assistantBubbleTextColor||g,q=n.composeBarBackgroundColor||k,b=n.composeBarTextColor||g,T=n.composeBarPlaceholderColor||S,C=mn(n.borderRadius,16,0,40),A=Um(n.messageBubbleRadius),z=Math.max(2,A-6),ee=C+8,Z=C+6,Te=Math.max(8,C),Ae=Fm(n.density),qt=mn(n.baseFontSize,14,10,24),H=zm(n.launcherSize),Ue=$m(n.launcherShape,n.launcherRadius,H),me=Om(n.launcherSize),Le=n.launcherBackgroundColor||s,p=n.launcherIconColor||fn(Le),x=mn(n.offset,20,0,96),M=n.fontFamily||'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';return`
    :host {
      --primary: ${s};
      --primary-hover: ${r};
      --primary-foreground: ${o};
      --send-bg: ${c};
      --send-hover: ${l};
      --send-fg: ${u};
      --chat-bubble-radius: ${A}px;
      --chat-bubble-tail-radius: ${z}px;
      --header-bg: ${a};
      --header-text: ${h};
      --text: ${g};
      --text-secondary: ${S};
      --bg: ${k};
      --bg-image: ${D};
      --bg-secondary: ${_};
      --border: ${P};
      --user-bubble: ${U};
      --user-bubble-text: ${K};
      --assistant-bubble: ${ie};
      --assistant-bubble-text: ${Q};
      --compose-bg: ${q};
      --compose-text: ${b};
      --compose-placeholder: ${T};
      --shadow: ${i?"rgba(0,0,0,0.4)":"rgba(0,0,0,0.1)"};
      --radius: ${C}px;
      --widget-radius: ${ee}px;
      --font-size: ${qt}px;
      --font: ${M};
      --launcher-size: ${H}px;
      --launcher-radius: ${Ue}px;
      --launcher-text-min-width: ${me}px;
      --launcher-bg: ${Le};
      --launcher-icon-color: ${p};
      --launcher-welcome-bg: ${_};
      --launcher-welcome-text: ${g};
      --launcher-welcome-muted: ${S};
      --launcher-welcome-border: ${P};
      --composer-radius: ${Z}px;
      --send-radius: ${Te}px;
      --messages-padding-y: ${Ae.messagesPaddingY}px;
      --message-gap: ${Ae.messageGap}px;
      --bubble-padding-y: ${Ae.bubblePaddingY}px;
      --bubble-padding-x: ${Ae.bubblePaddingX}px;
      --composer-margin: ${Ae.composerMargin}px;
      --composer-padding-y: ${Ae.composerPaddingY}px;
      --composer-padding-x: ${Ae.composerPaddingX}px;
      
      position: fixed;
      ${Pm(e,x)}
      z-index: 999999;
      font-family: var(--font);
      font-size: var(--font-size);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Launcher button */
    .launcher-stack {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
      width: max-content;
      max-width: min(360px, calc(100vw - 32px));
    }

    :host([position='bottom-left']) .launcher-stack,
    :host([position='top-left']) .launcher-stack {
      align-items: flex-start;
    }

    :host([position='top-right']) .launcher-stack,
    :host([position='top-left']) .launcher-stack {
      flex-direction: column-reverse;
    }

    .launcher-welcome {
      position: relative;
      width: min(340px, calc(100vw - 32px));
      padding: 16px 18px 18px;
      border: 1px solid var(--launcher-welcome-border);
      border-radius: 18px;
      background: var(--launcher-welcome-bg);
      color: var(--launcher-welcome-text);
      box-shadow: 0 14px 34px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.08);
    }

    .launcher-welcome-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 22px;
      height: 22px;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: var(--launcher-welcome-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .launcher-welcome-close:hover {
      background: var(--bg-secondary);
      color: var(--launcher-welcome-text);
    }

    .launcher-welcome-close svg {
      width: 15px;
      height: 15px;
    }

    .launcher-welcome-title {
      margin-right: 26px;
      color: var(--launcher-welcome-muted);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
    }

    .launcher-welcome-body {
      margin-top: 8px;
      color: var(--launcher-welcome-text);
      font-size: calc(var(--font-size) + 1px);
      line-height: 1.45;
    }

    .launcher {
      width: var(--launcher-size);
      height: var(--launcher-size);
      min-width: var(--launcher-size);
      padding: 0;
      border-radius: var(--launcher-radius);
      background: var(--launcher-bg);
      color: var(--launcher-icon-color);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08);
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), 
                  box-shadow 0.3s ease,
                  background 0.2s ease;
    }

    .launcher:hover {
      transform: scale(1.08);
      background: var(--launcher-bg);
      box-shadow: 0 6px 28px var(--shadow);
    }

    .launcher:active {
      transform: scale(0.95);
    }

    .launcher[data-launcher-variant='icon-label'],
    .launcher[data-launcher-variant='text'] {
      width: auto;
      min-width: var(--launcher-text-min-width);
      padding: 0 28px;
    }

    .launcher-icon {
      width: calc(var(--launcher-size) * 0.42);
      height: calc(var(--launcher-size) * 0.42);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: currentColor;
      flex: 0 0 auto;
    }

    .launcher-icon svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .launcher-label {
      color: currentColor;
      font-size: calc(var(--font-size) + 1px);
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
    }

    .launcher-logo {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      pointer-events: none;
    }

    .launcher-logo-fallback {
      display: contents;
    }

    .panel-launcher {
      position: absolute;
      right: 0;
      bottom: 0;
      z-index: 2;
    }

    :host([position='bottom-left']) .panel-launcher,
    :host([position='top-left']) .panel-launcher {
      left: 0;
      right: auto;
    }

    :host([position='top-right']) .panel-launcher,
    :host([position='top-left']) .panel-launcher {
      top: 0;
      bottom: auto;
    }

    /* Widget container */
    .widget-container {
      width: 380px;
      height: 580px;
      max-height: calc(100vh - 40px);
      background: var(--bg);
      background-image: var(--bg-image);
      background-position: center;
      background-size: cover;
      border-radius: var(--widget-radius);
      box-shadow: 0 24px 60px rgba(0,0,0,0.18), 0 2px 10px rgba(0,0,0,0.08), 0 0 0 0.5px rgba(0,0,0,0.06);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
    }

    .widget-container.opening {
      animation: slideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .widget-container.connecting :is(.messages, .input-area, .mode-toggle, .voice-panel, .live-session-layout, .join-prompt) {
      opacity: 0.62;
      filter: grayscale(0.2);
    }

    .widget-container.with-panel-launcher {
      margin-bottom: calc(var(--launcher-size) + 10px);
    }

    :host([position='top-right']) .widget-container.with-panel-launcher,
    :host([position='top-left']) .widget-container.with-panel-launcher {
      margin-top: calc(var(--launcher-size) + 10px);
      margin-bottom: 0;
    }

    .widget-container.maximized {
      width: min(460px, calc(100vw - 40px));
      height: min(680px, calc(100vh - var(--launcher-size) - 50px));
    }

    .resize-handle {
      position: absolute;
      width: 36px;
      height: 36px;
      z-index: 20;
      color: var(--primary-color);
      opacity: 0.96;
      touch-action: none;
      transition:
        opacity 160ms ease,
        color 160ms ease;
    }

    .resize-hit-area {
      position: absolute;
      z-index: 19;
      touch-action: none;
      background: transparent;
    }

    .resize-handle-grip {
      position: absolute;
      pointer-events: none;
      border-right: 2px solid currentColor;
      border-bottom: 2px solid currentColor;
      border-bottom-right-radius: 2px;
      filter: drop-shadow(0 1px 1px rgba(15, 23, 42, 0.65));
    }

    .resize-handle-top-left,
    .resize-handle-top-right {
      color: var(--header-text);
    }

    .resize-handle-grip-outer {
      right: 14px;
      bottom: 14px;
      width: 12px;
      height: 12px;
    }

    .resize-handle-grip-inner {
      right: 19px;
      bottom: 19px;
      width: 7px;
      height: 7px;
      opacity: 0.78;
    }

    .widget-container:hover .resize-handle,
    .widget-container.resizing .resize-handle,
    .resize-handle:hover {
      opacity: 1;
    }

    .widget-container.resizing {
      user-select: none;
      box-shadow:
        0 18px 50px rgba(0, 0, 0, 0.18),
        0 0 0 2px color-mix(in srgb, var(--primary-color) 55%, transparent);
    }

    .resize-handle-bottom-right {
      right: -10px;
      bottom: -10px;
      cursor: nwse-resize;
    }

    .resize-handle-bottom-left {
      left: -10px;
      bottom: -10px;
      cursor: nesw-resize;
      transform: scaleX(-1);
    }

    .resize-handle-top-right {
      right: -10px;
      top: -10px;
      cursor: nesw-resize;
      transform: scaleY(-1);
    }

    .resize-handle-top-left {
      left: -10px;
      top: -10px;
      cursor: nwse-resize;
      transform: scale(-1);
    }

    .resize-hit-area-bottom-right {
      right: -10px;
      bottom: -10px;
      width: 56px;
      height: 56px;
      cursor: nwse-resize;
    }

    .resize-hit-area-bottom-left {
      left: -10px;
      bottom: -10px;
      width: 56px;
      height: 56px;
      cursor: nesw-resize;
    }

    .resize-hit-area-top-right {
      right: -10px;
      top: -10px;
      width: 56px;
      height: 56px;
      cursor: nesw-resize;
    }

    .resize-hit-area-top-left {
      left: -10px;
      top: -10px;
      width: 56px;
      height: 56px;
      cursor: nwse-resize;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* Header */
    .header {
      padding: 14px 16px;
      background: var(--header-bg);
      color: var(--header-text);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      border-top-left-radius: var(--widget-radius);
      border-top-right-radius: var(--widget-radius);
    }

    .header-brand {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .header-avatar {
      width: 28px;
      height: 28px;
      flex: 0 0 28px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: color-mix(in srgb, var(--header-text) 18%, transparent);
      color: var(--header-text);
      font-size: 12px;
      font-weight: 600;
    }

    .header-copy {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .header-logo {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }

    .header-logo-fallback {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }

    .header-title {
      min-width: 0;
      font-weight: 600;
      font-size: 14px;
      line-height: 17px;
      letter-spacing: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .header-status {
      min-width: 0;
      color: color-mix(in srgb, var(--header-text) 82%, transparent);
      font-size: 11px;
      font-weight: 500;
      line-height: 13px;
      letter-spacing: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 2px;
      flex: 0 0 auto;
      opacity: 0.8;
    }

    .header-btn {
      width: 22px;
      height: 22px;
      border-radius: 4px;
      background: transparent;
      border: none;
      color: var(--header-text);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease, opacity 0.2s ease;
    }

    .header-btn:hover {
      background: color-mix(in srgb, var(--header-text) 14%, transparent);
      opacity: 1;
    }

    .header-btn svg {
      width: 14px;
      height: 14px;
    }

    /* Messages area */
    .messages {
      flex: 1;
      min-width: 0;
      max-width: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      padding: var(--messages-padding-y) 0;
      display: flex;
      flex-direction: column;
      gap: var(--message-gap);
      scroll-behavior: smooth;
    }

    .message {
      box-sizing: border-box;
      min-width: 0;
      max-width: 80%;
      padding: var(--bubble-padding-y) var(--bubble-padding-x);
      border-radius: var(--chat-bubble-radius);
      font-size: var(--font-size);
      line-height: 1.4;
      overflow-wrap: break-word;
      word-break: break-word;
      overflow: visible;
      white-space: pre-wrap;
      animation: messageIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .message-markdown {
      white-space: normal;
      overflow-wrap: anywhere;
    }

    .message.message-markdown {
      max-width: calc(100% - 32px);
    }

    .message-markdown:not(.rich-text) :where(p, ul, ol, blockquote, pre, table) {
      margin-block: 0;
    }

    .message-markdown:not(.rich-text) :where(p + p, p + ul, p + ol, ul + p, ol + p, ul + ul, ul + ol, ol + ul, ol + ol, blockquote + p, p + blockquote) {
      margin-block-start: 0.5em;
    }

    .message-markdown:not(.rich-text) :where(ul, ol) {
      box-sizing: border-box;
      max-width: 100%;
      margin-inline: 0;
      margin-inline-start: 0.75em;
      list-style-position: outside;
    }

    .message-markdown:not(.rich-text) :where(li) {
      margin-block: 0.25em;
      padding-inline-start: 0.15em;
    }

    .message-markdown:not(.rich-text) :where(ul) {
      padding-inline-start: 1.75em;
    }

    .message-markdown:not(.rich-text) :where(ol) {
      padding-inline-start: 2em;
    }

    .message-markdown:not(.rich-text) :where(li > ul, li > ol) {
      margin-block-start: 0.25em;
      margin-block-end: 0;
    }

    @keyframes messageIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .message.user {
      align-self: flex-end;
      margin-left: 16px;
      margin-right: 16px;
      background: var(--user-bubble);
      color: var(--user-bubble-text);
      border-bottom-right-radius: var(--chat-bubble-tail-radius);
    }

    .message.has-attachments {
      min-width: min(260px, calc(100% - 32px));
    }

    .message.has-attachments .attachment-message-text {
      white-space: pre-wrap;
    }

    .user-attachment-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 8px;
      min-width: min(260px, 100%);
    }

    .user-attachment-card {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(255, 255, 255, 0.16);
      color: inherit;
      min-width: 0;
    }

    .user-attachment-card.disabled {
      opacity: 0.72;
    }

    .user-attachment-card.interactive {
      width: 100%;
      cursor: pointer;
      text-align: left;
      font: inherit;
      text-decoration: none;
    }

    button.user-attachment-card {
      appearance: none;
    }

    .user-attachment-icon {
      flex: 0 0 auto;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.22);
    }

    .user-attachment-details {
      min-width: 0;
      flex: 1 1 auto;
    }

    .user-attachment-name,
    .user-attachment-meta {
      display: block;
    }

    .user-attachment-name {
      font-weight: 600;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    .user-attachment-meta {
      margin-top: 2px;
      font-size: 12px;
      line-height: 1.3;
      opacity: 0.82;
    }

    .message.assistant {
      align-self: flex-start;
      margin-left: 16px;
      margin-right: 16px;
      background: var(--assistant-bubble);
      color: var(--assistant-bubble-text);
      border-bottom-left-radius: var(--chat-bubble-tail-radius);
    }

    .message-timestamp {
      display: block;
      width: fit-content;
      max-width: calc(100% - 32px);
      padding: 0 4px;
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 400;
      line-height: 1.3;
      white-space: nowrap;
    }

    .message-timestamp.below {
      margin-top: calc(4px - var(--message-gap));
    }

    .message-timestamp.above {
      margin-bottom: calc(4px - var(--message-gap));
    }

    .message-timestamp.interaction {
      opacity: 0;
      transition: opacity 150ms ease;
    }

    .message-timestamp.interaction.is-visible,
    .message-timestamp.interaction:focus-visible {
      opacity: 1;
    }

    .message-timestamp.user {
      align-self: flex-end;
      margin-left: 16px;
      margin-right: 16px;
    }

    .message-timestamp.assistant {
      align-self: flex-start;
      margin-left: 16px;
      margin-right: 16px;
    }

    .message.agent-transfer-form {
      box-sizing: border-box;
      width: calc(100% - 32px);
      max-width: min(720px, calc(100% - 32px));
      padding: 12px;
      white-space: normal;
    }

    .agent-transfer-form-text {
      margin-bottom: 10px;
      overflow-wrap: anywhere;
    }

    .agent-transfer-form-link-row {
      margin-bottom: 10px;
      font-size: 12px;
      line-height: 1.4;
      color: var(--text-secondary);
      overflow-wrap: anywhere;
    }

    .agent-transfer-form-link-row-standalone {
      margin-bottom: 0;
    }

    .agent-transfer-form-link {
      color: var(--primary);
      text-decoration: underline;
      overflow-wrap: anywhere;
    }

    .agent-transfer-form-frame {
      width: 100%;
      height: clamp(360px, 62vh, 640px);
      overflow: hidden;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg-secondary);
    }

    .agent-transfer-form-frame iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
      background: var(--bg-secondary);
    }

    .message.system {
      align-self: center;
      background: transparent;
      color: var(--text-secondary);
      font-size: 13px;
    }

    .message.system.handoff-message {
      align-self: center;
      width: min(92%, 420px);
      max-width: 420px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 13px;
    }

    .handoff-message-card {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 13px;
      border: 1px solid var(--border);
      border-left: 3px solid var(--primary);
      border-radius: 12px;
      background: var(--bg-secondary);
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }

    .handoff-message-icon {
      display: inline-flex;
      flex: 0 0 auto;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 999px;
      background: var(--primary);
      color: var(--primary-foreground);
    }

    .handoff-message-icon svg {
      width: 17px;
      height: 17px;
    }

    .handoff-message-content {
      min-width: 0;
    }

    .handoff-message-label {
      color: var(--text-primary);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    .handoff-message-route {
      margin-top: 2px;
      overflow: hidden;
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 500;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .handoff-message-detail {
      margin-top: 2px;
      color: var(--text-tertiary);
      font-size: 11px;
    }

    /* Typing indicator */
    .typing-indicator {
      display: flex;
      gap: 4px;
      margin-left: 16px;
      padding: var(--bubble-padding-y) var(--bubble-padding-x);
      background: var(--bg-secondary);
      border-radius: var(--chat-bubble-radius);
      border-bottom-left-radius: var(--chat-bubble-tail-radius);
      width: fit-content;
    }

    .typing-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-secondary);
      animation: typingBounce 1.4s infinite;
    }

    .typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .typing-dot:nth-child(3) { animation-delay: 0.4s; }

    @keyframes typingBounce {
      0%, 60%, 100% { transform: translateY(0); }
      30% { transform: translateY(-6px); }
    }

    .status-indicator {
      align-self: flex-start;
      margin-left: 16px;
      width: fit-content;
      max-width: 80%;
      padding: var(--bubble-padding-y) var(--bubble-padding-x);
      border-radius: var(--chat-bubble-radius);
      border-bottom-left-radius: var(--chat-bubble-tail-radius);
      background: var(--bg-secondary);
      color: var(--text-secondary);
      font-size: 13px;
      line-height: 1.4;
    }

    /* Input area */
    .composer-shell {
      margin: auto var(--composer-margin) var(--composer-margin);
    }

    .composer-shell .input-area {
      margin: 0;
    }

    .input-area {
      margin: auto var(--composer-margin) var(--composer-margin);
      padding: var(--composer-padding-y) var(--composer-padding-x);
      border: 1px solid var(--border);
      border-radius: var(--composer-radius);
      display: flex;
      gap: 8px;
      align-items: center;
      background: var(--compose-bg);
    }

    .input-area.dragging-attachments {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 16%, transparent);
    }

    .attachment-input {
      display: none;
    }

    .attach-btn {
      width: 30px;
      height: 30px;
      flex: 0 0 30px;
      border: none;
      border-radius: var(--send-radius);
      background: transparent;
      color: var(--text-secondary);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease, background 0.2s ease, opacity 0.2s ease;
    }

    .attach-btn:hover:not(:disabled) {
      color: var(--primary);
      background: var(--bg-secondary);
    }

    .attach-btn svg {
      width: 16px;
      height: 16px;
    }

    .attach-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .pending-attachments {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-top: 6px;
      min-height: 22px;
      font-size: 12px;
      color: var(--text-secondary);
    }

    .pending-attachment-chip {
      max-width: 180px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 3px 8px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--bg-secondary);
      color: var(--text-secondary);
    }

    .upload-status {
      color: var(--text-secondary);
    }

    .input-field {
      flex: 1;
      display: block;
      width: 100%;
      height: 30px;
      min-height: 30px;
      max-height: 120px;
      padding: 0;
      border: none;
      border-radius: 0;
      font-size: var(--font-size);
      line-height: 30px;
      font-family: var(--font);
      background: var(--compose-bg);
      color: var(--compose-text);
      outline: none;
      resize: none;
      overflow-y: hidden;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .input-field:focus {
      border-color: transparent;
      box-shadow: none;
    }

    .input-field::placeholder {
      color: var(--compose-placeholder);
    }

    .send-btn {
      width: 30px;
      height: 30px;
      flex: 0 0 30px;
      border-radius: var(--send-radius);
      background: var(--send-bg);
      color: var(--send-fg, white);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
    }

    .send-btn:hover:not(:disabled) {
      background: var(--send-hover);
      transform: none;
    }

    .send-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .send-btn svg {
      width: 14px;
      height: 14px;
    }

    .send-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Voice panel */
    .voice-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 24px;
      padding: 32px;
    }

    .voice-btn {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .voice-btn.idle {
      background: var(--primary);
      color: var(--primary-foreground, white);
    }

    .voice-btn.idle:hover {
      transform: scale(1.08);
      box-shadow: 0 8px 30px var(--shadow);
    }

    .voice-btn.connecting {
      background: var(--bg-secondary);
      color: var(--primary);
      animation: pulse 1.5s infinite;
    }

    .voice-btn.ready,
    .voice-btn.listening {
      background: #22c55e;
      color: white;
      animation: pulse 2s infinite;
    }

    .voice-btn.processing {
      background: #f59e0b;
      color: white;
    }

    .voice-btn.speaking {
      background: var(--primary);
      color: var(--primary-foreground, white);
      animation: speakPulse 0.6s infinite alternate;
    }

    .voice-btn.error {
      background: #ef4444;
      color: white;
    }

    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4); }
      50% { box-shadow: 0 0 0 20px rgba(99, 102, 241, 0); }
    }

    @keyframes speakPulse {
      from { transform: scale(1); }
      to { transform: scale(1.05); }
    }

    .status-text {
      font-size: 15px;
      color: var(--text-secondary);
      text-align: center;
    }

    .transcript {
      padding: 16px 20px;
      background: var(--bg-secondary);
      border-radius: 12px;
      font-size: 14px;
      color: var(--text);
      max-width: 100%;
      text-align: center;
      font-style: italic;
    }

    .controls {
      display: flex;
      gap: 16px;
    }

    .control-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .control-btn:hover {
      background: var(--bg-secondary);
    }

    .control-btn.muted {
      background: #ef4444;
      color: white;
      border-color: #ef4444;
    }

    /* Mode toggle */
    .mode-toggle {
      display: flex;
      padding: 8px;
      gap: 4px;
      background: var(--bg-secondary);
      margin: 12px 16px 0;
      border-radius: 12px;
    }

    .mode-btn {
      flex: 1;
      padding: 10px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .mode-btn:hover {
      color: var(--text);
    }

    .mode-btn.active {
      background: var(--bg);
      color: var(--primary);
      box-shadow: 0 2px 8px var(--shadow);
    }

    /* Branding */
    .branding {
      padding: 12px;
      text-align: center;
      font-size: 11px;
      color: var(--text-secondary);
      border-top: 1px solid var(--border);
    }

    .branding a {
      color: var(--primary);
      text-decoration: none;
    }

    .branding a:hover {
      text-decoration: underline;
    }

    ${_m}
    /* ================================================================
       LIVE SESSION STYLES
       ================================================================ */

    /* Live badge in header */
    .live-badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 10px;
      background: #ef4444;
      color: white;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.05em;
      animation: livePulse 2s infinite;
    }

    @keyframes livePulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }

    /* Join prompt */
    .join-prompt {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      margin: 8px 16px;
      background: var(--bg-secondary);
      border-radius: 12px;
      border: 1px solid var(--border);
    }

    .join-prompt-text {
      font-size: 13px;
      color: var(--text);
      text-align: center;
    }

    .live-sync-notice {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      margin: 8px 16px;
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: 12px;
    }

    .live-sync-notice-text {
      color: var(--text-secondary);
      font-size: 13px;
      text-align: center;
    }

    .live-sync-consent-btn,
    .live-sync-retry-btn {
      padding: 8px 20px;
      border: none;
      border-radius: 20px;
      background: var(--primary);
      color: var(--primary-foreground, white);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }

    .live-sync-consent-btn:disabled,
    .live-sync-retry-btn:disabled {
      cursor: wait;
      opacity: 0.7;
    }

    .join-btn {
      padding: 8px 20px;
      border: none;
      border-radius: 20px;
      background: var(--primary);
      color: var(--primary-foreground, white);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
    }

    .join-btn:hover {
      background: var(--primary-hover);
      transform: scale(1.02);
    }

    .dismiss-join-btn {
      padding: 4px 12px;
      border: none;
      background: transparent;
      color: var(--text-secondary);
      font-size: 12px;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .dismiss-join-btn:hover {
      color: var(--text);
    }

    /* Live session layout: voice controls + transcript + input */
    .live-session-layout {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .voice-controls-bar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border);
    }

    .voice-btn-compact {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }

    .voice-btn-compact svg {
      width: 18px;
      height: 18px;
    }

    .voice-btn-compact.idle {
      background: var(--primary);
      color: var(--primary-foreground, white);
    }

    .voice-btn-compact.connecting {
      background: var(--bg-secondary);
      color: var(--primary);
      border: 2px solid var(--primary);
    }

    .voice-btn-compact.ready,
    .voice-btn-compact.listening {
      background: #22c55e;
      color: white;
    }

    .voice-btn-compact.processing {
      background: #f59e0b;
      color: white;
    }

    .voice-btn-compact.speaking {
      background: var(--primary);
      color: var(--primary-foreground, white);
    }

    .voice-btn-compact.error {
      background: #ef4444;
      color: white;
    }

    .voice-status-compact {
      flex: 1;
      font-size: 13px;
      color: var(--text-secondary);
    }

    .mute-btn-compact {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }

    .mute-btn-compact svg {
      width: 16px;
      height: 16px;
    }

    .mute-btn-compact:hover {
      background: var(--bg-secondary);
    }

    .mute-btn-compact.muted {
      background: #ef4444;
      color: white;
      border-color: #ef4444;
    }

    .live-transcript-preview {
      padding: 6px 16px;
      font-size: 12px;
      color: var(--text-secondary);
      font-style: italic;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
    }

    /* Source channel badges */
    .channel-badge {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 1px 6px;
      border-radius: 8px;
      font-size: 10px;
      font-weight: 500;
      margin-right: 6px;
      vertical-align: middle;
    }

    .channel-badge svg {
      width: 10px;
      height: 10px;
    }

    .channel-badge-voice {
      background: rgba(34, 197, 94, 0.15);
      color: #16a34a;
    }

    .channel-badge-text {
      background: rgba(99, 102, 241, 0.15);
      color: var(--primary);
    }

    .channel-badge-system {
      background: rgba(107, 114, 128, 0.15);
      color: var(--text-secondary);
    }

    /* Inline citation pills + Sources list */
    .sdk-citation-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--sdk-citation-pill-bg, rgba(37, 99, 235, 0.12));
      color: var(--primary, #2563eb);
      font-size: 10px;
      font-weight: 600;
      text-decoration: none;
      vertical-align: super;
      margin-left: 2px;
      margin-right: 1px;
      cursor: pointer;
      line-height: 1;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .sdk-citation-pill:hover {
      background: var(--primary, #2563eb);
      color: var(--primary-foreground, #fff);
      transform: scale(1.15);
    }

    .sdk-citation-list {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--border, #e5e7eb);
      font-size: 13px;
    }
    .sdk-citation-list-header {
      font-weight: 600;
      color: var(--text-secondary, #6b7280);
      margin-bottom: 6px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .sdk-citation-list-items {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .sdk-citation-list-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 4px;
      background-color: var(--sdk-citation-bg, rgba(0, 0, 0, 0.04));
      color: var(--text, #374151);
      text-decoration: none;
      font-size: 12px;
      line-height: 1.5;
      transition: background-color 0.15s ease;
    }
    .sdk-citation-list-link:hover {
      background-color: var(--sdk-citation-hover, rgba(0, 0, 0, 0.08));
    }
    .sdk-citation-list-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      border-radius: 9px;
      background-color: var(--sdk-citation-badge-bg, rgba(37, 99, 235, 0.12));
      color: var(--primary, #2563eb);
      font-size: 11px;
      font-weight: 600;
    }

    /* Responsive */
    @media (max-width: 420px) {
      .widget-container {
        width: calc(100vw - 24px);
        height: calc(100vh - 100px);
        border-radius: var(--widget-radius);
      }

      .resize-handle {
        display: none;
      }

      .widget-container.maximized {
        width: calc(100vw - 24px);
        height: calc(100vh - var(--launcher-size) - 44px);
      }

      .header {
        padding: 14px 16px;
      }

      .header-avatar {
        width: 28px;
        height: 28px;
        flex-basis: 28px;
      }

      .header-title {
        font-size: 14px;
        line-height: 17px;
      }

      .header-actions {
        gap: 2px;
      }

      .header-btn {
        width: 22px;
        height: 22px;
      }

      .header-btn svg {
        width: 14px;
        height: 14px;
      }

      .rich-carousel-card {
        flex: 0 0 170px;
      }
    }
  `}const Bm=hs,Hm=hs,qm=hs,Wm=[17,24,39],Vm=[255,255,255];function ic([t,e,n]){const i=s=>{const r=s/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)};return .2126*i(t)+.7152*i(e)+.0722*i(n)}function sc(t,e){const n=ic(t),i=ic(e);return(Math.max(n,i)+.05)/(Math.min(n,i)+.05)}function fn(t){const e=t.trim().replace("#","");if(!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(e))return"#ffffff";const i=e.length===3?e.split("").map(o=>o+o).join(""):e,s=parseInt(i,16),r=[s>>16&255,s>>8&255,s&255];return sc(r,Wm)>=sc(r,Vm)?"#111827":"#ffffff"}function rc(t,e){const n=t.trim().replace("#","");if(!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(n))return t;const i=n.length===3?n.split("").map(c=>c+c).join(""):n,s=parseInt(i,16),r=Math.min(255,Math.max(0,(s>>16)+e)),o=Math.min(255,Math.max(0,(s>>8&255)+e)),a=Math.min(255,Math.max(0,(s&255)+e));return"#"+(16777216+r*65536+o*256+a).toString(16).slice(1)}const ps=new WeakMap;function Gm(t,e){const n=t.querySelectorAll(".message-timestamp[data-message-id]");for(const i of n)i.dataset.messageId===e&&(ps.get(i)?.(),i.remove())}function Oe(t,e,n,i,s=e){if(Gm(t,n.id),n.role!=="user"&&n.role!=="assistant")return;const r=Ba(i);if(!r.enabled)return;const o=Ha(n.timestamp,r);if(!o)return;const a=document.createElement("time");if(a.className=`message-timestamp ${n.role} ${r.position}`,a.dataset.messageId=n.id,a.dateTime=o.dateTime,a.textContent=o.text,a.title=o.label,a.setAttribute("aria-label",o.label),r.visibility==="interaction"){a.classList.add("interaction"),a.tabIndex=0;const c=Array.from(new Set([s,e,a]));let l=!1,u=!1,h=!1;const g=()=>{a.classList.toggle("is-visible",l||u||h)},S=()=>{l=!0,g()},k=()=>{l=!1,g()},D=()=>{u=!0,g()},_=()=>{u=!1,g()},P=()=>{h=!h,g()};for(const U of c)U.addEventListener("pointerenter",S),U.addEventListener("pointerleave",k),U.addEventListener("focusin",D),U.addEventListener("focusout",_),U.addEventListener("click",P);ps.set(a,()=>{for(const U of c)U.removeEventListener("pointerenter",S),U.removeEventListener("pointerleave",k),U.removeEventListener("focusin",D),U.removeEventListener("focusout",_),U.removeEventListener("click",P);ps.delete(a)})}r.position==="above"?s.insertAdjacentElement("beforebegin",a):e.insertAdjacentElement("afterend",a)}function $e(t,e){const n=t.metadata?.[e];return typeof n=="string"&&n.trim().length>0?n.trim():void 0}function Km(t){const e=$e(t,"agentTransferFormUrl")??$e(t,"smartAssistFormUrl");if(!(!e||!se(e)))try{const n=new URL(e);return n.protocol==="http:"||n.protocol==="https:"?e:void 0}catch{return}}function Ym(t){const n=($e(t,"agentTransferFormRenderType")??$e(t,"smartAssistFormRenderType"))?.toLowerCase();return n!=="pop-up"&&n!=="popup"}function Xm(t){return $e(t,"agentTransferFormName")??$e(t,"smartAssistFormName")}function Jm(t){return $e(t,"agentTransferFormDisplayName")??$e(t,"smartAssistFormDisplayName")??$e(t,"agentTransferFormTitle")??$e(t,"smartAssistFormTitle")??"Feedback"}function oc(t,e){const n=Km(e);if(!n)return!1;const i=Jm(e),s=$e(e,"agentTransferFormTitle")??$e(e,"smartAssistFormTitle")??i,r=Ym(e),o=Xm(e);o&&(t.dataset.formName=o),t.className=`message ${e.role} agent-transfer-form`;const a=document.createElement("div");a.className="agent-transfer-form-link-row",r||a.classList.add("agent-transfer-form-link-row-standalone");const c=document.createElement("a");if(c.className="agent-transfer-form-link",c.href=n,c.target="_blank",c.rel="noopener noreferrer",c.textContent=i,a.appendChild(c),t.appendChild(a),!r)return!0;const l=document.createElement("div");l.className="agent-transfer-form-frame";const u=document.createElement("iframe");return u.src=n,u.title=s,u.loading="lazy",u.referrerPolicy="no-referrer",u.setAttribute("sandbox","allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"),l.appendChild(u),t.appendChild(l),!0}function ac(t,e){const n=t.metadata?.[e];return typeof n=="string"&&n.trim().length>0?n.trim():void 0}function Qm(t){const e=ac(t,"agentTransferLinkUrl");if(!(!e||!se(e))){try{const n=new URL(e);if(n.protocol!=="http:"&&n.protocol!=="https:")return}catch{return}return{url:e,isAttachment:t.metadata?.agentTransferLinkType==="agent_attachment",label:ac(t,"agentTransferLinkTitle")??(t.content.trim().length>0?t.content:"Open link")}}}function cc(t,e){const n=Qm(e);if(!n)return!1;t.className=`message ${e.role} agent-transfer-link`;const i=document.createElement("a");return i.className="agent-transfer-form-link",i.href=n.url,n.isAttachment?(i.download=n.label,i.addEventListener("click",s=>{s.preventDefault(),sn(n.url,{filename:n.label})})):(i.target="_blank",i.rel="noopener noreferrer"),i.textContent=n.label,t.appendChild(i),!0}const Zm="padding:6px 12px;border:1px solid var(--abl-border,#dbe3ef);border-radius:8px;background:var(--abl-background,#fff);color:inherit;font:inherit;font-size:13px;cursor:pointer;",ef="border:none;background:none;padding:0 2px;font-size:22px;line-height:1;cursor:pointer;color:var(--abl-muted,#94a3b8);",tf="border:none;background:none;padding:0 2px;font-size:22px;line-height:1;cursor:pointer;color:var(--abl-accent,#2563eb);",nf="padding:6px 12px;border:1px solid var(--abl-accent,#2563eb);border-radius:8px;background:var(--abl-accent,#2563eb);color:#fff;font:inherit;font-size:13px;cursor:pointer;";function lc(t,e,n){const i=Su(e.metadata);if(!i)return!1;const s=Do(i),r=document.createElement("div");r.className="agent-transfer-survey",r.setAttribute("role","group"),r.setAttribute("aria-label",s.groupAriaLabel),r.style.cssText="margin:8px 0;padding:12px;border:1px solid var(--abl-border,#dbe3ef);border-radius:12px;background:var(--abl-surface,#f8fafc);";const o=document.createElement("p");o.textContent=i.prompt,o.style.cssText="margin:0 0 10px;font-weight:600;",r.appendChild(o);const a=document.createElement("div");a.style.cssText="display:flex;flex-wrap:wrap;gap:6px;";let c=null,l="idle";const u=document.createElement("p");u.setAttribute("aria-live","polite"),u.style.cssText="margin:8px 0 0;font-size:13px;";const h=document.createElement("textarea");h.maxLength=1e3,h.placeholder=s.commentPlaceholder,h.rows=2,h.style.cssText="display:block;width:100%;margin-top:10px;box-sizing:border-box;";const g=s.commentPrompt?document.createElement("label"):null;g&&(g.textContent=s.commentPrompt,g.style.cssText="display:block;margin-top:10px;font-size:13px;",g.htmlFor=h.id=`agent-transfer-comment-${i.artemisSessionId}`);const S=document.createElement("button");S.type="button",S.textContent=s.submitLabel,S.disabled=!0,S.style.cssText="margin-top:10px;";const k=(P,U)=>{l=P,u.textContent=U??"";const K=l==="submitting"||l==="submitted";a.querySelectorAll("button").forEach(ie=>{ie.disabled=K}),h.disabled=K,S.disabled=K||c===null},D=()=>{const P=s.shouldShowComment(c);h.style.display=P?"block":"none",g&&(g.style.display=P?"block":"none")},_=()=>{s.choices.forEach(({score:P,label:U,glyph:K},ie)=>{const Q=a.children[ie];if(!Q)return;const q=s.isChoiceActive(P,c);Q.textContent=K?q?K.active:K.inactive:U,Q.setAttribute("aria-pressed",c===P?"true":"false"),Q.style.cssText=K?q?tf:ef:q?nf:Zm})};for(const{score:P,ariaLabel:U}of s.choices){const K=document.createElement("button");K.type="button",K.setAttribute("aria-label",U),K.addEventListener("click",()=>{l==="submitting"||l==="submitted"||(c=P,_(),S.disabled=!1,D())}),a.appendChild(K)}return _(),S.addEventListener("click",()=>{if(c===null||!Fr(i.surveyType,c)||!n){k("error","Survey is unavailable.");return}k("submitting",s.pendingMessage),n.submitAgentTransferSurvey({artemisSessionId:i.artemisSessionId,...i.smartAssistSessionId?{smartAssistSessionId:i.smartAssistSessionId}:{},surveyType:i.surveyType,score:c,...h.value.trim()?{comments:h.value.trim()}:{}}).then(()=>k("submitted",s.successMessage)).catch(()=>k("error",s.errorMessage))}),g?r.append(a,g,h,S,u):r.append(a,h,S,u),D(),t.appendChild(r),!0}function sf(t){return!Number.isFinite(t)||t<=0?"":t<1024?`${t} B`:t<1024*1024?`${Math.round(t/1024)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function rf(t){return t.category==="image"?"IMG":t.category==="audio"?"AUD":t.category==="video"?"VID":"DOC"}function of(t,e){const n=t.metadata?.[e];return Array.isArray(n)?n.filter(i=>typeof i=="string"&&i.trim().length>0):[]}function af(t,e){const n=t.metadata?.agentTransferAttachmentDeliveryStatus,i=of(t,"agentTransferAttachmentFailedIds");return n==="not_sent"||i.includes(e)}function dc(t,e,n={}){const i=e.attachments??[];if(e.role!=="user"&&e.role!=="assistant"||i.length===0)return!1;if(t.className=`message ${e.role} has-attachments`,e.content.trim().length>0){const r=document.createElement("div");r.className="user-message-text attachment-message-text",r.textContent=e.content,t.appendChild(r)}const s=document.createElement("div");s.className="user-attachment-list";for(const r of i){const o=af(e,r.id),a=!o&&typeof n.onOpen=="function",c=document.createElement(a?r.url?"a":"button":"div");c.className=["user-attachment-card",o?"disabled":void 0,a?"interactive":void 0].filter(Boolean).join(" "),o&&c.setAttribute("aria-disabled","true"),a&&(r.url&&c instanceof HTMLAnchorElement&&(c.href=r.url),c instanceof HTMLButtonElement&&(c.type="button"),c.addEventListener("click",k=>{k.preventDefault(),n.onOpen?.({attachment:r,message:e})}));const l=document.createElement("span");l.className="user-attachment-icon",l.textContent=rf(r),c.appendChild(l);const u=document.createElement("span");u.className="user-attachment-details";const h=document.createElement("span");h.className="user-attachment-name",h.textContent=r.filename,u.appendChild(h);const g=sf(r.sizeBytes),S=[r.mimeType,g,o?"Not sent":void 0].filter(Boolean).join(" | ");if(S){const k=document.createElement("span");k.className="user-attachment-meta",k.textContent=S,u.appendChild(k)}c.appendChild(u),s.appendChild(c)}return t.appendChild(s),!0}function uc(t){return t?t.role==="thought"?!0:t.role!=="system"?!1:!!(t.metadata?.handoffFrom||t.metadata?.handoffTo):!1}function hc(t,e){const n=e.metadata?.handoffFrom?.trim(),i=e.metadata?.handoffTo?.trim();if(!n&&!i)return!1;t.className="message system handoff-message",t.setAttribute("data-testid","handoff-message");const s=document.createElement("div");s.className="handoff-message-card";const r=document.createElement("span");r.className="handoff-message-icon",r.setAttribute("aria-hidden","true"),r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h14M14 4l4 4-4 4M20 16H6m4-4-4 4 4 4"/></svg>';const o=document.createElement("div");o.className="handoff-message-content";const a=document.createElement("div");a.className="handoff-message-label",a.textContent="Agent handoff";const c=document.createElement("div");c.className="handoff-message-route",c.textContent=`${n||"?"}  →  ${i||"?"}`;const l=document.createElement("div");return l.className="handoff-message-detail",l.textContent="Conversation routed to the next specialist.",o.append(a,c,l),s.append(r,o),t.appendChild(s),!0}const cf=500;function pc(t){const e=t.getAttribute("enable-feedback");return e!==null&&e!=="false"&&e!=="0"}function ms(t){return t.role==="assistant"&&!t.richContent?.feedback}function lf(t){switch(t?.code){case"NOT_CONNECTED":return"Reconnect to send feedback";case"INVALID_TARGET":return"This message can't be rated yet";case"DUPLICATE_FEEDBACK":return"Already submitted";case"INVALID_INPUT":return"Comment too long";case"STORAGE_FAILURE":return"Server error - try again";case"FEEDBACK_TIMEOUT":return"Server did not respond";case"FEEDBACK_PENDING":return"Feedback in flight";default:return"Could not send feedback"}}function fs(t,e,n,i){t.classList.toggle("message-feedback-up",n==="up"),e.classList.toggle("message-feedback-down",n==="down"),t.disabled=i==="pending"||i==="sent",e.disabled=i==="pending"||i==="sent",t.setAttribute("aria-pressed",String(n==="up")),e.setAttribute("aria-pressed",String(n==="down")),i==="sent"&&(t.classList.add("message-feedback-sent"),e.classList.add("message-feedback-sent"))}function mc(t,e,n,i=cf){if(!ms(e))return;const s=document.createElement("div");s.className="message-feedback",s.dataset.messageId=e.id;const r=document.createElement("div");r.className="message-feedback-row";const o=document.createElement("button");o.type="button",o.className="message-feedback-btn",o.textContent="👍",o.title="Thumbs up",o.setAttribute("aria-label","Thumbs up"),o.setAttribute("aria-pressed","false");const a=document.createElement("button");a.type="button",a.className="message-feedback-btn",a.textContent="👎",a.title="Thumbs down",a.setAttribute("aria-label","Thumbs down"),a.setAttribute("aria-pressed","false");const c=document.createElement("span");c.className="message-feedback-status",r.appendChild(o),r.appendChild(a),r.appendChild(c),s.appendChild(r);let l=null,u=null;const h=()=>{l?.remove(),l=null,u=null},g=async(k,D)=>{if(!n){c.textContent="Reconnect to send feedback",c.classList.add("message-feedback-error");return}const _=D?.trim();h(),c.textContent="",c.classList.remove("message-feedback-error"),fs(o,a,k,"pending");try{await n.submitFeedback({messageId:e.id,ratingType:"thumbs",ratingValue:k==="up"?1:0,..._?{feedbackText:_}:{}}),fs(o,a,k,"sent"),c.textContent=k==="up"?"Thanks for the feedback":"Feedback recorded"}catch(P){fs(o,a,k,"failed"),o.disabled=!1,a.disabled=!1,c.textContent=lf(P),c.classList.add("message-feedback-error")}},S=()=>{if(l)return;c.textContent="",c.classList.remove("message-feedback-error"),o.classList.remove("message-feedback-up"),a.classList.add("message-feedback-down"),o.setAttribute("aria-pressed","false"),a.setAttribute("aria-pressed","true"),l=document.createElement("div"),l.className="message-feedback-comment",u=document.createElement("textarea"),u.className="message-feedback-comment-input",u.maxLength=i,u.rows=2,u.placeholder="Optional - what was wrong?",u.setAttribute("aria-label","Optional - what was wrong?"),l.appendChild(u);const k=document.createElement("div");k.className="message-feedback-comment-actions";const D=document.createElement("span");D.className="message-feedback-counter",D.textContent=`0/${i}`,u.addEventListener("input",()=>{u&&(u.value.length>i&&(u.value=u.value.slice(0,i)),D.textContent=`${u.value.length}/${i}`)});const _=document.createElement("button");_.type="button",_.className="message-feedback-ghost-btn",_.textContent="Skip",_.addEventListener("click",()=>{g("down")});const P=document.createElement("button");P.type="button",P.className="message-feedback-primary-btn",P.textContent="Send feedback",P.addEventListener("click",()=>{g("down",u?.value)}),k.appendChild(D),k.appendChild(_),k.appendChild(P),l.appendChild(k),s.appendChild(l),u.focus()};o.addEventListener("click",()=>{g("up")}),a.addEventListener("click",S),t.appendChild(s)}const Xn=["project-id","api-key","bootstrap-token","endpoint","debug","channel-id","channel-name","deployment-slug","user-context","client-session-identifier","session-metadata","language-detection","idle-disconnect-timeout-ms","idle-disconnect-behavior","vad-script-url","onnx-runtime-script-url","vad-base-asset-path","onnx-wasm-base-path","vad-script-nonce"],gs=new Set(Xn),Jn=["chat-enabled","voice-enabled"],fc=new Set(Jn),Qn=["show-branding"];new Set(Qn);function df(t,e){const n=t.getAttribute(e)?.trim();if(!n)throw new Error(`Missing ${e} attribute`);return n}function bs(t,e,n){const i=t.getAttribute(e)?.trim().toLowerCase();if(!i)return n;if(i==="true")return!0;if(i==="false")return!1;throw new Error(`Invalid ${e} attribute: expected "true" or "false"`)}function uf(t){const e=t.getAttribute("user-context")?.trim();if(!e)return;let n;try{n=JSON.parse(e)}catch{throw new Error("Invalid user-context attribute: expected a JSON object")}if(typeof n!="object"||n===null||Array.isArray(n))throw new Error("Invalid user-context attribute: expected a JSON object");const i=n;return vr(i),i}function hf(t){const e=t.getAttribute("session-metadata")?.trim();if(!e)return;let n;try{n=JSON.parse(e)}catch{throw new Error("Invalid session-metadata attribute: expected a JSON object")}if(typeof n!="object"||n===null||Array.isArray(n))throw new Error("Invalid session-metadata attribute: expected a JSON object");return n}function pf(t){const e=t.getAttribute("language-detection")?.trim().toLowerCase();if(e){if(e==="false")return!1;if(e==="true")return{enabled:!0};throw new Error('Invalid language-detection attribute: expected "true" or "false"')}}function mf(t){const e=ht(t,"idle-disconnect-timeout-ms"),n=ht(t,"idle-disconnect-behavior");if(!e){if(n)throw new Error("Invalid idle-disconnect-behavior attribute: idle-disconnect-timeout-ms is required");return}const i=Number(e);if(!Number.isFinite(i)||i<=0)throw new Error("Invalid idle-disconnect-timeout-ms attribute: expected a positive number");if(!n)return{timeoutMs:i};if(n!=="disconnect"&&n!=="end_session")throw new Error('Invalid idle-disconnect-behavior attribute: expected "disconnect" or "end_session"');return{timeoutMs:i,behavior:n}}function ht(t,e){const n=t.getAttribute(e)?.trim();return n&&n.length>0?n:void 0}function gn(t){switch(t?.trim()){case"bottom-left":return"bottom-left";case"top-right":return"top-right";case"top-left":return"top-left";default:return"bottom-right"}}function ff(t){const e=t.bootstrapTokenProvider;if(e!==void 0){if(typeof e!="function")throw new Error("bootstrapTokenProvider property must be a function");return e}}function gf(t){const e=ht(t,"vad-script-url"),n=ht(t,"onnx-runtime-script-url"),i=ht(t,"vad-base-asset-path"),s=ht(t,"onnx-wasm-base-path"),r=ht(t,"vad-script-nonce");if(!(!e&&!n&&!i&&!s&&!r))return{vadConfig:{vadScriptUrl:e,onnxRuntimeScriptUrl:n,baseAssetPath:i,onnxWASMBasePath:s,scriptNonce:r}}}function Ht(t){const e=ht(t,"project-id"),n=df(t,"endpoint"),i=t.getAttribute("api-key")?.trim(),s=t.getAttribute("bootstrap-token")?.trim(),r=ff(t),o=t.getAttribute("channel-id")?.trim(),a=t.getAttribute("channel-name")?.trim(),c=t.getAttribute("deployment-slug")?.trim(),l=uf(t),u=bs(t,"client-session-identifier",!!i&&!s&&!r),h=hf(t),g=pf(t),S=mf(t),k=gf(t);if([!!i,!!s,!!r].filter(Boolean).length!==1)throw new Error("Provide exactly one of api-key, bootstrap-token, or bootstrapTokenProvider");if((s||r)&&!e)throw new Error("Missing project-id attribute for bootstrap credentials");if((s||r)&&(o||a||c||l||u))throw new Error("bootstrap credentials cannot be combined with channel-id, channel-name, deployment-slug, user-context, or client-session-identifier");return s||r?{projectId:e,...s?{bootstrapToken:s}:{bootstrapTokenProvider:r},endpoint:n,debug:t.getAttribute("debug")==="true",sessionMetadata:h,languageDetection:g,...S?{idleDisconnect:S}:{},voice:k}:{...e?{projectId:e}:{},apiKey:i,endpoint:n,channelId:o||void 0,channelName:a||void 0,deploymentSlug:c||void 0,userContext:l,clientSessionIdentifier:u,sessionMetadata:h,languageDetection:g,...S?{idleDisconnect:S}:{},debug:t.getAttribute("debug")==="true",voice:k}}function bf(t){return{chatEnabled:bs(t,"chat-enabled",!0),voiceEnabled:bs(t,"voice-enabled",!1)}}const ys=380,vs=580,gc=320,bc=420,yc=24;function Zn(t){return t.resizable===!0}function Ss(t){return{horizontalEdge:t.endsWith("left")?"right":"left",verticalEdge:t.startsWith("top")?"bottom":"top"}}function yf(){return typeof window>"u"?{width:ys,height:vs}:{width:Math.max(gc,window.innerWidth-yc),height:Math.max(bc,window.innerHeight-yc)}}function vc(t,e,n){return Math.min(n,Math.max(e,t))}function Sc(t,e,n,i=yf()){const s=e-t.startClientX,r=n-t.startClientY,o=t.horizontalEdge==="right"?t.startWidth+s:t.startWidth-s,a=t.verticalEdge==="bottom"?t.startHeight+r:t.startHeight-r;return{width:vc(Math.round(o),gc,i.width),height:vc(Math.round(a),bc,i.height)}}function wc(t){const{horizontalEdge:e,verticalEdge:n}=Ss(t),i=`Resize widget from ${n} ${e}`;return`
    <div class="resize-hit-area resize-hit-area-${n}-${e}" aria-hidden="true"></div>
    <div class="resize-handle resize-handle-${n}-${e}" role="separator" aria-label="${i}" title="${i}">
      <span class="resize-handle-grip resize-handle-grip-outer"></span>
      <span class="resize-handle-grip resize-handle-grip-inner"></span>
    </div>
  `}function Ec(t){return t?JSON.stringify({launcherWelcomeMessage:t.launcherWelcomeMessage??null,placeholderText:t.placeholderText??null,theme:t.theme?Object.entries(t.theme).sort(([e],[n])=>e.localeCompare(n)):null,themeId:t.themeId??null,themeName:t.themeName??null}):"null"}class ws{element;isInitializationPending;render;bootstrapSdk=null;widgetConfigLoad=null;runtimeConfig=null;runtimeConfigSettled=!1;renderBarrierDepth=0;sdkGeneration=0;constructor(e){this.element=e.element,this.isInitializationPending=e.isInitializationPending,this.render=e.render}get generation(){return this.sdkGeneration}get runtimeWidgetConfig(){return this.runtimeConfig}get runtimeWidgetConfigSettled(){return this.runtimeConfigSettled}isCurrentGeneration(e){return e===this.sdkGeneration}shouldDeferRender(){return this.runtimeConfig||this.runtimeConfigSettled?!1:this.hasReadableSdkConfig()}hasReadableSdkConfig(){try{return Ht(this.element),!0}catch{return!1}}beginRenderBarrier(){let e=!1;return this.renderBarrierDepth+=1,()=>{e||(e=!0,this.renderBarrierDepth=Math.max(0,this.renderBarrierDepth-1))}}async ensureRuntimeWidgetConfigLoaded(e={}){const n=e.renderOnSettled??!0;if(this.runtimeConfigSettled)return;if(this.widgetConfigLoad){await this.widgetConfigLoad;return}const i=this.sdkGeneration;let s;try{s=Ht(this.element)}catch{this.setRuntimeConfigSettled(i,null,n);return}const r=this.bootstrapSdk??new Lt(s);this.bootstrapSdk=r,this.widgetConfigLoad=r.loadWidgetConfig().then(o=>{this.setRuntimeConfigSettled(i,o,n)}).catch(()=>{this.setRuntimeConfigSettled(i,null,n),this.bootstrapSdk===r&&(this.bootstrapSdk=null)}).finally(()=>{this.isCurrentGeneration(i)&&(this.widgetConfigLoad=null)}),await this.widgetConfigLoad}takeSdkForInitialization(e){const n=this.bootstrapSdk??new Lt(e);return this.bootstrapSdk===n&&(this.bootstrapSdk=null),n}settleRuntimeWidgetConfig(e){if(e){this.applyRuntimeWidgetConfig(e),this.runtimeConfigSettled=!0;return}this.widgetConfigLoad||(this.runtimeConfigSettled=!0)}ownsSdk(e){return this.bootstrapSdk===e}reset(e={}){const n=e.preserveRuntimeWidgetConfig?this.snapshotRuntimeWidgetConfig():null,i=this.bootstrapSdk;return this.sdkGeneration+=1,this.bootstrapSdk=null,this.widgetConfigLoad=null,this.renderBarrierDepth=0,this.runtimeConfig=null,this.runtimeConfigSettled=!1,n&&this.restoreRuntimeWidgetConfig(n),i}snapshotRuntimeWidgetConfig(){return{runtimeWidgetConfig:this.runtimeConfig,runtimeWidgetConfigSettled:this.runtimeConfigSettled}}restoreRuntimeWidgetConfig(e){this.runtimeConfig=e.runtimeWidgetConfig,this.runtimeConfigSettled=e.runtimeWidgetConfigSettled}setRuntimeConfigSettled(e,n,i){if(!this.isCurrentGeneration(e))return;const s=this.runtimeConfigSettled,r=this.applyRuntimeWidgetConfig(n);this.runtimeConfigSettled=!0,(r||!s)&&this.shouldRenderAfterRuntimeConfigSettles(i)&&this.render()}shouldRenderAfterRuntimeConfigSettles(e){return e&&!this.isInitializationPending()&&this.renderBarrierDepth===0}applyRuntimeWidgetConfig(e){const n=Ec(this.runtimeConfig),i=e??this.runtimeConfig,s=Ec(i);return this.runtimeConfig=i,n!==s}}function Es(t,e,n){const i=bf(t);return fh({configuredMode:e,currentMode:n,chatEnabled:i.chatEnabled,voiceEnabled:i.voiceEnabled,voiceSupported:Li()})}function xc(t){return Ei(t)}function xs(t,e,n){let i={};if(t)try{i=xc(JSON.parse(t))}catch{console.warn(`[${n}] Invalid theme attribute, using runtime theme or default`)}const s=xc(e?.theme);return Object.keys(s).length>0?{...i,...s}:i}function Cc(t){const e=t.attachmentButtonEnabled;if(typeof e=="string"){const n=e.trim().toLowerCase();if(n==="false")return!1;if(n==="true")return!0}return e!==!1}function kc(t){const e=t.pendingAttachmentNames.length>0,n=t.isUploadingAttachment||e,i=t.isComposerReady?"":"disabled";return`
    <div class="composer-shell">
      <div class="input-area">
        ${t.canUploadAttachments?`
          <button class="attach-btn" type="button" aria-label="Attach file" title="Attach file" ${t.isUploadingAttachment?"disabled":""}>
            ${G.attach}
          </button>
          <input class="attachment-input" type="file" multiple tabindex="-1" aria-hidden="true" />
        `:""}
        <textarea
          class="input-field"
          placeholder="${t.placeholderText}"
          aria-label="Type a message"
          rows="1"
          ${i}
        ></textarea>
        <button class="send-btn" aria-label="Send message" disabled>
          ${G.send}
        </button>
      </div>
      ${n?`
        <div class="pending-attachments" role="status" aria-live="polite">
          ${t.pendingAttachmentNames.map(s=>`<span class="pending-attachment-chip">${ae(s)}</span>`).join("")}
          ${t.isUploadingAttachment?'<span class="upload-status">Uploading attachment...</span>':""}
        </div>
      `:""}
    </div>
  `}function ei(t){return t?Array.from(t).filter(e=>e instanceof File):[]}function Tc(t){return ei(t.clipboardData?.files??null)}function Ac(t){return ei(t.dataTransfer?.files??null)}function Ic(t){return Array.from(t.dataTransfer?.types??[]).includes("Files")}const vf=3e3;function Sf(t){const e=t.metadata?.errorCode;if(e==="auth_challenge"){const n=Array.isArray(t.metadata?.authChallenges)?t.metadata.authChallenges:[];if(n.length===0)return null;const i=t.metadata?.authRowStates??{};return n.map(s=>({id:s.toolCallId,label:s.profileName||s.authType,authUrl:s.authUrl,state:i[s.toolCallId]??"pending",canCancel:!0}))}if(e==="auth_required"){const n=Array.isArray(t.metadata?.pending)?t.metadata.pending:[],i=Array.isArray(t.metadata?.satisfied)?t.metadata.satisfied:[];if(n.length+i.length===0)return null;const s={};for(const o of i)s[o.requirementKey??o.authProfileRef]=!0;const r=[];for(const o of i){const a=o.requirementKey??o.authProfileRef;r.push({id:a,label:o.profileName??o.connector,authUrl:o.authUrl,state:"connected",canCancel:o.usageMode==="jit"})}for(const o of n){const a=o.requirementKey??o.authProfileRef;r.push({id:a,label:o.profileName??o.connector,authUrl:o.authUrl,state:s[a]?"connected":"pending",canCancel:o.usageMode==="jit"})}return r}return null}function Mc(t,e,n){const i=Sf(e);if(!i)return!1;const s=e.metadata?.errorCode==="auth_challenge";t.className="message system auth-card",t.style.alignSelf="flex-start",t.style.maxWidth="440px";const r=document.createElement("div");r.setAttribute("data-testid","auth-challenge-card"),r.setAttribute("data-mode",s?"jit":"preflight"),r.style.cssText="border:1px solid var(--abl-auth-border,#e2e8f0);border-radius:10px;background:var(--abl-auth-bg,#fff);color:var(--abl-auth-fg,#0f172a);padding:14px 16px;font-family:inherit;max-width:420px;";const o=document.createElement("div");o.style.cssText="font-weight:600;font-size:14px;margin-bottom:4px;",o.textContent="Authorization required",r.appendChild(o);const a=document.createElement("div");a.style.cssText="font-size:13px;color:var(--abl-auth-muted,#64748b);margin-bottom:12px;",a.textContent="This action needs your permission to continue.",r.appendChild(a);for(const c of i){const l=document.createElement("div");l.setAttribute("data-testid","auth-challenge-row"),l.setAttribute("data-state",c.state),l.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid var(--abl-auth-row-border,#f1f5f9);";const u=document.createElement("span");if(u.style.fontSize="13px",u.textContent=c.label,l.appendChild(u),c.state==="pending"){const h=document.createElement("span");if(h.style.cssText="display:flex;align-items:center;gap:8px;",c.authUrl){const g=document.createElement("button");g.type="button",g.textContent="Authorize",g.style.cssText="background:var(--abl-auth-accent,#2563eb);color:var(--abl-auth-accent-fg,#fff);border:none;border-radius:6px;padding:6px 12px;font-size:13px;cursor:pointer;",g.addEventListener("click",()=>{let S=null;typeof window<"u"&&typeof window.open=="function"&&(S=window.open(c.authUrl,"abl-auth","width=600,height=720,noopener=no")),s&&(n?.updateJitAuthRowState(c.id,"authorizing"),n?.trackAuthPopup(c.id,S))}),h.appendChild(g)}else{const g=document.createElement("span");g.style.cssText="font-size:12px;color:var(--abl-auth-muted,#64748b);",g.textContent="Authorization unavailable",h.appendChild(g)}if(c.canCancel){const g=document.createElement("button");g.type="button",g.textContent="Cancel",g.style.cssText="background:transparent;color:var(--abl-auth-muted,#64748b);border:1px solid var(--abl-auth-border,#e2e8f0);border-radius:6px;padding:6px 12px;font-size:13px;cursor:pointer;",g.addEventListener("click",()=>{n?.sendAuthResponse(c.id,"cancelled"),n?.updateJitAuthRowState(c.id,"cancelled")}),h.appendChild(g)}l.appendChild(h)}else{const h=document.createElement("span");h.style.cssText="font-size:12px;color:var(--abl-auth-muted,#64748b);";const g={authorizing:"Authorizing…",connected:"Connected",failed:"Authorization failed",cancelled:"Cancelled"};h.textContent=g[c.state]??c.state,l.appendChild(h)}r.appendChild(l)}return t.appendChild(r),!0}class _c extends HTMLElement{bootstrapTokenProvider;sdk=null;initializingSdk=null;sdkInitialization=null;sdkLifecycleDisposers=[];chatHandlerDisposers=[];chat=null;bootstrapLifecycle;shadow;isMinimized=!0;isMaximized=!1;launcherWelcomeDismissed=!1;isInitialized=!1;eventListenersBound=!1;shouldAnimateOpen=!1;isConnecting=!1;userTypingActive=!1;userTypingIdleTimer=null;widgetSize=null;resizeSession=null;container=null;messagesEl=null;inputEl=null;sendBtn=null;attachBtn=null;fileInputEl=null;pendingAttachmentIds=[];pendingAttachmentNames=[];pendingAttachmentRefs=[];isUploadingAttachment=!1;agentMedia=null;mediaControlPending=null;mediaControlError=null;contactCenter=null;contactCenterDisposers=[];static get observedAttributes(){return[...Xn,...Jn,...Qn,"position","theme","placeholder","enable-feedback"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.bootstrapLifecycle=new ws({element:this,isInitializationPending:()=>!!(this.initializingSdk||this.sdkInitialization),render:()=>this.render()})}connectedCallback(){this.render(),this.setupEventListeners(),this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded()}disconnectedCallback(){this.stopResizeTracking(),this.invalidateSdkState()}attributeChangedCallback(e,n,i){if(n===i||!this.isInitialized)return;const s=gs.has(e)||fc.has(e),r=s&&!this.isMinimized&&this.isConnected;if(s&&(this.invalidateSdkState(),this.render()),s){(async()=>{const o=this.bootstrapLifecycle.generation;await this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded({renderOnSettled:!r}),this.bootstrapLifecycle.isCurrentGeneration(o)&&r&&await this.ensureSDKInitialized()})();return}this.render()}render(){const e=this.bootstrapLifecycle.runtimeWidgetConfig,n=this.resolveCapabilityState(),i=gn(this.getAttribute("position")),s=this.parseTheme(),r=typeof s.launcherWelcomeMessage=="string"?s.launcherWelcomeMessage:void 0,o=e?.launcherWelcomeMessage??r??Va,a=e?.placeholderText||this.getAttribute("placeholder")||"Type a message...",c=o?Ne(o):"",l=ae(a),u=this.getAttribute("show-branding")!=="false",h=Hm(s,i);return this.shadow.innerHTML=`
      <style>${h}</style>

      ${this.isMinimized?this.renderLauncher(s,!1,c):""}
      ${!this.isMinimized&&n.effectiveMode==="chat"?this.renderWidget(s,l,u,i):""}
      ${!this.isMinimized&&n.effectiveMode!=="chat"?this.renderUnavailableState(s,i):""}
      ${this.isMinimized?"":this.renderLauncher(s,!0,c)}
    `,this.bindElements(),nc(this.shadow),!this.isMinimized&&n.effectiveMode==="chat"&&this.restoreRenderedMessages(),this.isInitialized=!0,this.clearConsumedOpenAnimation(),!0}renderLauncher(e,n=!1,i=""){const o=`
      <button class="${n?"launcher panel-launcher":"launcher"}" type="button" aria-label="${n?"Minimize chat":"Open chat"}" data-launcher-variant="${Za(e)}">
        ${ec(e)}
      </button>
    `,a=!n&&!this.launcherWelcomeDismissed&&Ja(e,i)?Qa(e,i):"";return n?o:`<div class="launcher-stack">${a}${o}</div>`}renderWidget(e,n,i,s){return`
      <div class="${this.getWidgetContainerClass()}"${this.shouldShowConnectingState()?' aria-busy="true"':""}${this.getWidgetContainerStyleAttribute()}>
        <div class="header">
          ${Kn(e,void 0,this.getHeaderStatus())}
          ${this.renderHeaderActions()}
        </div>

        <div class="messages" role="log" aria-live="polite">${this.renderAgentMediaCard()}</div>

        ${kc({placeholderText:n,isComposerReady:this.isComposerReady(),canUploadAttachments:this.canUploadAttachments(),isUploadingAttachment:this.isUploadingAttachment,pendingAttachmentNames:this.pendingAttachmentNames})}

        ${i?`
          <div class="branding">
            Powered by <a href="https://www.kore.ai/ai-agent-platform" target="_blank" rel="noopener">Agent Platform — Artemis</a>
          </div>
        `:""}
        ${this.renderResizeHandle(e,s)}
      </div>
    `}renderUnavailableState(e,n){return`
      <div class="${this.getWidgetContainerClass()}"${this.shouldShowConnectingState()?' aria-busy="true"':""}${this.getWidgetContainerStyleAttribute()}>
        <div class="header">
          ${Kn(e,void 0,this.getHeaderStatus())}
          ${this.renderHeaderActions()}
        </div>

        <div class="messages" role="status" aria-live="polite">
          <div class="message system">
            This widget is not configured for chat in this browser.
          </div>
        </div>
        ${this.renderResizeHandle(e,n)}
      </div>
    `}getWidgetContainerClass(){return`widget-container with-panel-launcher${this.isMaximized?" maximized":""}${this.shouldAnimateOpen?" opening":""}${this.shouldShowConnectingState()?" connecting":""}`}getWidgetContainerStyleAttribute(){return!this.widgetSize||this.isMaximized?"":` style="width: ${this.widgetSize.width}px; height: ${this.widgetSize.height}px;"`}renderResizeHandle(e,n){return!Zn(e)||this.isMaximized?"":wc(n)}clearConsumedOpenAnimation(){!this.shouldAnimateOpen||this.isMinimized||(this.shouldAnimateOpen=!1,queueMicrotask(()=>{this.isMinimized||!this.shadow.querySelector(".widget-container.opening")||this.render()}))}renderHeaderActions(){return`
      <div class="header-actions">
        <button class="header-btn maximize-btn" aria-label="${this.isMaximized?"Restore":"Maximize"}">
          ${this.isMaximized?G.restore:G.maximize}
        </button>
        <button class="header-btn minimize-btn" aria-label="Minimize">
          ${G.minimize}
        </button>
        <button class="header-btn close-btn" aria-label="Close">
          ${G.close}
        </button>
      </div>
    `}bindElements(){this.container=this.shadow.querySelector(".widget-container"),this.messagesEl=this.shadow.querySelector(".messages"),this.inputEl=this.shadow.querySelector(".input-field"),this.sendBtn=this.shadow.querySelector(".send-btn"),this.attachBtn=this.shadow.querySelector(".attach-btn"),this.fileInputEl=this.shadow.querySelector(".attachment-input"),this.updateSendButton()}renderAgentMediaCard(){if(!this.agentMedia)return"";const e=xt(this.agentMedia);if(e==="coBrowseInvite")return`<div class="message system agent-media-request" role="alert" data-media-kind="cobrowse">
        <strong>Incoming co-browse request</strong><div>An agent is requesting to view the approved co-browse page.</div>
        ${this.agentMedia.cobrowse?.url?'<button type="button" class="agent-media-cobrowse-open">Open co-browse</button>':"<div>Co-browse URL unavailable.</div>"}
      </div>`;if(e==="screenShare")return`<div class="message system agent-media-request" role="alert" data-media-kind="screen_share">
        <strong>Incoming screen-share request</strong><div>The agent requested screen sharing. Browser/provider negotiation is required before sharing can start.</div>
      </div>`;if(e!=="callInvite")return"";const n=this.agentMedia.callType==="video"?"video":"audio",i=this.mediaControlError??(this.mediaControlPending==="accepted"?"Connecting to the agent…":"An agent is requesting a call."),s=this.mediaControlPending?" disabled":"";return`<div class="message system agent-media-request" role="alert">
      <strong>Incoming ${n} call</strong><div>${ae(i)}</div>
      <div class="agent-media-actions">
        <button type="button" class="agent-media-accept"${s}>Accept</button>
        <button type="button" class="agent-media-reject"${s}>Reject</button>
      </div>
    </div>`}handleAgentMediaControl(e){if(!this.chat||!this.agentMedia||xt(this.agentMedia)!=="callInvite")return;this.mediaControlPending=e.endsWith("accepted")?"accepted":"rejected",this.mediaControlError=null,this.render();const n=this.agentMedia.mediaSessionId;(this.contactCenter?e.endsWith("accepted")?this.contactCenter.acceptCall({callId:n,media:{video:this.agentMedia.callType==="video"}}):this.contactCenter.rejectCall(n,"user_rejected"):Promise.resolve().then(()=>{this.chat.sendAgentMediaControl({type:e,conversationId:this.agentMedia.conversationId,mediaSessionId:this.agentMedia.mediaSessionId,callType:this.agentMedia.callType,...e.endsWith("rejected")?{reason:"user_rejected"}:{}})})).catch(s=>{this.mediaControlPending=null,this.mediaControlError=s instanceof Error?s.message:String(s),this.render()})}restoreRenderedMessages(){const e=this.chat?.getMessages,n=typeof e=="function"?e.call(this.chat):[];if(n.length!==0)for(const i of n)this.addMessage(i)}setupEventListeners(){this.eventListenersBound||(this.eventListenersBound=!0,this.shadow.addEventListener("click",e=>{const n=e.target;if(n.closest(".launcher-welcome-close"))this.launcherWelcomeDismissed=!0,this.render();else if(n.closest(".launcher"))this.toggle();else if(n.closest(".maximize-btn"))this.toggleMaximize();else if(n.closest(".minimize-btn"))this.minimize();else if(n.closest(".close-btn"))this.close();else if(n.closest(".send-btn"))this.sendMessage();else if(n.closest(".attach-btn"))this.fileInputEl?.click();else if(n.closest(".agent-media-accept"))this.handleAgentMediaControl("call_agent_webrtc_accepted");else if(n.closest(".agent-media-reject"))this.handleAgentMediaControl("call_agent_webrtc_rejected");else if(n.closest(".agent-media-cobrowse-open")){const i=this.agentMedia?.cobrowse?.url;try{i&&new URL(i).protocol==="https:"&&window.open(i,"_blank","noopener,noreferrer")}catch{this.mediaControlError="The co-browse URL is not safe to open.",this.render()}}}),this.shadow.addEventListener("mousedown",e=>{e.target.closest(".resize-handle, .resize-hit-area")&&this.startResize(e)}),this.shadow.addEventListener("change",e=>{const n=e.target;n instanceof HTMLInputElement&&n.classList.contains("attachment-input")&&(this.handleAttachmentFiles(ei(n.files)),n.value="")}),this.shadow.addEventListener("input",e=>{const n=e.target;n.classList.contains("input-field")&&(this.noteUserTyping(n.value),this.updateSendButton())}),this.shadow.addEventListener("focusout",e=>{e.target.classList.contains("input-field")&&this.stopUserTyping()}),this.shadow.addEventListener("keydown",e=>{const n=e.target,i=e;n.classList.contains("input-field")&&i.key==="Enter"&&!i.shiftKey&&(e.preventDefault(),this.sendMessage())}),this.shadow.addEventListener("paste",e=>{if(!e.target.classList.contains("input-field"))return;const i=Tc(e);i.length!==0&&(e.preventDefault(),this.handleAttachmentFiles(i))}),this.shadow.addEventListener("dragenter",e=>{const n=e;this.shouldHandleAttachmentDrop(n)&&(n.preventDefault(),this.setAttachmentDragActive(!0))}),this.shadow.addEventListener("dragover",e=>{const n=e;this.shouldHandleAttachmentDrop(n)&&(n.preventDefault(),this.setAttachmentDragActive(!0))}),this.shadow.addEventListener("dragleave",()=>{this.setAttachmentDragActive(!1)}),this.shadow.addEventListener("drop",e=>{const n=e;if(!this.shouldHandleAttachmentDrop(n)){this.setAttachmentDragActive(!1);return}n.preventDefault(),this.setAttachmentDragActive(!1),this.handleAttachmentFiles(Ac(n))}))}startResize(e){if(!Zn(this.parseTheme())||this.isMaximized||!this.container)return;e.preventDefault();const n=gn(this.getAttribute("position")),i=this.container.getBoundingClientRect(),s=i.width||this.widgetSize?.width||ys,r=i.height||this.widgetSize?.height||vs;this.resizeSession={startClientX:e.clientX,startClientY:e.clientY,startWidth:s,startHeight:r,...Ss(n)},this.container.classList.add("resizing"),document.body.style.cursor=`${this.resizeSession.verticalEdge==="top"?"n":"s"}${this.resizeSession.horizontalEdge==="left"?"w":"e"}-resize`,document.body.style.userSelect="none",document.addEventListener("mousemove",this.handleResizeMove),document.addEventListener("mouseup",this.handleResizeEnd)}handleResizeMove=e=>{!this.resizeSession||!this.container||(this.widgetSize=Sc(this.resizeSession,e.clientX,e.clientY),this.container.style.width=`${this.widgetSize.width}px`,this.container.style.height=`${this.widgetSize.height}px`)};handleResizeEnd=()=>{this.stopResizeTracking()};stopResizeTracking(){this.resizeSession&&(this.resizeSession=null,this.container?.classList.remove("resizing"),document.body.style.cursor="",document.body.style.userSelect="",document.removeEventListener("mousemove",this.handleResizeMove),document.removeEventListener("mouseup",this.handleResizeEnd))}async open(){const e=this.isMinimized;this.isMinimized=!1,this.shouldAnimateOpen=e;const n=this.resolveCapabilityState().effectiveMode==="chat";this.isConnecting=n&&!this.isComposerReady(),this.render(),n&&(this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded(),await this.ensureSDKInitialized())}minimize(){this.stopUserTyping(),this.isMinimized=!0,this.isMaximized=!1,this.render()}maximize(){this.isMinimized||this.isMaximized||(this.isMaximized=!0,this.render())}restore(){this.isMaximized&&(this.isMaximized=!1,this.render())}toggleMaximize(){this.isMaximized?this.restore():this.maximize()}close(){this.invalidateSdkState({preserveRuntimeWidgetConfig:!0,endSession:!0}),this.isMinimized=!0,this.isMaximized=!1,this.render()}toggle(){this.isMinimized?this.open():this.minimize()}getSDK(){return this.sdk}async initializeSDK(){const e=this.bootstrapLifecycle.generation;let n;try{n=Ht(this)}catch(r){this.setConnectingState(!1),this.showError(r instanceof Error?r.message:String(r));return}const i=this.bootstrapLifecycle.takeSdkForInitialization(n),s=i.chat();this.initializingSdk=i,this.sdk=i,this.chat=s,this.bindSdkLifecycle(i),this.setupChatHandlers();try{if(await i.connect(),!this.bootstrapLifecycle.isCurrentGeneration(e)){this.ownsSdkInstance(i)&&i.disconnect();return}this.isConnecting=!1,this.contactCenter=i.contactCenter(),this.contactCenterDisposers=[this.contactCenter.on("stateChange",r=>{r.status==="error"&&(this.mediaControlPending=null,this.mediaControlError=r.error?.message??r.reason??"Media call failed",this.render())}),this.contactCenter.on("callEnded",()=>{this.mediaControlPending=null,this.agentMedia=null,this.render()})],this.bootstrapLifecycle.settleRuntimeWidgetConfig(i.getSessionScope()?.widgetConfig),this.render(),this.updateSendButton()}catch(r){if(this.ownsSdkInstance(i)&&i.disconnect(),!this.bootstrapLifecycle.isCurrentGeneration(e))return;this.sdk=null,this.chat=null,this.isConnecting=!1,this.clearSdkLifecycle(),this.clearChatHandlers(),this.render(),this.showError(`Failed to connect: ${r instanceof Error?r.message:String(r)}`),this.updateSendButton()}finally{this.initializingSdk===i&&(this.initializingSdk=null)}}async ensureSDKInitialized(){if(this.resolveCapabilityState().effectiveMode==="chat"&&!this.sdk){if(this.sdkInitialization){await this.sdkInitialization;return}this.setConnectingState(!0),this.sdkInitialization=this.initializeSDK().finally(()=>{this.sdkInitialization=null}),await this.sdkInitialization}}invalidateSdkState(e={}){const n=[],i=s=>{!s||n.includes(s)||(e.endSession?s.endSession():s.disconnect(),n.push(s))};i(this.bootstrapLifecycle.reset(e)),this.sdkInitialization=null,this.clearSdkLifecycle(),this.clearChatHandlers(),this.stopUserTyping(),this.clearTypingIndicator(),this.clearStatusIndicator(),this.isConnecting=!1,this.initializingSdk&&(i(this.initializingSdk),this.initializingSdk=null),this.sdk&&(i(this.sdk),this.sdk=null);for(const s of this.contactCenterDisposers)s();this.contactCenterDisposers=[],this.contactCenter=null,this.chat=null,this.agentMedia=null,this.mediaControlPending=null,this.mediaControlError=null,this.pendingAttachmentIds=[],this.pendingAttachmentNames=[],this.pendingAttachmentRefs=[],this.isUploadingAttachment=!1}ownsSdkInstance(e){return this.bootstrapLifecycle.ownsSdk(e)||this.initializingSdk===e||this.sdk===e}resolveCapabilityState(){return Es(this,"chat")}isComposerReady(){return this.sdk?.isConnected()===!0}canUploadAttachments(){if(!Cc(this.parseTheme())||!this.isComposerReady()||!this.sdk||typeof this.sdk.getSessionScope!="function")return!1;const e=this.sdk.getSessionScope()?.permissions;return Array.isArray(e)&&e.includes("attachment:write")}shouldShowConnectingState(){return this.isConnecting&&!this.isComposerReady()}getHeaderStatus(){if(!this.shouldShowConnectingState())return;const e=this.bootstrapLifecycle.runtimeWidgetConfig?.connectingStatusText;return typeof e=="string"&&e.trim().length>0?e:"Connecting ..."}setConnectingState(e){this.isConnecting!==e&&(this.isConnecting=e,this.isMinimized||(this.render(),this.updateSendButton()))}bindSdkLifecycle(e){this.clearSdkLifecycle(),this.sdkLifecycleDisposers=[e.on("connected",()=>{this.setConnectingState(!1),this.updateSendButton()}),e.on("disconnected",()=>{this.setConnectingState(!1),this.clearTypingIndicator(),this.clearStatusIndicator(),this.updateSendButton()}),e.on("sessionEnd",()=>{this.setConnectingState(!1),this.clearTypingIndicator(),this.clearStatusIndicator(),this.updateSendButton()})]}clearSdkLifecycle(){for(const e of this.sdkLifecycleDisposers)e();this.sdkLifecycleDisposers=[]}setupChatHandlers(){if(!this.chat)return;this.clearChatHandlers();const e=n=>{typeof n=="function"&&this.chatHandlerDisposers.push(n)};e(this.chat.on("message",n=>{this.addMessage(n)})),e(this.chat.on("messagesReplaced",()=>{this.reconcileMessages()})),e(this.chat.on("messageChunk",({messageId:n,chunk:i})=>{this.appendToLastMessage(n,i)})),e(this.chat.on("responseCancelled",({messageId:n,ownsCurrentResponse:i})=>{n&&this.messagesEl?.querySelector(`.message.streaming[data-id="${n}"]`)?.remove(),i!==!1&&this.setTypingIndicator(!1)})),e(this.chat.on("typing",({isTyping:n})=>{this.setTypingIndicator(n)})),e(this.chat.on("statusUpdate",({text:n})=>{this.setStatusIndicator(n)})),e(this.chat.on("statusClear",()=>{this.setStatusIndicator(null)})),e(this.chat.on("error",({error:n})=>{/agent media control|media control/i.test(n.message)&&(this.mediaControlPending=null,this.mediaControlError="The media control was rejected by the server.",this.render()),this.showError(n.message)})),e(this.chat.on("agentMedia",n=>{const i=xt(n);this.agentMedia=i==="callInvite"||i==="coBrowseInvite"||i==="screenShare"?n:null,this.mediaControlPending=null,this.mediaControlError=null,this.render()}))}clearChatHandlers(){for(const e of this.chatHandlerDisposers)e();this.chatHandlerDisposers=[]}noteUserTyping(e){if(this.chat){if(e.trim().length===0){this.stopUserTyping();return}this.userTypingActive||(this.userTypingActive=!0,this.chat.sendUserPresence?.("typing")),this.userTypingIdleTimer&&clearTimeout(this.userTypingIdleTimer),this.userTypingIdleTimer=setTimeout(()=>this.stopUserTyping(),vf)}}stopUserTyping(){this.userTypingIdleTimer&&(clearTimeout(this.userTypingIdleTimer),this.userTypingIdleTimer=null),this.userTypingActive&&(this.userTypingActive=!1,this.chat?.sendUserPresence?.("stop_typing"))}async sendMessage(){if(!this.inputEl||!this.chat)return;const e=this.inputEl.value.trim(),n=[...this.pendingAttachmentIds],i=[...this.pendingAttachmentNames],s=[...this.pendingAttachmentRefs];if(!(!e&&n.length===0)&&!this.isUploadingAttachment){this.stopUserTyping(),this.inputEl.value="",this.pendingAttachmentIds=[],this.pendingAttachmentNames=[],this.pendingAttachmentRefs=[],this.updateSendButton();try{n.length>0?await this.chat.send(e,{attachmentIds:n,attachments:s}):await this.chat.send(e)}catch(r){this.pendingAttachmentIds=n,this.pendingAttachmentNames=i,this.pendingAttachmentRefs=s,this.renderWithComposerDraft(""),this.showError(r instanceof Error?r.message:String(r))}}}handleAttachmentFiles(e){if(e.length!==0){if(!this.chat||!this.canUploadAttachments()){this.showError("Attachment upload is not available for this session");return}this.uploadAttachmentFiles(e)}}async uploadAttachmentFiles(e){if(!(!this.chat||e.length===0)){this.isUploadingAttachment=!0,this.renderWithComposerDraft();try{for(const n of e)try{const i=await this.chat.uploadAttachment(n);this.pendingAttachmentIds.push(i),this.pendingAttachmentNames.push(n.name||"Attachment"),this.pendingAttachmentRefs.push(Pr(i,n)),this.renderWithComposerDraft()}catch(i){const s=i instanceof Error?i.message:String(i);this.showError(`Upload failed: ${s}`)}}finally{this.isUploadingAttachment=!1,this.renderWithComposerDraft()}}}shouldHandleAttachmentDrop(e){const n=e.target;return this.canUploadAttachments()&&Ic(e)&&!!n?.closest(".composer-shell")}setAttachmentDragActive(e){this.shadow.querySelector(".input-area")?.classList.toggle("dragging-attachments",e)}renderWithComposerDraft(e=this.inputEl?.value??""){this.render(),this.inputEl&&(this.inputEl.value=e),this.updateSendButton()}reconcileMessages(){if(!this.messagesEl){this.render();return}const e=this.chat?.getMessages,n=typeof e=="function"?e.call(this.chat):[];if(n.length===0){this.render();return}for(const i of n){const s=this.messagesEl.querySelector(`.message[data-id="${i.id}"]`),r=i.role==="system"&&(i.metadata?.errorCode==="auth_challenge"||i.metadata?.errorCode==="auth_required"),o=s?.getAttribute("data-pending-render")==="true"&&i.pendingRender!==!0;(!s||r||o)&&this.addMessage(i)}}addMessage(e){if(!this.messagesEl||!this.shouldShowActivityUpdates()&&uc(e))return;const n=this.isNearBottom(),i=e.role==="system"&&(e.metadata?.errorCode==="auth_challenge"||e.metadata?.errorCode==="auth_required");i||this.clearWelcomePlaceholder(),this.clearTypingIndicator(),this.clearStatusIndicator();const s=this.messagesEl.querySelector(`.message.streaming[data-id="${e.id}"]`);s&&s.remove();const r=document.createElement("div");r.setAttribute("data-id",e.id),e.pendingRender&&r.setAttribute("data-pending-render","true");let o=null;if(hc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(i&&Mc(r,e,this.chat)){this.insertMessageEl(r,e.id,n);return}if(e.role==="assistant"&&oc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&cc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&lc(r,e,this.chat)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(dc(r,e,{onOpen:({attachment:l})=>{this.chat&&this.chat.openAttachment(l).catch(u=>{this.showError(u instanceof Error?u.message:String(u))})}})){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&ns(e)){r.className=`message ${e.role} rich`;const l=e.actions?.renderId,u=this.chat;is(r,e,{onAction:os(u),submitFeedback:h=>u?u.submitFeedback({messageId:e.id,...h,...l?{actionRenderId:l}:{}}):Promise.reject(Object.assign(new Error("Chat client not initialized"),{code:"NOT_CONNECTED"}))}),o=Da(r,e.id)}else e.role==="assistant"&&e.content?(r.className=`message ${e.role} message-markdown`,r.innerHTML=Ne(qn(e.content,e.citations))):(r.className=`message ${e.role}`,r.textContent=e.content);if(e.role==="assistant"&&e.citations?.length){const l=ts(e.citations);l&&r.appendChild(l)}const a=o&&!Pa(r)?o:r;a===o&&(a.classList.add("message"),a.setAttribute("data-id",e.id)),this.insertMessageEl(a,e.id,n),za(this.messagesEl,a,o,e.id);let c=o??a;if(pc(this)&&ms(e)){this.messagesEl.querySelector(`.message-feedback[data-message-id="${e.id}"]`)?.remove();const l=document.createElement("div");mc(l,e,this.chat);const u=l.firstElementChild;u instanceof HTMLElement&&((o??a).insertAdjacentElement("afterend",u),c=u)}Oe(this.messagesEl,c,e,this.parseTheme(),a)}insertMessageEl(e,n,i){if(!this.messagesEl)return;const s=this.messagesEl.querySelector(`.message[data-id="${n}"]:not(.streaming)`);if(s){s.replaceWith(e);return}this.messagesEl.appendChild(e),i&&this.scrollToBottom()}isNearBottom(){const e=this.messagesEl;return e?e.scrollHeight-e.scrollTop-e.clientHeight<80:!0}appendToLastMessage(e,n){if(!this.messagesEl)return;this.clearWelcomePlaceholder(),this.clearStatusIndicator();let i=this.messagesEl.querySelector(`.message.streaming[data-id="${e}"]`);i||(i=document.createElement("div"),i.className="message assistant streaming message-markdown",i.setAttribute("data-id",e),this.messagesEl.appendChild(i));const s=(i.dataset.raw??"")+n;i.dataset.raw=s,i.innerHTML=Ne(qn(s)),this.scrollToBottom()}setTypingIndicator(e){if(this.messagesEl&&(this.clearTypingIndicator(),e)){this.clearStatusIndicator();const n=document.createElement("div");n.className="typing-indicator",n.innerHTML=`
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      `,this.messagesEl.appendChild(n),this.scrollToBottom()}}setStatusIndicator(e){if(this.messagesEl&&(this.clearStatusIndicator(),e)){this.clearWelcomePlaceholder(),this.clearTypingIndicator();const n=document.createElement("div");n.className="status-indicator",n.textContent=e,this.messagesEl.appendChild(n),this.scrollToBottom()}}clearTypingIndicator(){this.messagesEl&&this.messagesEl.querySelector(".typing-indicator")?.remove()}clearStatusIndicator(){this.messagesEl&&this.messagesEl.querySelector(".status-indicator")?.remove()}showError(e){if(console.error("[ChatWidget]",e),this.messagesEl){this.clearWelcomePlaceholder(),this.clearStatusIndicator();const n=document.createElement("div");n.className="message system",n.style.color="#ef4444",n.textContent=e,this.messagesEl.appendChild(n),this.scrollToBottom()}}syncComposerHeight(){if(!this.inputEl)return;this.inputEl.style.height="auto";const e=Math.min(Math.max(this.inputEl.scrollHeight,30),120);this.inputEl.style.height=`${e}px`,this.inputEl.style.overflowY=this.inputEl.scrollHeight>120?"auto":"hidden"}updateSendButton(){if(this.sendBtn&&this.inputEl){this.syncComposerHeight();const e=this.isComposerReady(),n=this.inputEl.value.trim().length>0||this.pendingAttachmentIds.length>0;this.inputEl.disabled=!e,this.sendBtn.disabled=!e||this.isUploadingAttachment||!n,this.attachBtn&&(this.attachBtn.disabled=!this.canUploadAttachments()||this.isUploadingAttachment),this.fileInputEl&&(this.fileInputEl.disabled=!this.canUploadAttachments()||this.isUploadingAttachment)}}clearWelcomePlaceholder(){if(this.messagesEl)for(const e of this.messagesEl.querySelectorAll(".welcome-placeholder"))e.remove()}scrollToBottom(){this.messagesEl&&(this.messagesEl.scrollTop=this.messagesEl.scrollHeight)}parseTheme(){return xs(this.getAttribute("theme"),this.bootstrapLifecycle.runtimeWidgetConfig,"ChatWidget")}shouldShowActivityUpdates(){return this.sdk?.getSessionScope()?.showActivityUpdates===!0}}typeof customElements<"u"&&!customElements.get("agent-chat")&&customElements.define("agent-chat",_c);const wf=3e3;function Ef(t,e={}){return Object.entries(e).reduce((n,[i,s])=>n.split(`{${i}}`).join(String(s)),I(t))}function ti(t,e,n){const i=t&&typeof t=="object"?t:void 0;return{code:typeof i?.code=="string"?i.code:e,message:t instanceof Error?t.message:typeof i?.message=="string"?i.message:I(n),retryable:i?.retryable===!0}}class Rc extends HTMLElement{bootstrapTokenProvider;continuityInvitationCode;continuityInvitationSurface="web";sdk=null;initializingSdk=null;sdkInitialization=null;sdkLifecycleDisposers=[];chatHandlerDisposers=[];chat=null;agentMedia=null;contactCenter=null;mediaControlPending=null;mediaControlError=null;voice=null;bootstrapLifecycle;shadow;isMinimized=!0;isMaximized=!1;launcherWelcomeDismissed=!1;isInitialized=!1;eventListenersBound=!1;shouldAnimateOpen=!1;isConnecting=!1;currentMode="chat";voiceState="idle";currentTranscript="";userTypingActive=!1;userTypingIdleTimer=null;widgetSize=null;resizeSession=null;lastThought=null;statusMessage=null;discoveredSession=null;isInLiveSession=!1;isJoiningLiveSession=!1;autoJoinAttemptedSessionId=null;liveSyncUnsubscribe=null;liveSessionEndedUnsubscribe=null;liveParticipantChangeUnsubscribe=null;joinedLiveSessionId=null;liveSessionError=null;isGrantingLiveSyncConsent=!1;continuityExchange=null;continuityExchangePromise=null;continuityExchangeKey=null;container=null;messagesEl=null;inputEl=null;sendBtn=null;attachBtn=null;fileInputEl=null;pendingAttachmentIds=[];pendingAttachmentNames=[];pendingAttachmentRefs=[];isUploadingAttachment=!1;static get observedAttributes(){return[...Xn,...Jn,...Qn,"position","theme","mode","placeholder","enable-feedback","continuity-invitation","continuity-surface"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.bootstrapLifecycle=new ws({element:this,isInitializationPending:()=>!!(this.initializingSdk||this.sdkInitialization),render:()=>this.render()})}connectedCallback(){this.reconcileModeWithCapabilities(),this.render(),this.setupEventListeners(),this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded()}disconnectedCallback(){this.stopResizeTracking(),this.invalidateSdkState()}attributeChangedCallback(e,n,i){if(n===i||!this.isInitialized)return;const s=gs.has(e),r=s&&!this.isMinimized&&this.isConnected;if(s&&(this.invalidateSdkState(),this.render()),s){(async()=>{const o=this.bootstrapLifecycle.generation;await this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded({renderOnSettled:!r}),this.bootstrapLifecycle.isCurrentGeneration(o)&&r&&(await this.ensureSDKInitialized(),this.refreshLiveSessionDiscovery())})();return}this.render()}render(){const e=this.bootstrapLifecycle.runtimeWidgetConfig,n=this.reconcileModeWithCapabilities(),i=gn(this.getAttribute("position")),s=this.parseTheme(),r=typeof s.launcherWelcomeMessage=="string"?s.launcherWelcomeMessage:void 0,o=e?.launcherWelcomeMessage??r??Va,a=e?.placeholderText||this.getAttribute("placeholder")||"Type a message...",c=o?Ne(o):"",l=ae(a),u=this.getAttribute("show-branding")!=="false",h=this.getAttribute("mode"),g=Bm(s,i);return this.shadow.innerHTML=`
      <style>${g}</style>
      ${this.isMinimized?this.renderLauncher(s,!1,c):""}
      ${this.isMinimized?"":this.renderWidget(s,l,u,h,n,i)}
      ${this.isMinimized?"":this.renderLauncher(s,!0,c)}
    `,this.bindElements(),nc(this.shadow),!this.isMinimized&&n.effectiveMode&&(n.effectiveMode==="chat"||h==="unified"&&this.isInLiveSession)&&this.restoreRenderedMessages(),this.isInitialized=!0,this.clearConsumedOpenAnimation(),!0}renderLauncher(e,n=!1,i=""){const o=`
      <button class="${n?"launcher panel-launcher":"launcher"}" type="button" aria-label="${n?"Minimize assistant":"Open assistant"}" data-launcher-variant="${Za(e)}">
        ${ec(e)}
      </button>
    `,a=!n&&!this.launcherWelcomeDismissed&&Ja(e,i)?Qa(e,i):"";return n?o:`<div class="launcher-stack">${a}${o}</div>`}renderWidget(e,n,i,s,r,o){const a=r.effectiveMode,c=s==="unified"&&this.isInLiveSession;return a?`
      <div class="${this.getWidgetContainerClass()}"${this.shouldShowConnectingState()?' aria-busy="true"':""}${this.getWidgetContainerStyleAttribute()}>
        <div class="header">
          ${Kn(e,void 0,this.getHeaderStatus())}
          ${c?'<span class="live-badge">LIVE</span>':""}
          ${this.renderHeaderActions()}
        </div>

        ${this.renderLiveSessionError()}
        ${this.renderContinuityState()}
        ${this.discoveredSession&&!this.isInLiveSession?this.renderJoinPrompt():""}

        ${r.showModeToggle&&!this.isInLiveSession?this.renderModeToggle():""}

        ${c?this.renderLiveSessionLayout(n):a==="chat"?this.renderChatPanel(n):this.renderVoicePanel()}

        ${i?`
          <div class="branding">
            Powered by <a href="https://www.kore.ai/ai-agent-platform" target="_blank" rel="noopener">Agent Platform — Artemis</a>
          </div>
        `:""}
        ${this.renderResizeHandle(e,o)}
      </div>
    `:`
        <div class="${this.getWidgetContainerClass()}"${this.shouldShowConnectingState()?' aria-busy="true"':""}${this.getWidgetContainerStyleAttribute()}>
          <div class="header">
            ${Kn(e,void 0,this.getHeaderStatus())}
            ${this.renderHeaderActions()}
          </div>

          <div class="messages" role="status" aria-live="polite">
            <div class="message system">
              This widget is not configured for a supported chat or voice mode in this browser.
            </div>
          </div>
          ${this.renderResizeHandle(e,o)}
        </div>
      `}getWidgetContainerClass(){return`widget-container with-panel-launcher${this.isMaximized?" maximized":""}${this.shouldAnimateOpen?" opening":""}${this.shouldShowConnectingState()?" connecting":""}`}getWidgetContainerStyleAttribute(){return!this.widgetSize||this.isMaximized?"":` style="width: ${this.widgetSize.width}px; height: ${this.widgetSize.height}px;"`}renderResizeHandle(e,n){return!Zn(e)||this.isMaximized?"":wc(n)}clearConsumedOpenAnimation(){!this.shouldAnimateOpen||this.isMinimized||(this.shouldAnimateOpen=!1,queueMicrotask(()=>{this.isMinimized||!this.shadow.querySelector(".widget-container.opening")||this.render()}))}renderHeaderActions(){return`
      <div class="header-actions">
        <button class="header-btn maximize-btn" aria-label="${this.isMaximized?"Restore":"Maximize"}">
          ${this.isMaximized?G.restore:G.maximize}
        </button>
        <button class="header-btn minimize-btn" aria-label="Minimize">
          ${G.minimize}
        </button>
        <button class="header-btn close-btn" aria-label="Close">
          ${G.close}
        </button>
      </div>
    `}renderModeToggle(){return`
      <div class="mode-toggle">
        <button class="mode-btn ${this.currentMode==="chat"?"active":""}" type="button" data-mode="chat" title="Chat mode" aria-label="Chat mode" aria-pressed="${this.currentMode==="chat"}">
          ${G.chat} Chat
        </button>
        <button class="mode-btn ${this.currentMode==="voice"?"active":""}" type="button" data-mode="voice" title="Voice mode" aria-label="Voice mode" aria-pressed="${this.currentMode==="voice"}">
          ${G.mic} Voice
        </button>
      </div>
    `}renderChatPanel(e){return`
      <div class="messages" role="log" aria-live="polite">${this.renderAgentMediaCard()}</div>

      ${kc({placeholderText:e,isComposerReady:this.isChatComposerReady(),canUploadAttachments:this.canUploadAttachments(),isUploadingAttachment:this.isUploadingAttachment,pendingAttachmentNames:this.pendingAttachmentNames})}
    `}renderAgentMediaCard(){if(!this.agentMedia)return"";const e=xt(this.agentMedia);if(e==="coBrowseInvite")return`<div class="message system agent-media-request" role="alert" data-media-kind="cobrowse">
        <strong>Incoming co-browse request</strong><div>An agent is requesting to view the approved co-browse page.</div>
        ${this.agentMedia.cobrowse?.url?'<button type="button" class="agent-media-cobrowse-open">Open co-browse</button>':"<div>Co-browse URL unavailable.</div>"}
      </div>`;if(e==="screenShare")return`<div class="message system agent-media-request" role="alert" data-media-kind="screen_share">
        <strong>Incoming screen-share request</strong><div>The agent requested screen sharing. Browser/provider negotiation is required before sharing can start.</div>
      </div>`;if(e!=="callInvite")return"";const n=this.agentMedia.callType==="video"?"video":"audio",i=this.mediaControlError??(this.mediaControlPending==="accepted"?"Connecting to the agent…":"An agent is requesting a call."),s=this.mediaControlPending?" disabled":"";return`<div class="message system agent-media-request" role="alert">
      <strong>Incoming ${n} call</strong><div>${ae(i)}</div>
      <button type="button" class="agent-media-accept"${s}>Accept</button>
      <button type="button" class="agent-media-reject"${s}>Reject</button>
    </div>`}handleAgentMediaControl(e){if(!this.chat||!this.agentMedia||xt(this.agentMedia)!=="callInvite")return;this.mediaControlPending=e.endsWith("accepted")?"accepted":"rejected",this.mediaControlError=null,this.render(),(this.contactCenter?e.endsWith("accepted")?this.contactCenter.acceptCall({callId:this.agentMedia.mediaSessionId,media:{video:this.agentMedia.callType==="video"}}):this.contactCenter.rejectCall(this.agentMedia.mediaSessionId,"user_rejected"):Promise.resolve().then(()=>this.chat.sendAgentMediaControl({type:e,conversationId:this.agentMedia.conversationId,mediaSessionId:this.agentMedia.mediaSessionId,callType:this.agentMedia.callType,...e.endsWith("rejected")?{reason:"user_rejected"}:{}}))).catch(i=>{this.mediaControlPending=null,this.mediaControlError=i instanceof Error?i.message:String(i),this.render()})}renderVoicePanel(){const e=this.voiceState,n=this.voiceState==="idle"?G.phone:G.phoneOff,i=this.getVoiceStateLabel(),s=this.voice?.getInfo().isMuted??!1,o=this.getAttribute("mode")==="unified"&&this.shouldShowActivityUpdates(),a=ae(this.currentTranscript);return`
      <div class="voice-panel">
        <button class="voice-btn ${e}" aria-label="${i}">
          ${n}
        </button>

        <div class="status-text">${i}</div>

        ${this.currentTranscript?`
          <div class="transcript user">"${a}"</div>
        `:""}

        ${this.voiceState!=="idle"?`
          <div class="controls">
            <button class="control-btn mute-btn ${s?"muted":""}" aria-label="${s?"Unmute":"Mute"}">
              ${s?G.micOff:G.mic}
            </button>
          </div>
        `:""}
      </div>

      ${o?this.renderContentPanel():""}
    `}renderContentPanel(){const e=this.statusMessage?ae(this.statusMessage):null,n=this.lastThought?Ne(this.lastThought.thought):null;return`
      <div class="content-panel">
        ${e?`<div class="status-message">${e}</div>`:""}
        ${n?`<div class="thought-display">${n}</div>`:""}
      </div>
    `}renderJoinPrompt(){if(!this.discoveredSession)return"";const e=this.discoveredSession.participants.length,n=I(e===1?"liveSync.participant":"liveSync.participants"),i=e>0?Ef("liveSync.availableWithParticipants",{count:e,participantLabel:n}):I("liveSync.available");return`
      <div class="join-prompt">
        <div class="join-prompt-text">
          ${ae(i)}
        </div>
        <button class="join-btn" aria-label="${ae(I("liveSync.join"))}" ${this.isJoiningLiveSession?"disabled":""}>
          ${ae(this.isJoiningLiveSession?I("liveSync.joining"):I("liveSync.join"))}
        </button>
        <button class="dismiss-join-btn" aria-label="${ae(I("liveSync.dismiss"))}">
          ${ae(I("liveSync.dismiss"))}
        </button>
      </div>
    `}renderLiveSessionError(){if(!this.liveSessionError)return"";const{code:e,message:n,retryable:i}=this.liveSessionError,r=e==="CONSENT_REQUIRED"?`<button class="live-sync-consent-btn" type="button" aria-label="${ae(I("liveSync.allow"))}"${this.isGrantingLiveSyncConsent?" disabled":""}>${ae(this.isGrantingLiveSyncConsent?I("liveSync.allowing"):I("liveSync.allow"))}</button>`:i?`<button class="live-sync-retry-btn" type="button" aria-label="${ae(I("liveSync.retryDiscovery"))}">${ae(I("liveSync.retry"))}</button>`:"";return`
      <div class="live-sync-notice" role="alert">
        <div class="live-sync-notice-text">${ae(n)}</div>
        ${r}
      </div>
    `}renderContinuityState(){if(this.continuityExchange?.surfaceMode!=="interaction_only")return"";const e=this.continuityExchange.interaction.message,n=e&&typeof e.text=="string"&&e.text.trim().length>0?e.text.trim():null;return n?`<div class="live-sync-notice continuity-interaction" role="status">${ae(n)}</div>`:""}renderLiveSessionLayout(e){const n=this.voiceState,i=this.voiceState==="idle"?G.phone:G.phoneOff,s=this.getVoiceStateLabel(),r=this.voice?.getInfo().isMuted??!1,o=ae(this.currentTranscript);return`
      <div class="live-session-layout">
        <div class="voice-controls-bar">
          <button class="voice-btn-compact ${n}" aria-label="${s}">
            ${i}
          </button>
          <div class="voice-status-compact">${s}</div>
          ${this.voiceState!=="idle"?`
            <button class="control-btn mute-btn-compact ${r?"muted":""}" aria-label="${r?"Unmute":"Mute"}">
              ${r?G.micOff:G.mic}
            </button>
          `:""}
        </div>

        ${this.currentTranscript?`
          <div class="live-transcript-preview">"${o}"</div>
        `:""}

        <div class="messages" role="log" aria-live="polite"></div>

        <div class="input-area">
          <textarea
            class="input-field"
            placeholder="${e}"
            aria-label="Type a message"
            rows="1"
          ></textarea>
          <button class="send-btn" aria-label="Send message" disabled>
            ${G.send}
          </button>
        </div>
      </div>
    `}getSourceChannelBadge(e){if(!e||!this.isInLiveSession)return"";const n=`channel-badge channel-badge-${e}`,i=e==="voice"?G.mic:G.chat;return`<span class="${n}">${i} ${e}</span>`}bindElements(){this.container=this.shadow.querySelector(".widget-container"),this.messagesEl=this.shadow.querySelector(".messages"),this.inputEl=this.shadow.querySelector(".input-field"),this.sendBtn=this.shadow.querySelector(".send-btn"),this.attachBtn=this.shadow.querySelector(".attach-btn"),this.fileInputEl=this.shadow.querySelector(".attachment-input"),this.updateSendButton()}restoreRenderedMessages(){const e=this.chat?.getMessages,n=typeof e=="function"?e.call(this.chat):[];if(n.length!==0)for(const i of n)this.addMessage(i)}setupEventListeners(){this.eventListenersBound||(this.eventListenersBound=!0,this.shadow.addEventListener("click",e=>{const n=e.target;if(n.closest(".launcher-welcome-close"))this.launcherWelcomeDismissed=!0,this.render();else if(n.closest(".launcher"))this.toggle();else if(n.closest(".maximize-btn"))this.toggleMaximize();else if(n.closest(".minimize-btn"))this.minimize();else if(n.closest(".close-btn"))this.close();else if(n.closest(".send-btn"))this.handleSendAction();else if(n.closest(".attach-btn"))this.fileInputEl?.click();else if(n.closest(".agent-media-accept"))this.handleAgentMediaControl("call_agent_webrtc_accepted");else if(n.closest(".agent-media-reject"))this.handleAgentMediaControl("call_agent_webrtc_rejected");else if(n.closest(".agent-media-cobrowse-open")){const i=this.agentMedia?.cobrowse?.url;try{i&&new URL(i).protocol==="https:"&&window.open(i,"_blank","noopener,noreferrer")}catch{this.mediaControlError="The co-browse URL is not safe to open.",this.render()}}else if(n.closest(".mode-btn")){const i=n.closest(".mode-btn").dataset.mode;this.setMode(i)}else n.closest(".voice-btn")||n.closest(".voice-btn-compact")?this.toggleVoice():n.closest(".mute-btn")||n.closest(".mute-btn-compact")?this.toggleMute():n.closest(".join-btn")?this.joinDiscoveredSession():n.closest(".dismiss-join-btn")?(this.discoveredSession=null,this.render()):n.closest(".live-sync-consent-btn")?this.grantLiveSyncConsent():n.closest(".live-sync-retry-btn")&&this.refreshLiveSessionDiscovery()}),this.shadow.addEventListener("mousedown",e=>{e.target.closest(".resize-handle, .resize-hit-area")&&this.startResize(e)}),this.shadow.addEventListener("change",e=>{const n=e.target;n instanceof HTMLInputElement&&n.classList.contains("attachment-input")&&(this.handleAttachmentFiles(ei(n.files)),n.value="")}),this.shadow.addEventListener("input",e=>{const n=e.target;n.classList.contains("input-field")&&(this.noteUserTyping(n.value),this.updateSendButton())}),this.shadow.addEventListener("focusout",e=>{e.target.classList.contains("input-field")&&this.stopUserTyping()}),this.shadow.addEventListener("keydown",e=>{const n=e.target,i=e;n.classList.contains("input-field")&&i.key==="Enter"&&!i.shiftKey&&(e.preventDefault(),this.handleSendAction())}),this.shadow.addEventListener("paste",e=>{const n=e.target;if(!n.classList.contains("input-field")||!n.closest(".composer-shell"))return;const i=Tc(e);i.length!==0&&(e.preventDefault(),this.handleAttachmentFiles(i))}),this.shadow.addEventListener("dragenter",e=>{const n=e;this.shouldHandleAttachmentDrop(n)&&(n.preventDefault(),this.setAttachmentDragActive(!0))}),this.shadow.addEventListener("dragover",e=>{const n=e;this.shouldHandleAttachmentDrop(n)&&(n.preventDefault(),this.setAttachmentDragActive(!0))}),this.shadow.addEventListener("dragleave",()=>{this.setAttachmentDragActive(!1)}),this.shadow.addEventListener("drop",e=>{const n=e;if(!this.shouldHandleAttachmentDrop(n)){this.setAttachmentDragActive(!1);return}n.preventDefault(),this.setAttachmentDragActive(!1),this.handleAttachmentFiles(Ac(n))}))}startResize(e){if(!Zn(this.parseTheme())||this.isMaximized||!this.container)return;e.preventDefault();const n=gn(this.getAttribute("position")),i=this.container.getBoundingClientRect(),s=i.width||this.widgetSize?.width||ys,r=i.height||this.widgetSize?.height||vs;this.resizeSession={startClientX:e.clientX,startClientY:e.clientY,startWidth:s,startHeight:r,...Ss(n)},this.container.classList.add("resizing"),document.body.style.cursor=`${this.resizeSession.verticalEdge==="top"?"n":"s"}${this.resizeSession.horizontalEdge==="left"?"w":"e"}-resize`,document.body.style.userSelect="none",document.addEventListener("mousemove",this.handleResizeMove),document.addEventListener("mouseup",this.handleResizeEnd)}handleResizeMove=e=>{!this.resizeSession||!this.container||(this.widgetSize=Sc(this.resizeSession,e.clientX,e.clientY),this.container.style.width=`${this.widgetSize.width}px`,this.container.style.height=`${this.widgetSize.height}px`)};handleResizeEnd=()=>{this.stopResizeTracking()};stopResizeTracking(){this.resizeSession&&(this.resizeSession=null,this.container?.classList.remove("resizing"),document.body.style.cursor="",document.body.style.userSelect="",document.removeEventListener("mousemove",this.handleResizeMove),document.removeEventListener("mouseup",this.handleResizeEnd))}async open(){const e=this.isMinimized;this.isMinimized=!1,this.shouldAnimateOpen=e;const n=!!this.reconcileModeWithCapabilities().effectiveMode;if(this.isConnecting=n&&!this.isSdkConnected(),this.render(),!n)return;this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded(),await this.ensureSDKInitialized();const i=this.getContinuityInvitationCode(),s=i?`${this.getContinuitySurface()}:${i}`:null;if(s&&this.continuityExchangeKey!==s&&(this.continuityExchange=null,this.continuityExchangeKey=null),i&&!this.continuityExchange){await this.exchangeContinuityInvitation(i,this.getContinuitySurface());return}this.refreshLiveSessionDiscovery()}async continueFromInvitation(e,n=this.getContinuitySurface()){const i=e?.trim()||this.getContinuityInvitationCode();if(!i)throw new TypeError("A continuity invitation code is required.");this.continuityInvitationCode=i,this.continuityInvitationSurface=n;const s=`${n}:${i}`;if(this.continuityExchangeKey!==s&&(this.continuityExchange=null,this.continuityExchangeKey=null),await this.open(),!this.continuityExchange)throw new Error("Continuity invitation was not exchanged.");return this.continuityExchange}minimize(){this.voice&&this.voiceState!=="idle"&&this.voice.stop(),this.stopUserTyping(),this.isMinimized=!0,this.isMaximized=!1,this.render()}maximize(){this.isMinimized||this.isMaximized||(this.isMaximized=!0,this.render())}restore(){this.isMaximized&&(this.isMaximized=!1,this.render())}toggleMaximize(){this.isMaximized?this.restore():this.maximize()}close(){this.invalidateSdkState({preserveRuntimeWidgetConfig:!0,endSession:!0}),this.isMinimized=!0,this.isMaximized=!1,this.render()}toggle(){this.isMinimized?Promise.resolve(this.open()).catch(()=>{}):this.minimize()}setMode(e){this.reconcileModeWithCapabilities().allowedModes.includes(e)&&this.currentMode!==e&&(this.currentMode==="voice"&&this.voice&&this.voiceState!=="idle"&&this.voice.stop(),this.currentMode==="chat"&&this.stopUserTyping(),this.currentMode=e,this.render())}getSDK(){return this.sdk}async refreshLiveSessionDiscovery(){if((this.getAttribute("mode")||"unified")!=="unified"||this.isInLiveSession)return this.discoveredSession;const n=this.sdk,i=n?.getActiveLiveSessionId?.();if(!n||!n.isConnected()||i)return null;const s=n.discoverLiveSession?.bind(n);if(!s)return null;try{const r=await s();if(n!==this.sdk||this.isInLiveSession)return null;this.liveSessionError=null;const o=this.discoveredSession;return this.discoveredSession=r,r?this.autoJoinAttemptedSessionId!==r.sessionId&&(this.autoJoinAttemptedSessionId=null):this.autoJoinAttemptedSessionId=null,o!==r&&this.render(),r?.joinMode==="auto"&&this.autoJoinAttemptedSessionId!==r.sessionId&&!this.isJoiningLiveSession&&(this.autoJoinAttemptedSessionId=r.sessionId,await this.joinDiscoveredSession()),r}catch(r){return n!==this.sdk||this.isInLiveSession||(this.liveSessionError=ti(r,"LIVE_SESSION_DISCOVERY_FAILED","liveSync.discoveryFailed"),this.discoveredSession=null,this.render()),null}}async grantLiveSyncConsent(){if(!(!this.sdk||this.isGrantingLiveSyncConsent)){this.isGrantingLiveSyncConsent=!0,this.render();try{await this.sdk.grantOmnichannelConsent({capability:"live_transcript_sync"}),this.liveSessionError=null,await this.refreshLiveSessionDiscovery()}catch(e){this.liveSessionError=ti(e,"CONSENT_REQUEST_FAILED","liveSync.consentUpdateFailed")}finally{this.isGrantingLiveSyncConsent=!1,this.render()}}}async initializeSDK(){const e=this.bootstrapLifecycle.generation;let n;try{n=Ht(this)}catch(r){this.setConnectingState(!1),this.showError(r instanceof Error?r.message:String(r));return}const i=this.bootstrapLifecycle.takeSdkForInitialization(n),s=i.chat();this.initializingSdk=i,this.sdk=i,this.chat=s,this.bindSdkLifecycle(i),this.setupChatHandlers();try{if(await i.connect(),!this.bootstrapLifecycle.isCurrentGeneration(e)){this.ownsSdkInstance(i)&&i.disconnect();return}this.isConnecting=!1,this.contactCenter=i.contactCenter(),this.bootstrapLifecycle.settleRuntimeWidgetConfig(i.getSessionScope()?.widgetConfig);const r=i.voice();this.voice=r,this.setupVoiceHandlers(),this.render(),this.updateSendButton()}catch(r){if(this.ownsSdkInstance(i)&&i.disconnect(),!this.bootstrapLifecycle.isCurrentGeneration(e))return;this.sdk=null,this.chat=null,this.contactCenter=null,this.agentMedia=null,this.voice=null,this.isConnecting=!1,this.clearSdkLifecycle(),this.clearChatHandlers(),this.render(),this.showError("Failed to connect: "+(r instanceof Error?r.message:String(r))),this.updateSendButton()}finally{this.initializingSdk===i&&(this.initializingSdk=null)}}async ensureSDKInitialized(){if(this.reconcileModeWithCapabilities().effectiveMode&&!this.sdk){if(this.sdkInitialization){await this.sdkInitialization;return}this.setConnectingState(!0),this.sdkInitialization=this.initializeSDK().finally(()=>{this.sdkInitialization=null}),await this.sdkInitialization}}invalidateSdkState(e={}){const n=[],i=s=>{!s||n.includes(s)||(e.endSession?s.endSession():s.disconnect(),n.push(s))};i(this.bootstrapLifecycle.reset(e)),this.sdkInitialization=null,this.clearSdkLifecycle(),this.clearChatHandlers(),this.stopUserTyping(),this.clearTypingIndicator(),this.clearStatusIndicator(),this.isConnecting=!1,this.liveSyncUnsubscribe&&(this.liveSyncUnsubscribe(),this.liveSyncUnsubscribe=null),this.liveSessionEndedUnsubscribe&&(this.liveSessionEndedUnsubscribe(),this.liveSessionEndedUnsubscribe=null),this.liveParticipantChangeUnsubscribe&&(this.liveParticipantChangeUnsubscribe(),this.liveParticipantChangeUnsubscribe=null),this.voice&&(typeof this.voice.disableLiveSync=="function"&&this.voice.disableLiveSync(),this.voice.stop()),this.initializingSdk&&(i(this.initializingSdk),this.initializingSdk=null),this.sdk&&(i(this.sdk),this.sdk=null),this.chat=null,this.contactCenter=null,this.agentMedia=null,this.mediaControlPending=null,this.mediaControlError=null,this.voice=null,this.voiceState="idle",this.currentTranscript="",this.lastThought=null,this.statusMessage=null,this.discoveredSession=null,this.isInLiveSession=!1,this.isJoiningLiveSession=!1,this.joinedLiveSessionId=null,this.autoJoinAttemptedSessionId=null,this.liveSessionError=null,this.isGrantingLiveSyncConsent=!1,this.continuityExchange=null,this.continuityExchangePromise=null,this.continuityExchangeKey=null,this.pendingAttachmentIds=[],this.pendingAttachmentNames=[],this.pendingAttachmentRefs=[],this.isUploadingAttachment=!1}ownsSdkInstance(e){return this.bootstrapLifecycle.ownsSdk(e)||this.initializingSdk===e||this.sdk===e}reconcileModeWithCapabilities(){const e=this.getAttribute("mode"),i=Es(this,e==="chat"||e==="voice"?e:"unified",this.currentMode);return this.currentMode==="voice"&&i.effectiveMode!=="voice"&&this.voice&&this.voice.stop(),i.effectiveMode&&(this.currentMode=i.effectiveMode),i}isChatComposerReady(){return this.isSdkConnected()}canUploadAttachments(){if(!Cc(this.parseTheme())||!this.isChatComposerReady()||!this.sdk||typeof this.sdk.getSessionScope!="function")return!1;const e=this.sdk.getSessionScope()?.permissions;return Array.isArray(e)&&e.includes("attachment:write")}isSdkConnected(){return this.sdk?.isConnected()===!0}shouldShowConnectingState(){return this.isConnecting&&!this.isSdkConnected()}getHeaderStatus(){if(!this.shouldShowConnectingState())return;const e=this.bootstrapLifecycle.runtimeWidgetConfig?.connectingStatusText;return typeof e=="string"&&e.trim().length>0?e:"Connecting ..."}setConnectingState(e){this.isConnecting!==e&&(this.isConnecting=e,this.isMinimized||(this.render(),this.updateSendButton()))}getContinuityInvitationCode(){return this.continuityInvitationCode?.trim()||this.getAttribute("continuity-invitation")?.trim()||void 0}getContinuitySurface(){return(this.getAttribute("continuity-surface")||this.continuityInvitationSurface)==="mobile"?"mobile":"web"}async exchangeContinuityInvitation(e,n){if(this.continuityExchange)return this.continuityExchange;if(this.continuityExchangePromise)return this.continuityExchangePromise;const i=this.performContinuityInvitationExchange(e,n);this.continuityExchangePromise=i;try{return await i}finally{this.continuityExchangePromise===i&&(this.continuityExchangePromise=null)}}async performContinuityInvitationExchange(e,n){if(!this.sdk)throw new Error("SDK is not initialized.");this.isConnecting=!0,this.liveSessionError=null,this.render();try{const i=this.sdk,s=await i.continueFromInvitation(e,n);return i!==this.sdk||(this.continuityExchange=s,s.joinResult&&this.applyJoinedLiveSession(s.joinResult,i,s.joinGrant?.sessionId),this.continuityExchangeKey=`${n}:${e}`,this.dispatchEvent(new CustomEvent("continuity-exchange",{detail:s}))),s}catch(i){throw this.liveSessionError=ti(i,"CONTINUITY_FAILED","liveSync.discoveryFailed"),this.dispatchEvent(new CustomEvent("continuity-error",{detail:this.liveSessionError})),i}finally{this.isConnecting=!1,this.render()}}bindSdkLifecycle(e){this.clearSdkLifecycle(),this.sdkLifecycleDisposers=[e.on("connected",()=>{this.setConnectingState(!1),this.updateSendButton()}),e.on("disconnected",()=>{this.setConnectingState(!1),this.clearTypingIndicator(),this.clearStatusIndicator(),this.updateSendButton()}),e.on("sessionEnd",()=>{this.setConnectingState(!1),this.clearTypingIndicator(),this.clearStatusIndicator(),this.updateSendButton()})]}clearSdkLifecycle(){for(const e of this.sdkLifecycleDisposers)e();this.sdkLifecycleDisposers=[]}setupChatHandlers(){if(!this.chat)return;this.clearChatHandlers();const e=n=>{typeof n=="function"&&this.chatHandlerDisposers.push(n)};e(this.chat.on("message",n=>{this.addMessage(n)})),e(this.chat.on("messagesReplaced",()=>{this.reconcileMessages()})),e(this.chat.on("messageChunk",({messageId:n,chunk:i})=>{this.appendToLastMessage(n,i)})),e(this.chat.on("responseCancelled",({messageId:n,ownsCurrentResponse:i})=>{n&&this.messagesEl?.querySelector(`.message.streaming[data-id="${n}"]`)?.remove(),i!==!1&&this.setTypingIndicator(!1)})),e(this.chat.on("typing",({isTyping:n})=>{this.setTypingIndicator(n)})),e(this.chat.on("statusUpdate",({text:n})=>{this.setStatusIndicator(n)})),e(this.chat.on("statusClear",()=>{this.setStatusIndicator(null)})),e(this.chat.on("error",({error:n})=>{this.showError(n.message)})),e(this.chat.on("agentMedia",n=>{const i=xt(n);this.agentMedia=i==="callInvite"||i==="coBrowseInvite"||i==="screenShare"?n:null,this.mediaControlPending=null,this.mediaControlError=null,this.render()}))}clearChatHandlers(){for(const e of this.chatHandlerDisposers)e();this.chatHandlerDisposers=[]}noteUserTyping(e){if(!(!this.chat||this.currentMode!=="chat"||this.isInLiveSession&&this.voiceState!=="idle")){if(e.trim().length===0){this.stopUserTyping();return}this.userTypingActive||(this.userTypingActive=!0,this.chat.sendUserPresence?.("typing")),this.userTypingIdleTimer&&clearTimeout(this.userTypingIdleTimer),this.userTypingIdleTimer=setTimeout(()=>this.stopUserTyping(),wf)}}stopUserTyping(){this.userTypingIdleTimer&&(clearTimeout(this.userTypingIdleTimer),this.userTypingIdleTimer=null),this.userTypingActive&&(this.userTypingActive=!1,this.chat?.sendUserPresence?.("stop_typing"))}setupVoiceHandlers(){this.voice&&(this.voice.on("stateChange",({state:e,previousState:n})=>{if(this.voiceState=e,e==="idle"&&n!=="idle"&&this.isInLiveSession){this.render();return}(this.currentMode==="voice"||this.isInLiveSession)&&this.render()}),this.voice.on("transcription",({text:e})=>{this.currentTranscript=e,(this.currentMode==="voice"||this.isInLiveSession)&&this.render()}),this.voice.on("thought",e=>{this.lastThought=e,this.currentMode==="voice"&&this.render()}),this.voice.on("statusUpdate",({text:e})=>{this.statusMessage=e,this.currentMode==="voice"&&this.render()}),this.voice.on("statusClear",()=>{this.statusMessage=null,this.currentMode==="voice"&&this.render()}),this.voice.on("responseEnd",({text:e})=>{this.voice?.getLastThought()&&(this.lastThought=null),this.statusMessage=null,this.currentMode==="voice"&&this.render()}),this.voice.on("error",({error:e})=>{console.error("[UnifiedWidget] Voice error:",e)}))}handleSendAction(){this.isInLiveSession&&this.voiceState!=="idle"?this.sendTypedInterrupt():this.sendMessage()}async sendMessage(){if(!this.inputEl||!this.chat)return;const e=this.inputEl.value.trim(),n=[...this.pendingAttachmentIds],i=[...this.pendingAttachmentNames],s=[...this.pendingAttachmentRefs];if(!(!e&&n.length===0)&&!this.isUploadingAttachment){this.stopUserTyping(),this.inputEl.value="",this.pendingAttachmentIds=[],this.pendingAttachmentNames=[],this.pendingAttachmentRefs=[],this.updateSendButton();try{n.length>0?await this.chat.send(e,{attachmentIds:n,attachments:s}):await this.chat.send(e)}catch(r){this.pendingAttachmentIds=n,this.pendingAttachmentNames=i,this.pendingAttachmentRefs=s,this.renderWithComposerDraft(""),this.showError(r instanceof Error?r.message:String(r))}}}handleAttachmentFiles(e){if(e.length!==0){if(this.isInLiveSession||!this.chat||!this.canUploadAttachments()){this.showError("Attachment upload is not available for this session");return}this.uploadAttachmentFiles(e)}}async uploadAttachmentFiles(e){if(!this.chat||e.length===0)return;this.isUploadingAttachment=!0,this.renderWithComposerDraft();const n=[];try{for(const i of e)try{const s=await this.chat.uploadAttachment(i);this.pendingAttachmentIds.push(s),this.pendingAttachmentNames.push(i.name||"Attachment"),this.pendingAttachmentRefs.push(Pr(s,i)),this.renderWithComposerDraft()}catch(s){const r=s instanceof Error?s.message:String(s);n.push(`Upload failed: ${r}`)}}finally{this.isUploadingAttachment=!1,this.renderWithComposerDraft()}for(const i of n)this.showError(i)}shouldHandleAttachmentDrop(e){const n=e.target;return this.canUploadAttachments()&&Ic(e)&&!!n?.closest(".composer-shell")}setAttachmentDragActive(e){this.shadow.querySelector(".input-area")?.classList.toggle("dragging-attachments",e)}renderWithComposerDraft(e=this.inputEl?.value??""){this.render(),this.inputEl&&(this.inputEl.value=e),this.updateSendButton()}sendTypedInterrupt(){if(!this.inputEl||!this.chat)return;const e=this.inputEl.value.trim();if(e){this.stopUserTyping(),this.inputEl.value="",this.updateSendButton();try{this.chat.sendTypedInterrupt(e)}catch(n){this.showError(n instanceof Error?n.message:String(n))}}}async joinDiscoveredSession(){if(!this.discoveredSession||!this.sdk||!this.chat||this.isInLiveSession||this.isJoiningLiveSession)return;const e=this.sdk,n=this.discoveredSession;this.isJoiningLiveSession=!0,this.render();try{const i=await e.joinLiveSession(n.sessionId);if(e!==this.sdk||n!==this.discoveredSession||this.isInLiveSession)return;i.success&&this.applyJoinedLiveSession(i,e,n.sessionId)}catch(i){if(e!==this.sdk||n!==this.discoveredSession)return;this.liveSessionError=ti(i,"JOIN_FAILED","liveSync.discoveryFailed")}finally{e===this.sdk&&(n===this.discoveredSession||this.isInLiveSession)&&(this.isJoiningLiveSession=!1,this.render())}}applyJoinedLiveSession(e,n,i){!e.success||!this.chat||n!==this.sdk||(this.chat.hydrateBackfill(e.backfill),this.liveSyncUnsubscribe?.(),this.liveSyncUnsubscribe=this.chat.subscribeLiveTranscript(),this.voice&&this.voice.enableLiveSync(s=>{this.sdk?.getSessionManager().publishTranscriptItem(s)}),this.liveSessionEndedUnsubscribe?.(),this.liveSessionEndedUnsubscribe=n.onLiveSessionEnded?.(s=>{this.handleLiveSessionEnded(n,s)})??null,this.liveParticipantChangeUnsubscribe?.(),this.liveParticipantChangeUnsubscribe=n.onParticipantChange?.(s=>{this.handleLiveParticipantChange(n,s)})??null,this.joinedLiveSessionId=i??null,this.isInLiveSession=!0,this.discoveredSession=null)}handleLiveSessionEnded(e,n){e!==this.sdk||!this.isInLiveSession||this.joinedLiveSessionId&&n.sessionId&&n.sessionId!==this.joinedLiveSessionId||(this.exitLiveSession(),this.render())}handleLiveParticipantChange(e,n){if(e!==this.sdk||!this.isInLiveSession||n.type!=="detached")return;const i=n.participant;i?.surface==="voice"&&(this.joinedLiveSessionId&&i.sessionId&&i.sessionId!==this.joinedLiveSessionId||(this.exitLiveSession(),this.render()))}exitLiveSession(){this.liveSyncUnsubscribe?.(),this.liveSyncUnsubscribe=null,this.liveSessionEndedUnsubscribe?.(),this.liveSessionEndedUnsubscribe=null,this.liveParticipantChangeUnsubscribe?.(),this.liveParticipantChangeUnsubscribe=null,this.voice&&typeof this.voice.disableLiveSync=="function"&&this.voice.disableLiveSync();const e=this.sdk?.getSessionManager?.();typeof e?.clearLiveSession=="function"&&e.clearLiveSession(),this.isInLiveSession=!1,this.isJoiningLiveSession=!1,this.isGrantingLiveSyncConsent=!1,this.liveSessionError=null,this.joinedLiveSessionId=null,this.discoveredSession=null,this.autoJoinAttemptedSessionId=null,this.currentTranscript=""}async toggleVoice(){if(this.voice)if(this.voiceState==="idle")try{await this.voice.start()}catch(e){console.error("[UnifiedWidget] Voice start error:",e)}else this.voice.stop()}toggleMute(){this.voice&&(this.voice.toggleMute(),this.render())}addMessage(e){if(!this.messagesEl||!this.shouldShowActivityUpdates()&&uc(e))return;const n=this.isNearBottom(),i=e.role==="system"&&(e.metadata?.errorCode==="auth_challenge"||e.metadata?.errorCode==="auth_required");i||this.clearWelcomePlaceholder(),this.clearTypingIndicator(),this.clearStatusIndicator();const s=this.messagesEl.querySelector(`.message.streaming[data-id="${e.id}"]`);s&&s.remove();const r=document.createElement("div");r.setAttribute("data-id",e.id),e.pendingRender&&r.setAttribute("data-pending-render","true");let o=null;if(hc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(i&&Mc(r,e,this.chat)){this.insertMessageEl(r,e.id,n);return}if(e.role==="assistant"&&oc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&cc(r,e)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&lc(r,e,this.chat)){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(dc(r,e,{onOpen:({attachment:l})=>{this.chat&&this.chat.openAttachment(l).catch(u=>{this.showError(u instanceof Error?u.message:String(u))})}})){this.insertMessageEl(r,e.id,n),Oe(this.messagesEl,r,e,this.parseTheme());return}if(e.role==="assistant"&&ns(e)){r.className=`message ${e.role} rich`;const l=e.actions?.renderId,u=this.chat;is(r,e,{onAction:os(u),submitFeedback:h=>u?u.submitFeedback({messageId:e.id,...h,...l?{actionRenderId:l}:{}}):Promise.reject(Object.assign(new Error("Chat client not initialized"),{code:"NOT_CONNECTED"}))}),o=Da(r,e.id)}else e.role==="assistant"&&e.content?(r.className=`message ${e.role} message-markdown`,r.innerHTML=Ne(qn(e.content,e.citations))):(r.className="message "+e.role,r.textContent=e.content);const a=this.getSourceChannelBadge(e.sourceChannel);if(a){const l=document.createElement("span");l.innerHTML=a,r.prepend(l.firstElementChild)}if(pc(this)&&ms(e)&&mc(r,e,this.chat),e.role==="assistant"&&e.citations?.length){const l=ts(e.citations);l&&r.appendChild(l)}const c=o&&!Pa(r)?o:r;c===o&&(c.classList.add("message"),c.setAttribute("data-id",e.id)),this.insertMessageEl(c,e.id,n),za(this.messagesEl,c,o,e.id),Oe(this.messagesEl,o??c,e,this.parseTheme(),c)}insertMessageEl(e,n,i){if(!this.messagesEl)return;const s=this.messagesEl.querySelector(`.message[data-id="${n}"]:not(.streaming)`);if(s){s.replaceWith(e);return}this.messagesEl.appendChild(e),i&&this.scrollToBottom()}isNearBottom(){const e=this.messagesEl;return e?e.scrollHeight-e.scrollTop-e.clientHeight<80:!0}reconcileMessages(){if(!this.messagesEl){this.render();return}const e=this.chat?.getMessages,n=typeof e=="function"?e.call(this.chat):[];if(n.length===0){this.render();return}for(const i of n){const s=this.messagesEl.querySelector(`.message[data-id="${i.id}"]`),r=i.role==="system"&&(i.metadata?.errorCode==="auth_challenge"||i.metadata?.errorCode==="auth_required"),o=s?.getAttribute("data-pending-render")==="true"&&i.pendingRender!==!0;(!s||r||o)&&this.addMessage(i)}}appendToLastMessage(e,n){if(!this.messagesEl)return;this.clearWelcomePlaceholder(),this.clearStatusIndicator();let i=this.messagesEl.querySelector(`.message.streaming[data-id="${e}"]`);i||(i=document.createElement("div"),i.className="message assistant streaming message-markdown",i.setAttribute("data-id",e),this.messagesEl.appendChild(i));const s=(i.dataset.raw??"")+n;i.dataset.raw=s,i.innerHTML=Ne(qn(s)),this.scrollToBottom()}setTypingIndicator(e){if(this.messagesEl&&(this.clearTypingIndicator(),e)){this.clearStatusIndicator();const n=document.createElement("div");n.className="typing-indicator",n.innerHTML=`
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      `,this.messagesEl.appendChild(n),this.scrollToBottom()}}setStatusIndicator(e){if(this.messagesEl&&(this.clearStatusIndicator(),e)){this.clearWelcomePlaceholder(),this.clearTypingIndicator();const n=document.createElement("div");n.className="status-indicator",n.textContent=e,this.messagesEl.appendChild(n),this.scrollToBottom()}}clearTypingIndicator(){this.messagesEl&&this.messagesEl.querySelector(".typing-indicator")?.remove()}clearStatusIndicator(){this.messagesEl&&this.messagesEl.querySelector(".status-indicator")?.remove()}showError(e){if(console.error("[UnifiedWidget]",e),this.messagesEl){this.clearWelcomePlaceholder(),this.clearStatusIndicator();const n=document.createElement("div");n.className="message system",n.style.color="#ef4444",n.textContent=e,this.messagesEl.appendChild(n),this.scrollToBottom()}}syncComposerHeight(){if(!this.inputEl)return;this.inputEl.style.height="auto";const e=Math.min(Math.max(this.inputEl.scrollHeight,30),120);this.inputEl.style.height=`${e}px`,this.inputEl.style.overflowY=this.inputEl.scrollHeight>120?"auto":"hidden"}updateSendButton(){if(this.sendBtn&&this.inputEl){this.syncComposerHeight();const e=this.isChatComposerReady(),n=this.inputEl.value.trim().length>0||!this.isInLiveSession&&this.pendingAttachmentIds.length>0;this.inputEl.disabled=!e,this.sendBtn.disabled=!e||this.isUploadingAttachment||!n,this.attachBtn&&(this.attachBtn.disabled=!this.canUploadAttachments()||this.isUploadingAttachment),this.fileInputEl&&(this.fileInputEl.disabled=!this.canUploadAttachments()||this.isUploadingAttachment)}}clearWelcomePlaceholder(){if(this.messagesEl)for(const e of this.messagesEl.querySelectorAll(".welcome-placeholder"))e.remove()}scrollToBottom(){this.messagesEl&&(this.messagesEl.scrollTop=this.messagesEl.scrollHeight)}getVoiceStateLabel(){switch(this.voiceState){case"idle":return"Tap to start voice";case"connecting":return"Connecting...";case"ready":return"Listening...";case"listening":return"Listening...";case"processing":return"Processing...";case"speaking":return"Speaking...";case"error":return"Error occurred";default:return""}}parseTheme(){return xs(this.getAttribute("theme"),this.bootstrapLifecycle.runtimeWidgetConfig,"UnifiedWidget")}shouldShowActivityUpdates(){return this.sdk?.getSessionScope()?.showActivityUpdates===!0}}typeof customElements<"u"&&!customElements.get("agent-widget")&&customElements.define("agent-widget",Rc);class Nc extends HTMLElement{bootstrapTokenProvider;sdk=null;initializingSdk=null;sdkInitialization=null;voice=null;bootstrapLifecycle;shadow;isInitialized=!1;currentState="idle";currentTranscript="";lastResponse="";lastThought=null;statusMessage=null;voiceBtn=null;statusEl=null;transcriptEl=null;muteBtn=null;static get observedAttributes(){return[...Xn,...Jn,...Qn,"position","theme","show-panel"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.bootstrapLifecycle=new ws({element:this,isInitializationPending:()=>!!(this.initializingSdk||this.sdkInitialization),render:()=>this.render()})}connectedCallback(){this.render(),this.setupEventListeners(),(async()=>{const e=this.bootstrapLifecycle.generation;if(await this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded({renderOnSettled:!1}),!!this.bootstrapLifecycle.isCurrentGeneration(e))if(this.resolveCapabilityState().effectiveMode==="voice"){if(this.getConfigErrorMessage()){this.render();return}await this.ensureSDKInitialized()}else this.render()})()}disconnectedCallback(){this.invalidateSdkState()}attributeChangedCallback(e,n,i){if(n===i||!this.isInitialized)return;const s=gs.has(e)||fc.has(e),r=s&&this.isConnected;if(s&&(this.invalidateSdkState(),this.render()),s){(async()=>{const o=this.bootstrapLifecycle.generation;if(await this.bootstrapLifecycle.ensureRuntimeWidgetConfigLoaded({renderOnSettled:!r}),!!this.bootstrapLifecycle.isCurrentGeneration(o)&&r){if(this.getConfigErrorMessage()){this.render();return}await this.ensureSDKInitialized()}})();return}this.render()}render(){const e=this.resolveCapabilityState(),n=e.effectiveMode==="voice"?this.getConfigErrorMessage():null,i=gn(this.getAttribute("position")),s=this.parseTheme(),r=qm(s,i),o=this.getAttribute("show-panel")==="true"&&this.shouldShowActivityUpdates();this.shadow.innerHTML=`
      <style>${r}</style>

      <div class="voice-container">
        ${this.renderVoiceButton(e.effectiveMode==="voice",n)}
        ${this.renderStatus(e.effectiveMode==="voice",n)}
        ${this.renderTranscript()}
        ${this.renderControls()}
        ${o?this.renderCompanionPanel():""}
      </div>
    `,this.bindElements(),this.isInitialized=!0}renderCompanionPanel(){const e=this.statusMessage?ae(this.statusMessage):null,n=this.lastThought?Ne(this.lastThought.thought):null;return`
      <div class="companion-panel">
        ${e?`<div class="status-message">${e}</div>`:""}
        ${n?`<div class="thought-display">${n}</div>`:""}
      </div>
    `}renderVoiceButton(e,n){const i=this.currentState,s=this.currentState==="idle"?G.phone:G.phoneOff,r=this.getStateLabel();return`
      <button
        class="voice-btn ${i}"
        aria-label="${r}"
        ${!e||!!n?"disabled":""}
      >
        ${s}
      </button>
    `}renderStatus(e,n){return n?`
        <div class="status-text" role="status">
          Voice widget is unavailable: ${n}
        </div>
      `:e?this.currentState==="idle"?"":`
      <div class="status-text" role="status">
        ${this.getStateLabel()}
      </div>
    `:`
        <div class="status-text" role="status">
          Voice is not available for this widget in this browser.
        </div>
      `}renderTranscript(){const e=ae(this.currentTranscript),n=ae(this.lastResponse);return this.currentState==="idle"?"":this.currentTranscript?`
        <div class="transcript user">
          "${e}"
        </div>
      `:this.lastResponse?`
        <div class="transcript">
          "${n}"
        </div>
      `:""}renderControls(){if(this.currentState==="idle")return"";const e=this.voice?.getInfo().isMuted??!1,n=e?G.micOff:G.mic;return`
      <div class="controls">
        <button class="control-btn mute-btn ${e?"muted":""}" aria-label="${e?"Unmute":"Mute"}">
          ${n}
        </button>
      </div>
    `}bindElements(){this.voiceBtn=this.shadow.querySelector(".voice-btn"),this.statusEl=this.shadow.querySelector(".status-text"),this.transcriptEl=this.shadow.querySelector(".transcript"),this.muteBtn=this.shadow.querySelector(".mute-btn")}setupEventListeners(){this.shadow.addEventListener("click",e=>{const n=e.target;n.closest(".voice-btn")?this.toggleVoice():n.closest(".mute-btn")&&this.toggleMute()})}async start(){if(this.resolveCapabilityState().effectiveMode==="voice"&&!this.getConfigErrorMessage()&&(this.voice||await this.ensureSDKInitialized(),!!this.voice))try{await this.voice.start()}catch(e){console.error("[VoiceWidget] Start error:",e)}}stop(){this.voice&&this.voice.stop()}async toggleVoice(){this.currentState==="idle"?await this.start():this.stop()}toggleMute(){this.voice&&(this.voice.toggleMute(),this.render())}static isSupported(){return Li()}getSDK(){return this.sdk}async initializeSDK(){const e=this.bootstrapLifecycle.generation;let n;try{n=Ht(this)}catch(s){console.error("[VoiceWidget] Invalid SDK config:",s),this.render();return}const i=this.bootstrapLifecycle.takeSdkForInitialization(n);this.initializingSdk=i;try{if(await i.connect(),!this.bootstrapLifecycle.isCurrentGeneration(e)){this.ownsSdkInstance(i)&&i.disconnect();return}this.bootstrapLifecycle.settleRuntimeWidgetConfig(i.getSessionScope()?.widgetConfig);const s=i.voice();this.sdk=i,this.voice=s,this.setupVoiceHandlers(),this.render()}catch(s){if(this.ownsSdkInstance(i)&&i.disconnect(),!this.bootstrapLifecycle.isCurrentGeneration(e))return;this.sdk=null,this.voice=null,console.error("[VoiceWidget] SDK init error:",s)}finally{this.initializingSdk===i&&(this.initializingSdk=null)}}async ensureSDKInitialized(){if(this.resolveCapabilityState().effectiveMode==="voice"&&!this.getConfigErrorMessage()&&!this.sdk){if(this.sdkInitialization){await this.sdkInitialization;return}this.sdkInitialization=this.initializeSDK().finally(()=>{this.sdkInitialization=null}),await this.sdkInitialization}}invalidateSdkState(){const e=[],n=i=>{!i||e.includes(i)||(i.disconnect(),e.push(i))};n(this.bootstrapLifecycle.reset()),this.sdkInitialization=null,this.voice&&this.voice.stop(),this.initializingSdk&&(n(this.initializingSdk),this.initializingSdk=null),this.sdk&&(n(this.sdk),this.sdk=null),this.voice=null,this.currentState="idle",this.currentTranscript="",this.lastResponse="",this.lastThought=null,this.statusMessage=null}ownsSdkInstance(e){return this.bootstrapLifecycle.ownsSdk(e)||this.initializingSdk===e||this.sdk===e}setupVoiceHandlers(){this.voice&&(this.voice.on("stateChange",({state:e})=>{this.currentState=e,this.render()}),this.voice.on("transcription",({text:e})=>{this.currentTranscript=e,this.render()}),this.voice.on("transcriptionFinal",({text:e})=>{this.currentTranscript=e,this.render()}),this.voice.on("responseStart",()=>{this.currentTranscript="",this.render()}),this.voice.on("responseEnd",({text:e})=>{this.lastResponse=e,this.render()}),this.voice.on("error",({error:e})=>{console.error("[VoiceWidget] Voice error:",e),this.currentState="error",this.render()}),this.voice.on("micPermissionDenied",()=>{console.error("[VoiceWidget] Microphone permission denied"),this.currentState="error",this.render()}),this.voice.on("thought",e=>{this.lastThought=e,this.render()}),this.voice.on("statusUpdate",({text:e})=>{this.statusMessage=e,this.render()}),this.voice.on("statusClear",()=>{this.statusMessage=null,this.render()}),this.voice.on("bargeIn",()=>{this.currentState="listening",this.render()}),this.voice.on("vadAvailable",({available:e})=>{e||console.warn("[VoiceWidget] VAD not available — using manual push-to-talk mode")}))}getConfigErrorMessage(){try{return Ht(this),null}catch(e){return e instanceof Error?e.message:String(e)}}getStateLabel(){switch(this.currentState){case"idle":return"Start voice";case"connecting":return"Connecting...";case"ready":return"Listening...";case"listening":return"Listening...";case"processing":return"Processing...";case"speaking":return"Speaking...";case"error":return"Error occurred";default:return""}}parseTheme(){return xs(this.getAttribute("theme"),this.bootstrapLifecycle.runtimeWidgetConfig,"VoiceWidget")}shouldShowActivityUpdates(){return this.sdk?.getSessionScope()?.showActivityUpdates===!0}resolveCapabilityState(){return Es(this,"voice")}}typeof customElements<"u"&&!customElements.get("agent-voice")&&customElements.define("agent-voice",Nc),typeof window<"u"&&(window.AgentSDK=Lt);var Cs={exports:{}},bn={};var Lc;function xf(){if(Lc)return bn;Lc=1;var t=Zo(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,r={key:!0,ref:!0,__self:!0,__source:!0};function o(a,c,l){var u,h={},g=null,S=null;l!==void 0&&(g=""+l),c.key!==void 0&&(g=""+c.key),c.ref!==void 0&&(S=c.ref);for(u in c)i.call(c,u)&&!r.hasOwnProperty(u)&&(h[u]=c[u]);if(a&&a.defaultProps)for(u in c=a.defaultProps,c)h[u]===void 0&&(h[u]=c[u]);return{$$typeof:e,type:a,key:g,ref:S,props:h,_owner:s.current}}return bn.Fragment=n,bn.jsx=o,bn.jsxs=o,bn}var Dc;function Cf(){return Dc||(Dc=1,Cs.exports=xf()),Cs.exports}var be=Cf();function Pc(t,e){return t.color??zt[e%zt.length]}function kf({data:t}){const e=Math.max(...t.map(r=>r.value),1),n=Math.max(20,Math.floor(260/t.length)-10),i=160,s=180;return be.jsx("svg",{viewBox:"0 0 300 200",className:"rich-chart-svg",role:"img","aria-label":I("chart.bar"),children:t.map((r,o)=>{const a=r.value/e*i,c=20+o*(n+10),l=i-a;return be.jsxs("g",{children:[be.jsx("rect",{x:c,y:l,width:n,height:a,fill:Pc(r,o),rx:2,children:be.jsx("title",{children:`${r.label}: ${r.value}`})}),be.jsx("text",{x:c+n/2,y:s,textAnchor:"middle",fontSize:"10",fill:"currentColor",children:r.label.length>8?r.label.slice(0,7)+"…":r.label})]},o)})})}function Tf({data:t}){const e=Math.max(...t.map(a=>a.value),1),n=160,i=260,s=t.map((a,c)=>{const l=20+c/Math.max(t.length-1,1)*i,u=n-a.value/e*n;return{x:l,y:u,point:a}}),r=s.map(a=>`${a.x},${a.y}`).join(" "),o=t[0]?.color??zt[0];return be.jsxs("svg",{viewBox:"0 0 300 200",className:"rich-chart-svg",role:"img","aria-label":I("chart.line"),children:[be.jsx("polyline",{points:r,fill:"none",stroke:o,strokeWidth:"2",strokeLinejoin:"round"}),s.map((a,c)=>be.jsxs("g",{children:[be.jsx("circle",{cx:a.x,cy:a.y,r:"3",fill:o,children:be.jsx("title",{children:`${a.point.label}: ${a.point.value}`})}),be.jsx("text",{x:a.x,y:180,textAnchor:"middle",fontSize:"10",fill:"currentColor",children:a.point.label.length>8?a.point.label.slice(0,7)+"…":a.point.label})]},c))]})}function Af({data:t}){const e=t.reduce((a,c)=>a+c.value,0)||1,n=100,i=100,s=80;let r=-Math.PI/2;const o=t.map((a,c)=>{const l=a.value/e*2*Math.PI,u=r+l,h=l>Math.PI?1:0,g=n+s*Math.cos(r),S=i+s*Math.sin(r),k=n+s*Math.cos(u),D=i+s*Math.sin(u),_=`M ${n} ${i} L ${g} ${S} A ${s} ${s} 0 ${h} 1 ${k} ${D} Z`,P=be.jsx("path",{d:_,fill:Pc(a,c),children:be.jsx("title",{children:`${a.label}: ${a.value}`})},c);return r=u,P});return be.jsx("svg",{viewBox:"0 0 200 200",className:"rich-chart-svg",role:"img","aria-label":I("chart.pie"),children:o})}const zc=100;function If({data:t}){const e=t.data.length>zc?t.data.slice(0,zc):t.data,n=t.type==="bar"?be.jsx(kf,{data:e}):t.type==="line"?be.jsx(Tf,{data:e}):be.jsx(Af,{data:e});return be.jsxs("div",{className:"rich-chart",role:"figure","aria-label":t.title??I("chart.label"),children:[t.title&&be.jsx("div",{className:"rich-chart-title",children:t.title}),n]})}const Mf=Object.freeze(Object.defineProperty({__proto__:null,default:If},Symbol.toStringTag,{value:"Module"}));L.AgentSDK=Lt,L.AgentWidget=Mm,L.AudioCapture=Rt,L.AudioCodesSipAdapter=xo,L.ChatClient=on,L.ChatWidget=_c,L.ContactCenterClient=Mo,L.DEFAULT_AGENT_TRANSFER_SURVEY_LABELS=Lo,L.DEFAULT_MESSAGE_TIMESTAMP_SETTINGS=kt,L.DefaultTransport=wo,L.LiveSessionError=Se,L.ManualVADAdapter=yo,L.OutboundDialClient=zo,L.OutboundDialError=Re,L.RICH_CONTENT_SUPPORT_SPECS=Ui,L.SessionManager=lr,L.TemplateRegistry=Bo,L.TypedEventEmitter=ke,L.UnifiedWidget=Rc,L.VADAdapter=bo,L.VoiceClient=Pn,L.VoiceWidget=Nc,L.WEB_FALLBACK_RICH_CONTENT_TYPES=qo,L.artemisMessageSource=Ze,L.classifyAgentMediaUiEvent=xt,L.createActionHandler=os,L.defaultRegistry=ye,L.deriveMessageSource=et,L.dial=Vh,L.extractStructuredTextPreview=Xo,L.formatMessageTimestamp=Ha,L.getString=I,L.hasPreferredWebTextRichContent=Vo,L.hasRenderableRichContentPayload=Wo,L.hasRichContent=ns,L.integrationMessageSource=An,L.isSafeUrl=se,L.normalizeActionSet=Mn,L.normalizeContentEnvelope=en,L.normalizeMessageSource=vt,L.normalizeRenderables=Nn,L.normalizeRichContent=Rn,L.normalizeVoiceConfig=_n,L.parseOutboundStreamFrame=Po,L.renderMarkdown=pn,L.renderRichMessage=is,L.resolveAgentTransferSurveyPresentation=Do,L.resolveMessageTimestampSettings=Ba,L.sanitizeHtml=Ne,L.setStrings=Zh,L.shouldRenderMessageTextAlongsideRichContent=Go,L.triggerBrowserDownload=sn,Object.defineProperty(L,Symbol.toStringTag,{value:"Module"})}));
//# sourceMappingURL=agent-sdk.umd.js.map

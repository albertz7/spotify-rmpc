/*
Visual port of mierak/rmpc with independent Spotify integration.
BSD 3-Clause License

Copyright (c) 2024, mierak

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Adapted lyric scrolling from SplashFix / spicetify-lyrics-plus v5.
Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
// rmpc Desktop. UI and playback adapter for Spicetify. Also used by the offline comparison.
(() => {
'use strict';
function start(){
 const S=window.Spicetify, platform=S?.Platform, H=platform?.History;
 const P=S?.Player;
 if(!P?.getProgress||!H?.push||!document.body) return setTimeout(start,400);
 if(document.getElementById('rmpc-desktop'))return;
 const demo=!!S.rmpcExample;
 // The wrapper can finish loading after the desktop panel. During that gap
 // use the same native PlayerAPI the wrapper delegates to.
 const origin=()=>window.Spicetify.Player.origin||window.Spicetify.Platform?.PlayerAPI;
 const state=()=>origin()?._state||safe(()=>origin().getState(),null);
 const queueData=()=>safe(()=>window.Spicetify.Queue,null)||origin()?._queue?._state||origin()?._queue?._queue||{};
 function position(){
  const v=safe(()=>P.getProgress(),null);
  if(Number.isFinite(v))return v;
  const a=state();
  return a?(a.positionAsOfTimestamp||0)+(a.isPaused||!a.timestamp?0:Date.now()-a.timestamp):0
 }
 function transport(method,...args){
  const native={play:'resume',pause:'pause',next:'skipToNext',back:'skipToPrevious',seek:'seekTo',setShuffle:'setShuffle',setRepeat:'setRepeat'}[method];
  if(!demo&&origin()?.[native])return origin()[native](...args);
  return P[method](...args)
 }
 const host=document.createElement('div'); host.id='rmpc-desktop';
 const root=host.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent="@font-face{font-family:RmJB;src:url(data:font/woff2;base64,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) format('woff2')}\n:host{all:initial;display:block;--bg:#15161e;--fg:#c0caf5;--accent:#7aa2f7;--gold:#e0af68;--dim:#7885ac;--bar:#1e2030;--select:#364a75;--gap:clamp(10px,2.58vh,28px);--row:1.38em;--f:clamp(14px,1.11vw,21px);font:var(--f)/1.38 RmJB,Consolas,monospace;color:var(--fg);color-scheme:dark;-webkit-app-region:no-drag}\n*{box-sizing:border-box} [hidden]{display:none!important}\nbutton,a,input{font:inherit;color:inherit;-webkit-app-region:no-drag}button{cursor:pointer;background:none;border:0;border-radius:0;margin:0;padding:0 .5em;white-space:nowrap}button:hover,button:focus-visible,a:hover{background:var(--bar);color:white}button:focus-visible,input:focus-visible,a:focus-visible{outline:1px solid var(--gold);outline-offset:-1px}button:disabled{opacity:.54;cursor:default}button.on,.on:hover{background:var(--accent);color:var(--bg);font-weight:700}\na{color:var(--accent)}b,strong{color:var(--accent)}\n#shell{color:var(--fg);display:grid;position:fixed;inset:0;z-index:999999;grid-template-rows:calc(var(--row)*3) calc(var(--row)*2 + 1px) minmax(0,1fr) calc(var(--row)*2 + 1px);gap:var(--gap);padding:.85vh max(3px,.2vw);background:var(--bg);min-width:0}\nheader,nav,main,footer{border:1px solid var(--accent);min-width:0;background:var(--bg)}\nheader{display:grid;grid-template-columns:15% 1fr max(13em,15%);align-items:center;padding:0 .28em}\nheader>div{text-align:center;min-width:0}\n#song{font-weight:bold}#who,#status,#notice{color:var(--gold)}\nheader>div:first-child{border-right:1px solid var(--accent);text-align:left}\nheader>div:last-child{border-left:1px solid var(--accent);text-align:right}\n#shell.desktop header{padding-top:0;grid-template-columns:minmax(13em,18%) 1fr minmax(14em,19%);padding-right:154px;padding-left:44px}\n#move{-webkit-app-region:drag;position:fixed;left:44px;top:0;right:155px;height:13px}\n.ellipsis,.row span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#volume{width:4.2em;vertical-align:middle}\nheader button{padding:0 .27em;color:var(--dim)}header button.chosen{color:var(--accent)}\nnav{display:flex;justify-content:safe center;align-items:center;overflow:auto hidden;scrollbar-width:thin;scrollbar-color:var(--accent) var(--bg);position:relative}\nnav button{flex:0 0 auto;min-width:7.3em;height:var(--row);padding:0 1.1em}\n#shell.ref nav button{min-width:7.3em;padding:0 1.15em}\n#more{position:absolute;top:calc(.85vh + 5 * var(--row) + var(--gap));right:1em;z-index:4;background:var(--bg);border:1px solid var(--accent);box-shadow:0 8px 28px #0009;max-height:68vh;overflow:auto;padding:.5em;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));max-width:98vw}\n#more button{text-align:left;min-width:0;padding:.4em 1em;text-overflow:ellipsis;overflow:hidden}\n#more button:hover,.item:hover,.row:not(.labels):hover{background:var(--bar);color:white}\nmain{position:relative;min-height:0;overflow:hidden;container-type:size}\n#queue{height:100%;display:grid;grid-template-columns:min(calc(100cqh - 1.35em),39%) 1fr;gap:.52em;padding:.65em .55em}\n#art{display:grid;place-items:center;min-height:0}\n.art{background-position:center;background-size:cover;background-repeat:no-repeat;aspect-ratio:1;max-width:100%;width:100%;display:grid;place-items:center}\n.art.empty{background:var(--bar);border:1px solid var(--dim);color:var(--dim);font-size:1.1em}\n#right{min-height:0;min-width:0;border-left:1px solid var(--accent);padding-left:.82em;display:grid;grid-template-rows:2.05em minmax(0,1fr) minmax(0,59%)}\n#right.plain{grid-template-rows:2.05em minmax(0,1fr) 0}\n.row{display:grid;grid-template-columns:21% 37% 34% 8%;width:100%;text-align:left;line-height:var(--row);height:var(--row);padding:0}\n.row span{padding-right:.6em}.row span:last-child{text-align:right;padding:0}\n.labels{border-bottom:1px solid var(--accent);height:auto;margin-right:.8em}\n#tracks{overflow:auto;margin:.62em 0;scrollbar-width:thin;scrollbar-gutter:stable;scrollbar-color:var(--accent) var(--bg)}\n#shell:not(.ref) #tracks{scrollbar-width:none;scrollbar-gutter:auto;overflow-x:hidden}\n#shell:not(.ref) #tracks::-webkit-scrollbar{display:none}\n#shell:not(.ref) .labels{margin-right:0}\n#shell:not(.ref) .row{grid-template-columns:minmax(0,21fr) minmax(0,37fr) minmax(0,34fr) 8ch;padding-right:.5em}\n@media(max-width:900px){#shell:not(.ref) .row{grid-template-columns:minmax(0,30fr) minmax(0,55fr) 0 8ch}}\n.row.current{color:var(--accent);font-weight:bold}\n.row.chosen{background:var(--accent);color:var(--select);font-weight:bold}\n#meter{border-top:1px solid var(--accent);min-height:0;display:flex;align-items:end;justify-content:space-between;padding:.55em 1.4em 0 .6em}\n#meter i{width:2.3%;background:var(--spectrum);height:100%;clip-path:inset(var(--cut,100%) 0 0);max-height:100%}\nfooter{display:flex;align-items:center;gap:.48em;padding:0 .55em;white-space:nowrap}\nfooter button{min-width:1.48em;padding:0;color:var(--accent);font-size:1.03em}\n#notice{position:absolute;bottom:calc(2.6 * var(--row));left:50%;transform:translateX(-50%);background:var(--bg);border:1px solid var(--gold);padding:.45em .85em;font-size:.91em;max-width:95vw;z-index:5}\ninput[type=range]{appearance:none;cursor:pointer;margin:0;background:linear-gradient(to right,var(--accent) 0 var(--fill,0%),var(--bar) var(--fill,0%) 100%);border-radius:1em;height:var(--row)}\ninput[type=range]::-webkit-slider-thumb{appearance:none;width:1px;height:1.1em;background:none}\n#seek{flex:1;min-width:1em}#volume{height:.5em}\n#library{height:100%;padding:.7em 1em;display:flex;flex-direction:column;overflow:auto}\n#heading,.tools{display:flex;align-items:center;gap:1em;flex-wrap:wrap}#heading{border-bottom:1px solid var(--accent);padding-bottom:.6em}\n#filter{font-size:.95em;color:var(--fg);background:var(--bar);border:1px solid var(--dim);padding:.22em .6em;min-width:7em;width:min(32ch,100%);margin-left:auto}\n#shell[data-page=Home] :is(#library,#list){scrollbar-width:none}\n#shell[data-page=Home] :is(#library,#list)::-webkit-scrollbar{display:none}\n#list{overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(22em,100%),1fr));column-gap:1.5em;align-content:start;padding-top:.7em}\n.item{display:grid;grid-template-columns:3.8em minmax(0,1fr);text-align:left;gap:.85em;align-items:center;padding:.48em;min-width:0}\n.item small{color:var(--dim);font-size:.87em}\n.tools{margin-top:.7em}.tools button{border:1px solid var(--dim);padding:.2em .65em}\n#vinyl{height:100%;position:relative;--s:min(36cqw,77cqh);--offset:24cqw}\n#disc,#sleeve{position:absolute;width:var(--s);aspect-ratio:1;top:50%;left:50%;transform:translate(calc(-50% - var(--offset)),-50%);transition:transform .65s cubic-bezier(.22,.75,.2,1),opacity .45s}\n#disc{touch-action:none;border:1px solid #ffffff30;background:repeating-radial-gradient(circle,#0a0a0d 0 2px,#17171b 3px,#09090c 4px);border-radius:50%;cursor:grab;display:grid;place-items:center;box-shadow:0 5px 22px #0008;user-select:none}\n#disc:active{cursor:grabbing}#disc:before{content:\"\";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 20deg,transparent,#ffffff17 35deg,transparent 65deg,transparent 175deg,#ffffff16 209deg,transparent 241deg)}\n#disc:after{content:\"\";position:absolute;width:2%;aspect-ratio:1;border-radius:50%;background:#111;border:1px solid #888}\n#label{width:41%;border-radius:50%;pointer-events:none}\n#sleeve{pointer-events:none;box-shadow:0 7px 20px #0007;transform:translate(calc(-81% + var(--travel,0px)),-50%);opacity:var(--return,0)}\n#vinyl[data-layout=sleeved] #disc{transform:translate(calc(-19% + var(--pull,0px)),-50%)}\n#vinyl[data-layout=sleeved] #sleeve{opacity:var(--fade,1)}\n#vinyl[data-layout=centered] #disc{transform:translate(calc(-50% + var(--pull,0px)),-50%)}\n#vinyl[data-layout=lyrics] #disc{transform:translate(calc(-50% - var(--offset) + var(--pull,0px)),-50%)}\n#vinyl[data-layout=lyrics] #sleeve{transform:translate(calc(-125% - var(--offset) - var(--travel,0px)),-50%)}\n#vinyl.pulling #disc,#vinyl.pulling #sleeve{transition:none}\n#disc:focus-visible{outline:1px solid var(--accent);outline-offset:6px}\n#words{position:absolute;left:52%;top:7%;height:86%;width:44%;overflow:clip;opacity:0;pointer-events:none;transition:opacity .2s;mask-image:linear-gradient(transparent,#000 16%,#000 77%,transparent)}\n#vinyl[data-layout=lyrics] #words{opacity:var(--fade,1);pointer-events:auto;transition:opacity .32s .14s}\n#lines{position:relative;will-change:transform}\n#lines button{display:block;width:100%;white-space:normal;overflow-wrap:anywhere;text-align:left;color:#fff;opacity:var(--opacity,.13);font:650 clamp(18px,min(2.1cqw,6cqh),48px)/1.24 'Segoe UI',sans-serif;padding:.35em 0;transition:opacity .52s cubic-bezier(.22,1,.36,1);background:none}\n#lines button.lit{opacity:1}\n#lines button:hover{opacity:.90}\n#words.reading button:not(.lit){opacity:.54}\n#lines button:focus-visible{opacity:1}\n#percent{display:inline-block;min-width:4ch;text-align:right}\n#shell:not(.ref) #volume{height:1.22em;background:transparent;width:4.2em;touch-action:none}\n#shell:not(.ref) #volume::-webkit-slider-runnable-track{height:.88em;border-radius:0;clip-path:polygon(0 100%,0 80%,12.5% 80%,12.5% 65%,25% 65%,25% 50%,37.5% 50%,37.5% 38%,50% 38%,50% 25%,62.5% 25%,62.5% 13%,75% 13%,75% 0,100% 0,100% 100%);background:linear-gradient(to right,var(--accent) 0 var(--fill,0%),var(--bar) var(--fill,0%) 100%)}\n#shell:not(.ref) #volume::-webkit-slider-thumb{appearance:none;width:1px;height:.49em;opacity:0}\n@media(max-width:1180px){#shell:not(.ref) #volText{display:none}}\n@media(max-width:900px){#shell:not(.ref) #volume{width:3.4em}}\n@media(max-width:1180px){nav button{min-width:0;padding:0 1em}#shell.desktop header{padding-right:133px;grid-template-columns:11em 1fr 12em}}\n@media(max-width:900px){nav button{padding:0 .7em}.row{grid-template-columns:30% 55% 0% 15%}.row span:nth-child(3){padding:0}header,#shell.desktop header{grid-template-columns:8.6em 1fr 7em}#volText,#bit{display:none}#queue{grid-template-columns:34% 1fr}}\n@media(max-width:650px){:host{--gap:9px;--f:13px}header,#shell.desktop header{grid-template-columns:1fr 7em}header>div:first-child{display:none}#queue{grid-template-columns:1fr;grid-template-rows:40% 1fr}#art .art{width:min(35cqh,58cqw)}#right{border:0;padding:0}footer{gap:.23em}#vinyl{--s:min(60cqw,40cqh);--offset:0px}#vinyl[data-layout=lyrics] #disc{transform:translate(calc(-50% + var(--pull,0px)),-111%)}#vinyl[data-layout=lyrics] #sleeve{transform:translate(-105%,-111%)}#words{left:5%;width:90%;top:49%;height:48%}#lines button{font-size:17px}#more{font-size:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.ref{--row:clamp(18px,2.73vh,32px)}\n#shell.ref{grid-template-rows:calc(var(--row)*3 + 1px) calc(var(--row)*2 + 1px) minmax(0,1fr) calc(var(--row)*2 + 1px)}\n#shell.ref nav button{padding-inline:1em}\n.ref #right{grid-template-rows:2.05em minmax(0,1fr) minmax(0,58%)}\n.ref #queue{padding:.66em .50em}\n.ref .row{grid-template-columns:20.5% 36.5% 35% 8%}\n.ref #meter{margin-left:-.82em;padding-left:1.35em}\n.ref #meter i{width:2.21%}\n.ref #seek::-webkit-slider-thumb{width:var(--row);background:var(--accent);border-radius:50%;height:var(--row)}\n.ref #play{min-width:1em}\n.ref #volume{border-radius:0;clip-path:polygon(0 100%,0 80%,25% 80%,25% 60%,50% 60%,50% 40%,75% 40%,75% 20%,100% 20%,100% 100%);height:.93em}\n#shell button:active,#shell button.pressed,#shell footer button.waiting{background:var(--accent);color:var(--bg)}\n#shell button:active{box-shadow:inset 0 0 0 1px var(--fg)}\n#shell #lines button:active,#shell #lines button.pressed{background:none;color:var(--accent);opacity:1}\n#shell header button.chosen{background:var(--bar);color:var(--accent)}\n#shell header button.chosen:active{background:var(--accent);color:var(--bg)}\n#shell :is(nav,#library,#list,#tracks,#more,#words){scrollbar-width:none}\n#shell *::-webkit-scrollbar{display:none}\n#actions{display:flex;gap:.4em}\n#actions:empty{display:none}\n#actions button{color:var(--accent);border:1px solid var(--dim);padding:.13em .6em}\n#list .item[aria-pressed=true]{outline:1px solid var(--accent);outline-offset:-2px;background:var(--bar)}\n.item[draggable=true]{cursor:grab}\n#list .item.dropTarget{box-shadow:inset 3px 0 var(--gold)}\n.item .art{position:relative}\n.item .art .start{display:none}\n.item:is(:hover,:focus-visible) .art .start{display:grid;position:absolute;inset:0;place-items:center;background:#000a;color:white}\n#list .item.current{color:var(--accent)}\n#modes{display:flex;justify-content:flex-end;align-items:center;height:var(--row)}\n#modes button{display:grid;place-items:center;width:1.3em;height:1.35em;padding:0;position:relative;color:color-mix(in srgb,var(--accent) 60%,var(--bg))}\n#modes button:hover,#modes button:focus-visible{color:var(--accent)}\n#modes svg{width:1.06em;height:1.06em;pointer-events:none}\n#shell #modes button.chosen{color:var(--accent);background:transparent}\n#modes #repeat.one:after{content:'1';font-size:.57em;font-weight:bold;position:absolute}\n#shell #modes button.pressed{color:var(--bg);background:var(--accent)}\n#list .item[aria-pressed=true] small{color:var(--accent)}\n#filter{flex:0 1 32ch;min-width:7em}\n#playlist{height:100%;display:grid;grid-template-columns:23% minmax(0,1fr);gap:.85em;padding:.65em .8em}\n#sideQueue,#songs{display:flex;flex-direction:column;min-height:0;min-width:0}\n#sideQueue{border-right:1px solid var(--accent);padding-right:.85em}\n#sideQueue>b,#playlistTitle{display:flex;align-items:center;height:2.5em;flex:none;border-bottom:1px solid var(--accent);padding-bottom:.5em;gap:.65em}\n#songCount{color:var(--dim);white-space:nowrap}\n#backList{color:var(--accent);padding:0 .25em}\n#songFilter{margin-left:auto;width:26%;min-width:12ch;background:var(--bar);border:1px solid var(--dim);padding:.2em .55em;font-size:.92em}\n#upcoming,#songRows{overflow:auto;flex:1;min-height:0;scrollbar-width:none;padding-top:.45em}\n#sideQueue #meter{flex:none;height:24%;padding:.65em .15em 0}\n#upcoming button,.songRow{display:grid;width:100%;text-align:left;align-items:center;gap:1ch;padding:0 .2em;height:1.58em}\n#upcoming button{grid-template-columns:minmax(0,1fr) max-content}\n#playlist .now{color:var(--accent);font-weight:bold}\n#playlist button:active{background:var(--accent);color:var(--bg)}\n.songRow{grid-template-columns:5ch minmax(0,22fr) minmax(0,39fr) minmax(0,33fr) 8ch}\n.songRow span:last-child{text-align:right}\n.songRow span:first-child{text-align:right;padding-right:.5ch}\n.songRow.labels{flex:none;height:2.2em;border-bottom:1px solid var(--dim)}\n.status{color:var(--dim);margin:.4em 0}\n@container(max-width:1050px){.songRow{grid-template-columns:5ch minmax(0,2fr) minmax(0,3fr) 8ch}.songRow span:nth-child(4){display:none}}\n@container(max-width:760px){#songCount,#upcoming button span:last-child{display:none}#upcoming button{grid-template-columns:1fr}#playlist{gap:.4em;padding:.4em}}\n@container(max-width:560px){.songRow{grid-template-columns:minmax(0,1fr) 7ch}.songRow span:is(:first-child,:nth-child(2)){display:none}#playlistTitle{flex-wrap:wrap;height:auto}#songFilter{width:100%}}\n/* Home retains the library's square artwork and navigation targets. */\n#list.recentGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:minmax(0,1fr);gap:1.4em;min-height:0;flex:1;align-content:stretch}\n.recentColumn{display:flex;flex-direction:column;min-width:0;min-height:0}\n.recentColumn .musicHeading{margin:0 0 .38em}\n.recentItems{flex:1;min-height:0;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.recentItems .item{width:100%;padding:.36em .2em;grid-template-columns:3.45em minmax(0,1fr)}\n.recentItems small{display:block}\n.recentEmpty{color:var(--dim);padding:.7em 0}\n@container(max-width:760px){\n #list.recentGrid{display:block;overflow:auto}\n .recentColumn{margin-bottom:1em}\n .recentItems{flex:none;max-height:13em}\n .recentItems .item{grid-template-columns:3em minmax(0,1fr)}\n}\n#playPlaylist,.playCover{color:var(--accent);padding:0 .35em;transition:background-color .12s,color .12s,opacity .12s}\n#playPlaylist{flex:none;height:1.65em;min-width:2em;border:1px solid var(--dim)}\n.playlistCard{position:relative;min-width:0}\n.playlistCard .item{width:100%}\n.playCover{position:absolute;top:50%;left:.48em;transform:translateY(-50%);width:3.8em;height:3.8em;display:grid;place-items:center;opacity:0;background:#000b;pointer-events:none}\n.playlistCard:is(:hover,:focus-within) .playCover{opacity:1;pointer-events:auto}\n.playCover:hover,.playCover:focus-visible{background:#000c;color:white}\n#playPlaylist:hover,#playPlaylist:focus-visible,.playCover:active{background:var(--accent);color:var(--bg)}\n@media(hover:none){.playCover{opacity:1;pointer-events:auto}}\n@media(prefers-reduced-motion:reduce){#playPlaylist,.playCover{transition:none}}\n#words.plainLyrics{overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}\n#words.plainLyrics #lines{padding:15cqh 0}\n#words.plainLyrics #lines div{white-space:pre-wrap;overflow-wrap:anywhere;font:600 clamp(17px,min(1.85cqw,5cqh),42px)/1.35 'Segoe UI',sans-serif;padding:.28em 0;color:var(--fg)}\n\n\n\n\n\n\n\n/* Track selection and the destination picker */\n#quickQueue{position:fixed;z-index:3;color:var(--bg);background:var(--accent);width:1.52em;padding:0;display:grid;place-items:center;font-weight:bold;line-height:1}\n#quickQueue:is(:hover,:focus-visible){background:var(--gold)}\n#shell .picked,#shell .picked:hover,#playlist .picked.now{background:var(--accent);color:var(--select);font-weight:bold}\n#shell .picked *{color:inherit}\n#shell:not(.ref) #right .row,#upcoming .mini{padding-left:1.6em}\n#shell .songRow{grid-template-columns:7ch minmax(0,22fr) minmax(0,39fr) minmax(0,33fr) 8ch}\n#shell .songRow span:first-child{padding-right:0}\n#shell .songRow span:first-child,#shell .row span{white-space:nowrap}\n#shell .afterRow{box-shadow:inset 0 -2px var(--gold)}\n#shell .beforeRow{box-shadow:inset 0 2px var(--gold)}\n#shell :is(.songRow,.row,.mini)[draggable=true]{cursor:grab}\n#shell :is(.albumJump,#album,#cover){cursor:pointer}\n#shell :is(.albumJump,#album):hover{text-decoration:underline;text-underline-offset:.18em}\n#destination{position:fixed;z-index:8;background:var(--bg);border:1px solid var(--accent);padding:.46em;width:min(20em,95vw);max-height:85vh;display:flex;flex-direction:column;box-shadow:.23em .26em #0007}\n#destTitle{display:flex;align-items:center;gap:.6em;padding:.18em .25em .46em}\n#destTitle b{flex:1}\n#destTitle button,.undo{color:var(--accent)}\n#destItems{overflow:auto;max-height:50vh;scrollbar-width:none;margin-top:.3em}\n#destItems button{display:flex;align-items:center;padding:.3em;gap:.67em;width:100%;text-align:left}\n#destItems .art{flex:none;width:2em}\n#destItems .ellipsis{flex:1}\n#destItems button:hover,#destItems button:focus-visible{background:var(--accent);color:var(--select)}\n#query,#destInput{background:var(--bar);color:var(--fg);padding:.22em .6em;border:1px solid var(--dim);min-width:0}\n#destInput{width:100%}\n#discover,#profile{height:100%;display:flex;padding:.7em 1em;gap:.8em;min-height:0}\n#discover{flex-direction:column}\n#queryBar,.profileTitle{display:flex;align-items:center;gap:.7em;border-bottom:1px solid var(--accent);padding-bottom:.6em}\n#query{flex:1}\n#queryBar button,.profileTitle button,.allMatches,.musicHeading button{color:var(--accent)}\n#results,#profileTracks,.portrait{overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n#results{display:flex;gap:1em;flex:1;min-height:0;align-items:flex-start}\n.portrait,.feature{width:24%;flex:none;padding-right:.85em;border-right:1px solid var(--accent);min-width:0}\n.feature{min-height:100%}\n.portrait>.art,.feature .item .art{margin:0 auto .65em;max-width:36cqh}\n.portrait>b,.feature .item .ellipsis>div{font-size:1.16em;color:var(--accent);font-weight:bold}\n.portrait .musicHeading{margin-top:1.25em}\n.feature .item{display:block;width:100%;padding:.15em 0}\n.feature .item small{display:block;margin-top:.25em}\n.liveResults,.resultGroups,.bioMusic{min-width:0;flex:1}\n.bioMusic{display:flex;flex-direction:column;gap:.7em}\n.liveResults .item{width:100%;grid-template-columns:3em minmax(0,1fr);padding:.34em}\n.musicGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.25em .6em}\n.musicGrid .item{grid-template-columns:3.35em minmax(0,1fr);padding:.3em;gap:.7em}\n.musicGrid .item .ellipsis>div{white-space:normal;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.musicHeading{display:flex;align-items:center;gap:.8em;color:var(--accent);font-weight:bold;margin:1em 0 .45em}\n.musicHeading:first-child{margin-top:0}\n.musicHeading:after{content:'';height:1px;flex:1;background:var(--dim)}\n.musicHeading button,.historyNote,.allMatches{font-weight:normal;font-size:.88em}\n.musicHeading button{order:2}\n.musicLine{display:grid;width:100%;align-items:center;gap:1ch;grid-template-columns:2.1em minmax(0,1.25fr) minmax(0,1fr) minmax(0,1fr) 7ch;text-align:left;padding:.23em .3em .23em 1.65em}\n.musicLine.current{color:var(--accent);font-weight:bold}\n.musicLine.popular{grid-template-columns:2ch 2.35em minmax(0,1.2fr) minmax(0,1fr) 7ch}\n.musicLine.mine{grid-template-columns:minmax(0,1fr) 4ch;padding-top:.1em;padding-bottom:.1em}\n.plays,.duration{text-align:right}\n.plays{color:var(--gold)}\n.historyNote{display:block;margin:.5em 0;color:var(--dim)}\n@container(max-width:1050px){\n #shell .songRow{grid-template-columns:7ch minmax(0,2fr) minmax(0,3fr) 8ch}\n .musicGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n .musicLine:not(.mine) .record{display:none}\n .musicLine:not(.mine){grid-template-columns:2.1em minmax(0,1.1fr) minmax(0,1fr) 6ch}\n .musicLine.popular{grid-template-columns:2ch 2em minmax(0,1fr) 6ch}\n}\n@container(max-width:700px){\n #profile,#results{display:block;overflow:auto;scrollbar-width:none}\n .feature,.portrait{min-height:auto;width:100%;border:0;padding-bottom:.6em}\n .feature .item{display:grid;grid-template-columns:4em minmax(0,1fr)}\n .portrait>.art{float:left;width:7em;margin-right:.7em}\n .portrait .musicHeading{margin-top:.4em}\n .bioMusic{clear:both}\n .musicGrid .item{grid-template-columns:2.5em minmax(0,1fr)}\n #queryBar{gap:.25em}\n}\n@container(max-width:560px){\n #shell .songRow{grid-template-columns:minmax(0,1fr) 7ch;padding-left:1.7em}\n .musicGrid{grid-template-columns:minmax(0,1fr)}\n}\n@media(prefers-reduced-motion:no-preference){\n #destination:not([hidden]),#more:not([hidden]){animation:showPicker .14s ease-out}\n #destItems button,#quickQueue{transition:background-color .1s,color .1s}\n @keyframes showPicker{from{opacity:0;transform:translateY(.28em)}}\n}\n\n#listening{display:grid;height:100%;grid-template-columns:24% minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:1em;padding:.7em 1em}\n.statsSummary,#statsRows{overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.statsSummary{border-right:1px solid var(--accent);padding-right:1em;display:flex;flex-direction:column}\n.statsSummary small,.statValue,.statsEmpty,.statLine .rank{color:var(--dim)}\n.statValue{margin-top:1.4em}\n.statValue b{font-size:1.52em;display:block;color:var(--fg)}\n.statsHint{padding-top:1.5em;margin-top:auto}\n.statsWarning{margin-top:1em;color:var(--gold)}\n.statsTable{display:flex;flex-direction:column;min-height:0}\n.statsTabs{display:flex;gap:.5em;margin-bottom:.7em}\n.statsTabs button{padding:0 1.4em}\n.statLine{display:grid;width:100%;align-items:center;gap:1ch;grid-template-columns:4ch minmax(0,1.3fr) minmax(0,1fr) 9ch 11ch;text-align:left;padding:.18em .35em .18em 1.65em}\n.statLine .rank,.statCount,.statTime,.statHeader button{text-align:right}\n.statHeader{border-bottom:1px solid var(--accent);padding-bottom:.55em;margin-bottom:.5em}\n.statHeader button{padding:0}\n.statHeader .ordered,.statCount{color:var(--gold)}\n.statsEmpty{padding:1.2em 0}\n@container (max-width:900px){\n .statLine{grid-template-columns:3ch minmax(0,1fr) 8ch 10ch}\n .statBy{display:none}\n .statsTabs button{padding:0 .75em}\n}\n@container (max-width:700px){\n #listening{grid-template-columns:100%;grid-template-rows:auto minmax(0,1fr);gap:.6em;padding:.6em}\n .statsSummary{border-right:0;border-bottom:1px solid var(--accent);padding:0 0 .6em;display:grid;grid-template-columns:repeat(3,1fr);gap:.35em}\n .statsSummary .musicHeading{grid-column:1/2;margin:0}\n .statsSummary small{grid-column:2/4;text-align:right}\n .statsSummary .statsHint{display:none}\n .statsWarning{grid-column:1/-1}\n .statValue{margin:0;font-size:.9em}\n .statValue b{font-size:1.2em}\n .statLine{padding-left:1.6em;gap:.5ch}\n}\n\n#audioPage{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);gap:1.2em;height:100%;padding:.9em 1em;overflow:auto;scrollbar-width:none}\n.outputs,.routing{overflow:auto;scrollbar-width:none;min-width:0}\n.outputs{padding-right:1.2em;border-right:1px solid var(--accent)}\n.outputs small,#audioAdvice,.audioEmpty{display:block;color:var(--dim);font-size:.88em;line-height:1.55}\n.outputs>small{margin-top:1.1em}\n.device{padding:.8em .55em;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.65em;align-items:center;border-bottom:1px solid var(--bar)}\n.deviceName,dd{overflow-wrap:anywhere}\n.defaultOutput{background:var(--bar)}\n.defaultOutput .deviceName{color:var(--accent);font-weight:bold}\n.defaultLabel{padding-right:.5em}\n.audioButton{border:1px solid var(--dim);padding:.18em .55em;transition:background .13s,color .13s}\n.audioButton:enabled:is(:hover,:focus-visible){background:var(--accent);color:var(--bg);border-color:var(--accent)}\n#signalTitle{color:var(--gold);font-size:1.14em;margin-top:.8em}\n#signalTrack{height:.6em;margin:.8em 0;background:var(--bar);position:relative}\n#signalTrack:after{position:absolute;inset:0;content:\"\";background:repeating-linear-gradient(to right,transparent 0 calc(2.5% - 2px),var(--bg) calc(2.5% - 2px) 2.5%)}\n#signalTrack i{display:block;background:var(--accent);height:100%;transition:width .35s}\n#signalDetails{display:grid;grid-template-columns:auto 1fr;gap:.55em 1em}\n#signalDetails dt{color:var(--accent)}\n#signalDetails dd{margin:0}\n#audioActions{display:flex;gap:.6em;flex-wrap:wrap;margin:.9em 0}\n@container (max-width:800px){\n #audioPage{display:block}\n .outputs,.routing{overflow:visible}\n .outputs{border:0;margin-bottom:1.5em;padding:0}\n}\n\n#jam{height:100%;display:grid;grid-template-columns:clamp(21em,29%,29em) minmax(0,1fr);overflow:auto;scrollbar-width:none}\n#jam aside,#jam section{min-width:0;padding:.85em 1em;overflow:auto;scrollbar-width:none}\n#jam aside{border-right:1px solid var(--accent)}\n#jam section,#jSketch{display:grid;grid-template-rows:auto minmax(0,1fr);gap:.85em}\n.jHeading,.jRow,#jTools,#jColors,#jIncoming,#jOutgoing{display:flex;align-items:center;gap:.6em;flex-wrap:wrap}\n.jHeading{justify-content:space-between;color:var(--accent);font-weight:bold;min-height:1.9em}\n#jam button{padding:.2em .62em;color:var(--fg);font-weight:normal}\n#jam button:is(.on,:enabled:hover,:focus-visible){background:var(--accent);color:var(--bg)}\n#jam small,#jam summary{display:block;font-size:.89em;color:var(--dim);font-weight:normal;line-height:1.55}\n#jam summary{display:list-item;cursor:pointer}\n#jam details{margin-top:.6em}\n#jam details input{margin-top:.35em;width:100%}\n#jNow{display:grid;grid-template-columns:min(9.5em,37%,22cqh) 1fr;align-items:center;gap:1em;margin:1em 0}\n#jStatus{font-size:1.15em;color:var(--gold)}\n#jam #jDetail{margin-top:.25em;color:var(--fg)}\n.jListener{display:grid;grid-template-columns:4.4em 1fr auto;align-items:center;gap:.5em;margin:.45em 0}\n.jListener progress{appearance:none;height:.37em;width:100%;min-width:0}\n.jListener progress::-webkit-progress-bar{background:var(--bar)}\n.jListener progress::-webkit-progress-value{background:var(--accent)}\n#jRemote::-webkit-progress-value{background:var(--gold)}\n.jListener+.jListener{padding-bottom:1em;border-bottom:1px solid var(--bar);margin-bottom:.75em}\n.jRow{margin:.9em 0}\n#jam :is(.jRow,#jTools,#jOutgoing) button:not(.on):enabled:not(:hover):not(:focus-visible){background:var(--bar)}\n#jam :is(#jInstruction,#jSetup>small:first-child){color:var(--fg);margin-top:.5em}\n#jam #jError{color:var(--gold);margin-top:.5em}\n#jIncoming,#jOutgoing{margin-top:.7em;flex-wrap:nowrap}\n#jam input{min-width:0;flex:1;border:0;border-bottom:1px solid var(--dim);background:var(--bar);padding:.4em .5em}\n#jSketch{grid-template-rows:minmax(0,1fr) auto}\n#jPaper{position:relative;overflow:clip;container-type:size;touch-action:none;user-select:none;cursor:crosshair;outline:1px solid var(--select);background:radial-gradient(circle,color-mix(in srgb,var(--dim) 25%,transparent) 1px,transparent 1.3px) center/2em 2em}\n#jRail{position:relative;will-change:transform}\n#jRail svg{position:absolute;inset:0 auto auto 0;width:100%;height:auto;overflow:visible;pointer-events:none}\n#jam #jRail :is(button,div){display:block;width:100%;padding:.35em 12%;text-align:left;white-space:normal;overflow-wrap:anywhere;cursor:crosshair;background:none;color:white;font:650 3.45cqw/1.24 'Segoe UI',sans-serif;opacity:var(--opacity,.13);transition:opacity .52s cubic-bezier(.22,1,.36,1)}\n#jam #jRail button:is(.lit,:focus-visible){opacity:1}\n#jam #jRail button:hover{opacity:.9}\n#jam #jPaper.reading button:not(.lit){opacity:.54}\n#jPaper.plainLyrics{overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}\n#jPaper.plainLyrics #jRail{padding:8% 0}\n#jam #jRail div{opacity:1;color:var(--fg)}\n#jColors{margin-right:auto;padding:.3em;gap:.85em}\n#jam #jColors button{height:1.07em;width:1.07em;padding:0}\n#jColors [aria-pressed=true],#jam #jColors button:hover{outline:1px solid var(--fg);outline-offset:3px}\n@container (max-width:740px){\n #jam{grid-template-columns:1fr;grid-template-rows:auto max(26em,80cqh)}\n #jam aside{border-right:0;border-bottom:1px solid var(--accent)}\n #jNow{grid-template-columns:5em 1fr}\n}\n";
 // Chromium registers document fonts outside the shadow tree.
 const fonts=document.createElement('style');
 const cut=style.textContent.indexOf('}')+1;
 fonts.textContent=style.textContent.slice(0,cut);
 style.textContent=style.textContent.slice(cut);
 document.head.append(fonts);root.append(style);
 const el=(tag,cls,text)=>{const n=document.createElement(tag); if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const shell=el('section');shell.id='shell';root.append(shell);
 shell.innerHTML=`
 <header>
 <div><b id="status"></b><div class="ellipsis"><span id="times"></span> <span id="bit"></span></div></div>
 <div><div class="ellipsis" id="song"></div><div class="ellipsis"><span id="who"></span><span id="album"></span></div></div>
 <div><b><span id="volText">Volume: </span><input aria-label="Volume" id="volume" type="range" step="0.1" min="0" max="100"> <span id="percent"></span></b>
 <div id="modes"><button id="repeat" title="Repeat" aria-label="Repeat">⟳</button><button id="shuffle" title="Shuffle" aria-label="Shuffle">⤨</button><button id="full" title="Full screen" aria-label="Full screen">⛶</button><button id="leave" title="Show Spotify · Escape" aria-label="Show Spotify">×</button></div></div>
 </header><div id="move"></div><nav aria-label="Spotify navigation"></nav><div id="more" hidden></div>
 <main>
 <div id="queue"><div id="art"><div class="art" id="cover"></div></div>
 <div id="right"><div class="row labels"><span>Artist</span><span>Title</span><span>Album</span><span id="lengthLabel">Length</span></div>
 <div id="tracks"></div><div id="meter" hidden></div></div></div>
 <div id="jam" hidden></div>
 <div id="audioPage" hidden></div>
 <div id="listening" hidden></div>
 <div id="discover" hidden><div id="queryBar"><b>Search</b><input id="query" type="text" placeholder="Artists, playlists, albums, songs" spellcheck="false" autocorrect="off" autocomplete="off" aria-label="Search music"><button id="clearQuery" aria-label="Clear search">×</button><button id="submitQuery">Enter ↵</button></div><div id="results"></div></div>
 <div id="profile" hidden></div>
 <div id="playlist" hidden>
  <section id="sideQueue"><b>Queue</b><div id="upcoming"></div></section>
  <section id="songs">
   <div id="playlistTitle"><button id="backList" aria-label="Back to playlists" title="Back · Escape">←</button><b id="playlistName" class="ellipsis"></b><button id="playPlaylist" aria-label="Play playlist" title="Play playlist" hidden>▶</button><small id="songCount"></small><input id="songFilter" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Filter tracks" aria-label="Filter tracks"></div>
   <div class="songRow labels"><span>#</span><span>Artist</span><span>Title</span><span>Album</span><span>Length</span></div>
   <div id="songRows"></div>
  </section>
 </div>
 <div id="vinyl" data-layout="sleeved" hidden><div id="disc" role="slider" tabindex="0" aria-label="Turn record to seek" aria-valuemin="0"><div class="art" id="label"></div></div><div id="sleeve" class="art"></div><div id="words" inert><div id="lines"></div></div></div>
 <div id="library" hidden><div id="heading"><b id="section"></b><div id="actions"></div><input id="filter" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Filter" aria-label="Filter items"></div><div id="list"></div></div>
 </main>
 <footer><button id="previous" title="Previous track · Ctrl + ←" aria-label="Previous track">◀</button><button id="play" aria-label="Play or pause">▶</button><button id="next" title="Next track · Ctrl + →" aria-label="Next track">▶</button><input type="range" id="seek" min="0" max="1" value="0" aria-label="Seek"><span id="time"></span></footer>
 <button id="quickQueue" aria-label="Add to queue" title="Add to queue (+)" hidden>+</button>
 <div id="destination" hidden><div id="destTitle"></div><input id="destInput" type="text" placeholder="Find a playlist" aria-label="Find a playlist" autocomplete="off" spellcheck="false" autocorrect="off"><div id="destItems"></div></div>
 <div id="notice" role="status" hidden></div>`;
 const $=id=>root.getElementById(id), nav=root.querySelector('nav');
 // Compact, square-stroke icons keep the same proportions at any font size.
 for(const [id,path] of Object.entries({
  repeat:'M16 3v5h-5 M16 8a7 7 0 1 0 0 5',
  shuffle:'M2 5h2c5 0 6 10 11 10h3m-3-3 3 3-3 3 M2 15h2c2 0 3-1 4-3 M12 7c1-2 2-2 4-2h2m-3-3 3 3-3 3',
  full:'M3 8V4h5 M12 4h5v4 M3 12v4h5 M12 16h5v-4',
  leave:'M9 17H3V3h13v6 M3 6h13 M12 12l6 6m0-6-6 6'
 })){
  $(id).innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="'+path+'"/></svg>'
 }
 const safe=(fn,d)=>{try{return fn()??d}catch{return d}};
 const btn=(name,fn,cls='')=>{const b=el('button',cls,name);b.onclick=()=>execute(fn);return b};
 const clamp=(n,l,h)=>Math.max(l,Math.min(n,h)), fmt=n=>Math.floor(n/60000)+':'+String(Math.floor(n/1000)%60).padStart(2,'0');
 let timer;
 function notice(t){clearTimeout(timer);$('notice').textContent=t;$('notice').hidden=false;timer=setTimeout(()=>$('notice').hidden=true,3500)}
 async function execute(fn){try{await fn()}catch(e){console.warn('[rmpc]',e);notice('Unavailable here. Use Spotify in the top row.')}}
 let mode='',last='Queue',uri='',track={},time=0,duration=0,playing=false,idx=-1,key='',drag=null,seeking=false,ref=demo&&location.hash==='#reference', request=0, lyrics=[], lyricState='',librarySeq=0,items=[],folder='',angle=0,lastFrame=0;
 const noMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const prep=s=>String(s||'').trim();
 function raw(item){const a=item?.contextTrack||item?.track||item||{}, m=a.metadata||a;return {uri:a.uri||m.uri,uid:a.uid||m.uid,title:m.title||a.name||'',artist:m.artist_name||a.artists?.map(x=>x.name).join(', ')||m.album_artist_name||m.show_name||'',albumUri:m.album_uri||a.album?.uri,album:m.album_title||m.album_name||a.album?.name||'',len:parseInt(m.duration?.milliseconds||m.duration||a.duration_ms)||0,cover:[m.image_xlarge_url,m.image_large_url,m.image_url,m.image_small_url,a.images?.[0]?.url].filter(Boolean),m}}
 function imageUrl(val){
  if(typeof val!=='string')return '';
  if(/^spotify:mosaic:(?:[0-9a-f]{40}:){3}[0-9a-f]{40}$/i.test(val))return 'https://mosaic.scdn.co/300/'+val.split(':').slice(2).join('');
  if(/^spotify:image:[0-9a-f]+$/i.test(val))return 'https://i.scdn.co/image/'+val.slice(14);
  if(/^https:\/\/([a-z0-9.-]+\.)?(scdn\.co|spotifycdn\.com|spotify\.com|spotifycdn\.net)\//i.test(val))return val;
  return '';
 }
 function setArt(box,list,title){
  box.classList.remove('empty');box.textContent='';box.title=title||'';box.style.cssText='';
  if(demo&&S.rmpcExample.art(box,list))return;
  const urls=[...new Set(list.map(imageUrl).filter(Boolean))];
  const id=box._load=(box._load||0)+1;
  function load(){
   if(id!==box._load)return;
   const url=urls.shift();
   if(!url){box.classList.add('empty');box.textContent='♫';return}
   const im=new Image();im.onload=()=>{if(id===box._load)box.style.backgroundImage='url('+JSON.stringify(url)+')'};im.onerror=load;im.src=url;
  }
  load()
 }
 const paths={'Spotify search':'/search','Liked Songs':'/collection/tracks','Your Episodes':'/collection/episodes','Local Files':'/collection/local-files','Genre':'/browse/genres','Browse':'/browse/genres','Live Events':'/concerts','Marketplace':'/marketplace','Settings':'/preferences','Listening history':'/history','Spotify queue':'/queue','Spotify lyrics':'/lyrics','Spotify Home':'/','Discover':'/browse/discover','New releases':'/browse/newreleases','All recents':'/recents'};
 function route(path){
  if(!path)return;
  if(demo)return S.rmpcExample.page(path);
  switchTo('Native');H.push(path)
 }
 function openURI(u){
  if(!u)return;
  const p=u.split(':');
  if(p[1]==='folder'){folder=u;return switchTo('Directories')}
  if(p[1]==='local'||u.includes(':local-files'))return route(paths['Local Files']);
  if(p[1]==='collection')return route(u.includes('episodes')?paths['Your Episodes']:paths['Liked Songs']);
  if(p[1]==='user'&&p[3]==='playlist')return route('/playlist/'+encodeURIComponent(p[4]));
  if(['episode','artist','album','playlist','show','track','user','genre','audiobook'].includes(p[1]))return route('/'+(p[1]==='audiobook'?'show':p[1])+'/'+encodeURIComponent(p[2]));
  return notice('Open this item from Spotify’s library.')
 }
 function choose(name){
  $('more').hidden=true;
  if(name==='More')return;
  if(name==='Spotify'){if(demo)return S.rmpcExample.page('/');return switchTo('Native')}
  if(paths[name])return route(paths[name]);
  if(name==='Playlists'&&mode==='Playlist'&&!opened.album&&opened.source==='Playlists')return closePlaylist();
  if(name==='Playlists'&&mode!=='Playlist'&&!opened?.album&&opened?.source==='Playlists')return switchTo('Playlist');
  folder='';switchTo(name)
 }
 function navigation(){
  const tabs=ref?['Queue','Directories','Artists','Album Artists','Albums','Genre','Playlists','Search']:['Home','Queue','Vinyl','Jam','Artists','Albums','Playlists','Search','More','Spotify'];
  const path=H.location?.pathname;
  const active=mode==='Native'?tabs.find(k=>paths[k]===path)||'Spotify':mode==='Playlist'?(opened?.album?'Albums':'Playlists'):mode==='Artist'?'Artists':mode==='Library'?'Home':['Audio','Listening stats'].includes(mode)?'More':mode;
  nav.replaceChildren();
  for(const name of tabs){
   const b=btn(name,()=>name==='More'?toggleMenu():choose(name),name===active?'on':'');
   b.setAttribute('aria-pressed',String(name===active));nav.append(b)
  }
  const b=nav.querySelector('.on');if(b)nav.scrollLeft=Math.max(0,b.offsetLeft-(nav.clientWidth-b.offsetWidth)/2)
 }
 function toggleMenu(){
  const menu=$('more');menu.hidden=!menu.hidden;if(menu.hidden)return;
  const options=['Audio','Listening stats','Liked Songs','Your Episodes','Directories','Album Artists','Genre','Local Files','Music','Podcasts','Audiobooks','Live Events','All recents','Listening history','Spotify search','Spotify queue','Spotify lyrics','New releases','Discover','Marketplace','Settings','Spotify Home'];
  menu.replaceChildren(...options.map(t=>btn(t,()=>choose(t))));
  menu.prepend(btn(hideSpectrum?'Show spectrum':'Hide spectrum',toggleSpectrum))
 }
 nav.addEventListener('wheel',e=>{
  if(nav.scrollWidth>nav.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
   e.preventDefault();nav.scrollLeft+=e.deltaY
  }
 },{passive:false});
 function switchTo(name,restore){
  if(demo&&(name==='Off'||name==='Native'))return S.rmpcExample.page('/');
  cancelDrag();seeking=false;closePicker();selectTrack(null);
  if(mode==='Audio')stopAudioCheck();
  mode=name;shell.dataset.page=name;jam.visible(name==='Jam');paintQueue();if(mode!=='Queue'&&mode!=='Playlist')disconnect();
  const meterParent=mode==='Playlist'?$('sideQueue'):$('right');
  if(spectrum.parentElement!==meterParent)meterParent.append(spectrum);
  const native=mode==='Native',off=mode==='Off';
  shell.hidden=native||off;shell.classList.toggle('ref',ref);
  librarySeq++;clearSearch();
  shell.classList.toggle('desktop',!demo&&!native&&!document.fullscreenElement);
  $('move').hidden=demo||native||!!document.fullscreenElement;
  $('more').hidden=true;$('notice').hidden=true;
  if(off||native)return;
  navigation();

  last=name;key='';idx=-1;
  $('queue').hidden=name!=='Queue';$('vinyl').hidden=name!=='Vinyl';
  $('playlist').hidden=name!=='Playlist';
  $('discover').hidden=name!=='Search';$('profile').hidden=name!=='Artist';
  $('library').hidden=['Queue','Vinyl','Playlist','Search','Artist','Listening stats','Audio','Jam'].includes(name);
  $('audioPage').hidden=name!=='Audio';
  if(name==='Audio')startAudioCheck();
  $('listening').hidden=name!=='Listening stats';
  if(name==='Listening stats')renderStats();
  if(name==='Artist'&&restore)artistStats?.show();
  if(name==='Search'&&!restore)$('query').select();
  $('previous').hidden=$('next').hidden=ref;
  $('lengthLabel').textContent=ref?'Len':'Length';
  if(!$('library').hidden)readLibrary(name,restore);
  tick();
  if(mode==='Vinyl'&&openRecord&&uri&&(!lyricState||lyricState==='error'))loadLyrics()
 }
 function fill(r,n){r.value=n;r.style.setProperty('--fill',clamp(n/Number(r.max)*100,0,100)+'%')}
 function seek(n){if(duration>0){seekGuard=performance.now()+280;time=clamp(Math.round(n),0,Math.max(0,duration-1));execute(()=>transport('seek',time));progress(time)}}
 function progress(n){
  const stamp=fmt(n)+' / '+fmt(duration);writeText('time',stamp);writeText('times',stamp);
  $('seek').max=Math.max(1,duration);fill($('seek'),n);
  $('disc').setAttribute('aria-valuemax',duration);$('disc').setAttribute('aria-valuenow',Math.floor(n));$('disc').setAttribute('aria-valuetext',stamp);
  if(mode==='Vinyl')renderWords(n)
 }
 // Adapted from SplashFix's Spicetify Lyrics Overlay v5 (Apache-2.0).
// https://github.com/SplashFix/spicetify-lyrics-plus/blob/main/spicetify-lyrics-overlay.js
// Changes for Vinyl: keep one rail per track, use fractional pixel offsets,
// share the player's animation frame, and recenter wrapped lines on resize.
function makeLyricsOverlay(view, rail, seekTo, reducedMotion) {
 let lines=[], nodes=[], currentIdx=-1, position=0, animation=null, manualUntil=0;
 let lastScrollTarget=null, dirty=true, lastTime=-1;
 let wheel=null;
 function glide(now){
  if(!wheel)return;
  const {from,target,stamp,plain}=wheel;
  // Accumulate notches into one destination, independent of monitor refresh rate.
  const fraction=1-Math.exp(-Math.max(0,now-stamp)/67);
  let y=from+(target-from)*fraction;
  if(reducedMotion.matches||Math.abs(target-y)<.35){y=target;wheel=null}
  else {wheel.from=y;wheel.stamp=Math.max(now,stamp)}
  if(plain)view.scrollTop=y;else move(y)
 }
 const observer=new ResizeObserver(()=>{ dirty=true });
 observer.observe(view);observer.observe(rail);
 function move(y){
  position=y;
  rail.style.transform='translate3d(0,'+(-y)+'px,0)'
 }
 function animateLyricsScroll(targetTop, instant){
  wheel=null;
  const endTop=targetTop;
  if(!instant&&lastScrollTarget!==null&&Math.abs(endTop-lastScrollTarget)<2)return;
  lastScrollTarget=endTop;
  const distance=Math.abs(endTop-position);
  if(instant||reducedMotion.matches||distance<1){
   animation=null;move(endTop);return
  }
  animation={from:position,to:endTop,start:performance.now(),
   duration:Math.max(260,Math.min(480,distance*.88))}
 }
 function step(now){
  if(!animation)return;
  const {from,to,start,duration}=animation;
  const progress=Math.max(0,Math.min(1,(now-start)/duration));
  const eased=(-(Math.cos(Math.PI*progress)-1))/2;
  const nextTop=from+(to-from)*eased;
  if(reducedMotion.matches||progress>=1||Math.abs(to-nextTop)<=.35){
   move(to);animation=null
  }else move(nextTop)
 }
 function updateHighlight(progress, force=false){
  if(!lines.length||view.classList.contains('plainLyrics')||!view.clientHeight)return;
  let lo=0, hi=lines.length-1, idx=0;
  while(lo<=hi){
   const mid=(lo+hi)>>1;
   if(lines[mid].ms<=progress){idx=mid;lo=mid+1}
   else hi=mid-1
  }
  // Ignore small backward playback corrections at a line boundary.
  if(!force&&idx<currentIdx&&lines[currentIdx].ms-progress<110)idx=currentIdx;
  const now=performance.now();
  const manual=manualUntil>now;
  if(manualUntil&&!manual){manualUntil=0;force=true;view.classList.remove('reading')}
  if(idx===currentIdx&&!dirty&&!force)return;
  const instant=dirty||currentIdx<0||Math.abs(currentIdx-idx)>5;
  const previous=currentIdx;
  currentIdx=idx;dirty=false;
  const activeEl=nodes[idx];
  if(previous!==idx){
   if(previous>=0){
    nodes[previous].classList.remove('lit');nodes[previous].tabIndex=-1;
    nodes[previous].removeAttribute('aria-current')
   }
   activeEl.classList.add('lit');activeEl.tabIndex=0;activeEl.setAttribute('aria-current','true');
   const fade=[.48,.34,.24,.15,.09];
   const paint=anchor=>{
    for(let j=Math.max(0,anchor-5);j<=Math.min(nodes.length-1,anchor+5);j++){
     const dist=j-idx;
     const opacity=dist===0 ? 1 : dist<0 ? (dist===-1 ? .23 : .13) : (fade[dist-1]||.09);
     nodes[j].style.setProperty('--opacity',opacity)
    }
   };
   paint(previous);paint(idx)
  }
  if(!manual)animateLyricsScroll(activeEl.offsetTop+activeEl.offsetHeight/2-view.clientHeight*.40,instant)
 }
 function setLines(next){
  wheel=null;
  lines=next;currentIdx=-1;dirty=true;manualUntil=0;lastTime=-1;
  lastScrollTarget=null;animation=null;view.classList.remove('reading');
  const plain=next[0]?.ms===null;
  view.classList.toggle('plainLyrics',plain);
  view.scrollTop=0;move(0);
  if(plain){
   nodes=[];dirty=false;
   rail.replaceChildren(...lines.map(l=>{const line=document.createElement('div');line.textContent=l.text;return line}));
   return
  }
  nodes=lines.map(l=>{
   const b=document.createElement('button');b.textContent=l.text;b.tabIndex=-1;
   b.onclick=()=>{manualUntil=0;view.classList.remove('reading');seekTo(l.ms);updateHighlight(l.ms,true)};
   return b
  });
  rail.replaceChildren(...nodes)
 }
 view.addEventListener('wheel',e=>{
  if(!lines.length||view.inert||e.ctrlKey||!e.deltaY)return;
  e.preventDefault();
  const plain=view.classList.contains('plainLyrics'),now=performance.now();
  if(!plain){
   animation=null;manualUntil=now+2300;
   view.classList.add('reading');lastScrollTarget=null
  }
  const shift=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?view.clientHeight:1);
  const from=wheel?.from??(plain?view.scrollTop:position);
  const base=wheel&&Math.sign(shift)===Math.sign(wheel.target-from)?wheel.target:from;
  const min=plain?0:-view.clientHeight*.4;
  const max=plain?view.scrollHeight-view.clientHeight:rail.offsetHeight+min;
  wheel={from,target:Math.max(min,Math.min(max,base+shift)),stamp:wheel?.stamp??now,plain};
  if(reducedMotion.matches)glide(now)
 },{passive:false});
 return {setLines, updateHighlight,
  resync(progress){
   if(!manualUntil)return;
   manualUntil=0;wheel=null;view.classList.remove('reading');
   updateHighlight(progress,true)
  },
  frame(now,progress){
   glide(now);
   if(view.classList.contains("plainLyrics"))return;
   if(dirty||manualUntil||Math.abs(lastTime-progress)>16){updateHighlight(progress);lastTime=progress}
   step(now)
  },
  reflow(){wheel=null;dirty=true;animation=null;manualUntil=0;view.classList.remove('reading')}
 }
}

 const disc=$('disc'),vinyl=$('vinyl'),words=$('words');
 const overlay=makeLyricsOverlay(words,$('lines'),seek,noMotion);
 vinyl.addEventListener('click',e=>{
  if(e.target===vinyl&&layout==='lyrics'&&!drag)overlay.resync(position())
 });
 let openRecord=false,layout='',animation=0,seekGuard=0;
 function layoutVinyl(){
  if(drag||mode!=='Vinyl')return;
  const keepPlace=layout==='lyrics'&&lyricState==='loading';
  const next=!openRecord?'sleeved':lyrics.length||keepPlace?'lyrics':'centered';
  if(layout===next)return;
  layout=next;
  vinyl.dataset.layout=next;
  words.inert=next!=='lyrics';
  disc.setAttribute('aria-description',openRecord?'Drag left to return the record. Turn to seek.':'Drag right to open the record. Turn to seek.');
  if(next==='lyrics'){overlay.reflow();overlay.updateHighlight(time,true)}
 }
 function flip(){
  openRecord=!openRecord;
  if(openRecord&&uri&&!['loading','waiting','ready'].includes(lyricState))loadLyrics();
  layoutVinyl()
 }
 function renderWords(n){
  layoutVinyl();
  if(layout==='lyrics')overlay.updateHighlight(n)
 }
 function spin(){$('label').style.transform='rotate('+angle+'rad)'}
 function clearDrag(){
  const d=drag;
  if(!d)return;
  drag=null;
  if(disc.hasPointerCapture(d.id))disc.releasePointerCapture(d.id);
  vinyl.classList.remove('pulling');
  for(const key of ['--pull','--return','--fade','--travel'])vinyl.style.removeProperty(key);
  return d
 }
 function cancelDrag(){
  const d=clearDrag();if(!d)return;
  if(d.kind==='turn'){angle=d.angle;spin()}
  progress(time)
 }
 disc.onpointerdown=e=>{
  if(e.button!==0||drag||!e.isPrimary)return;
  const r=disc.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;
  const dx=e.clientX-cx,dy=e.clientY-cy;
  disc.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,size:r.width,
   radius:Math.hypot(dx,dy),a:Math.atan2(dy,dx),angle,rotation:0,ms:time,
   at:time,uri,kind:'pending',moved:false,direction:openRecord?-1:1,
   threshold:clamp(r.width*.105,26,56),maxDrift:0};
  e.preventDefault();disc.focus({preventScroll:true})
 };
 function moveRecord(e){
  const d=drag;
  if(!d||d.id!==e.pointerId)return;
  const x=e.clientX-d.x,y=e.clientY-d.y,dx=e.clientX-d.cx,dy=e.clientY-d.cy;
  const distance=Math.hypot(x,y),radius=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  const delta=Math.atan2(Math.sin(a-d.a),Math.cos(a-d.a));
  d.a=a;
  d.maxDrift=Math.max(d.maxDrift,Math.abs(radius-d.radius));
  if(distance>=5)d.moved=true;
  if(distance<5&&d.kind==='pending'){d.rotation=0;d.a=Math.atan2(d.y-d.cy,d.x-d.cx);return}
  if(radius>d.size*.065)d.rotation+=delta;
  if(d.kind==='pending'){
   // A straight pull wins ambiguous starts. Lock turning once the cursor
   // follows the rim, so the far side of a circle can't return the sleeve.
   if(Math.abs(x)>=Math.abs(y)*1.18&&Math.abs(x)>7)d.kind='slide';
   else if(d.radius>d.size*.10&&Math.abs(d.rotation)>.075&&
           d.maxDrift<distance*.68&&duration&&uri)d.kind='turn'
  }
  if(d.kind==='slide'){
   // A gesture starting at twelve or six o'clock can still curve into a turn.
   const arcing=Math.abs(d.rotation)>.45&&Math.abs(y)>Math.abs(x)*.16&&
     d.maxDrift<Math.max(5,d.radius*.085)&&d.radius>d.size*.17;
   if(arcing&&duration&&uri){
    d.kind='turn';vinyl.classList.remove('pulling');
    vinyl.style.removeProperty('--pull');vinyl.style.removeProperty('--return');
    vinyl.style.removeProperty('--fade');vinyl.style.removeProperty('--travel')
   }
  }
  if(d.kind==='slide'){
   const pull=clamp(x*d.direction,0,d.size*.45),part=clamp(pull/(d.threshold*1.65),0,1);
   vinyl.classList.add('pulling');
   vinyl.style.setProperty('--pull',(d.direction*pull)+'px');
   vinyl.style.setProperty('--travel',(-pull*.48)+'px');
   vinyl.style.setProperty('--fade',String(1-part*.82));
   vinyl.style.setProperty('--return',String(part*.8))
  }else if(d.kind==='turn'){
   angle=d.angle+d.rotation;spin();
   d.ms=clamp(d.at+d.rotation*30000/(Math.PI*2),0,duration);progress(d.ms)
  }
 }
 disc.onpointermove=moveRecord;
 disc.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  moveRecord(e);
  const d=clearDrag();
  if(d.uri!==currentTrack().uri){progress(time);return}
  if(!d.moved&&d.uri){press('play');return}
  const x=(e.clientX-d.x)*d.direction,y=Math.abs(e.clientY-d.y);
  if(d.kind==='slide'&&x>=d.threshold&&x>=y*1.08)flip();
  else if(d.kind==='turn'&&Math.abs(d.ms-d.at)>75){seek(d.ms);return}
  progress(time)
 };
 disc.onpointercancel=disc.onlostpointercapture=cancelDrag;
 window.addEventListener('blur',cancelDrag);
 window.addEventListener('resize',cancelDrag);
 disc.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();return}
  if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();if(!drag)flip()}
  if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();e.stopPropagation();seek(time+(['ArrowRight','ArrowUp'].includes(e.key)?5000:-5000))
  }
 };
 function animate(t){
  if(mode!=='Vinyl'){animation=0;return}
  if(!document.hidden){
   if(playing&&!drag&&!noMotion.matches){
    angle+=Math.max(0,Math.min(t-lastFrame,80))*Math.PI/11500;spin()
   }
   if(layout==='lyrics'){
    const n=drag?.kind==='turn'?drag.ms:seeking?+$('seek').value:
     t<seekGuard?time:clamp(position(),0,duration);
    overlay.frame(t,n)
   }
  }
  lastFrame=t;animation=requestAnimationFrame(animate)
 }
 async function spotifyLyrics(u,id){
  if(demo)return S.rmpcExample.lyrics(u);
  if(!/^spotify:track:[a-zA-Z0-9]+$/.test(u))return null;
  const host='https://spclient.wg.spotify.com/color-lyrics/v2';
  const endpoint='/track/'+u.split(':')[2];
  const builder=platform.RequestBuilder||safe(()=>platform.Registry.resolve(Symbol.for('RequestBuilder')));
  for(let attempt=0;attempt<2;attempt++){
   if(attempt)await new Promise(done=>setTimeout(done,650));
   if(id!==request)return null;
   const art=imageUrl(track.m?.image_url)||imageUrl(track.cover[0]);
   const path=endpoint+(art?'/image/'+encodeURIComponent(art):'');
   let timeout;
   try{
    const lookup=!attempt&&builder?.build?builder.build().withHost(host).withPath(path)
     .withQueryParameters({format:'json',vocalRemoval:false}).withEndpointIdentifier('/track/{trackId}').send():
     S.CosmosAsync.get(host+path+'?format=json&vocalRemoval=false');
    const response=await Promise.race([lookup,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('timeout')),5000)})]);
    const result=response?.body??response;
    const status=response?.status||result?.code||result?.error?.status;
    if(status===429||status===403||status===401)throw Object.assign(Error('lyrics unavailable'),{status});
    if(result?.lyrics?.lines?.length)return result;
    if(attempt){
     if(status>=400&&status!==404||result?.error&&!status)throw Error('lyrics unavailable');
     return null
    }
   }catch(e){
    const status=e?.status||e?.response?.status;
    if(attempt||[401,403,429].includes(status))throw e
   }finally{clearTimeout(timeout)}
  }
 }
 async function loadLyrics(){
  const id=++request, u=uri;
  lyricState='loading';renderWords(time);
  // A short lookup between two vocal tracks shouldn't bounce the disc.
  const settle=setTimeout(()=>{
   if(request===id&&lyricState==='loading'&&layout==='lyrics'){
    lyricState='waiting';layoutVinyl()
   }
  },550);
  try{
   const result=await spotifyLyrics(u,id);
   if(id!==request)return;
   const lines=result?.lyrics?.lines||[];
   const parsed=lines.map(l=>({text:prep(l.words),ms:Number(l.startTimeMs)})).filter(l=>l.text&&l.text!=='♪');
   const timed=parsed.filter(l=>Number.isFinite(l.ms)&&l.ms>=0);
   lyrics=result?.lyrics?.syncType!=='UNSYNCED'&&timed.some(l=>l.ms>0)?
    timed.sort((a,b)=>a.ms-b.ms):parsed.map(l=>({text:l.text,ms:null}));
   lyricState=lyrics.length?'ready':'none'
  }catch(e){if(id!==request)return;lyricState=String(e).includes('404')?'none':'error'}
  finally{clearTimeout(settle)}
  overlay.setLines(lyrics);
  if(mode==='Vinyl')renderWords(time)
 }
 // Queue color roles use OKLCH. Keep perceived brightness stable as the cover hue changes.
// The sampled pixels are either RGBA or a small weighted histogram in the silent preview.
function coverPalette(pixels,original,histogram=false){
 const rad=Math.PI/180;
 function lch(r,g,b){
  const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  r=lin(r);g=lin(g);b=lin(b);
  const l=Math.cbrt(.412221*r+.536333*g+.051446*b);
  const m=Math.cbrt(.211903*r+.680700*g+.107397*b);
  const s=Math.cbrt(.088302*r+.281719*g+.629979*b);
  const a=1.977998*l-2.428592*m+.450594*s,y=.025904*l+.782772*m-.808676*s;
  return [.210454*l+.793618*m-.004072*s,Math.hypot(a,y),Math.atan2(y,a)/rad]
 }
 function hex(L,C,h){
  // Reduce chroma into sRGB instead of clipping individual channels and shifting hue.
  for(;;C*=.93){
   const a=C*Math.cos(h*rad),b=C*Math.sin(h*rad);
   const l=(L+.396338*a+.215804*b)**3,m=(L-.105561*a-.063854*b)**3,s=(L-.089484*a-1.291486*b)**3;
   const rgb=[4.076742*l-3.307712*m+.23097*s,-1.268438*l+2.609757*m-.341319*s,-.004196*l-.703419*m+1.707615*s];
   if(rgb.every(v=>v>=0&&v<=1))return '#'+rgb.map(v=>Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)).toString(16).padStart(2,'0')).join('')
  }
 }
 const bins=Array.from({length:36},()=>({x:0,y:0,w:0,c:0}));
 let size=0;
 for(let i=0;i<pixels.length;i+=4){
  const n=histogram?pixels[i+3]:pixels[i+3]/255;
  size+=n;
  const [L,C,h]=lch(pixels[i],pixels[i+1],pixels[i+2]);
  if(L<.16||L>.965||C<.027)continue;
  const weight=n*Math.min(C,.2)**1.4*(1-Math.abs(L-.60));
  for(let d=-3;d<=3;d++){
   const bin=bins[(Math.round(h/10)+d+36)%36], w=weight*(1-Math.abs(d)/4);
   bin.x+=w*Math.cos(h*rad);bin.y+=w*Math.sin(h*rad);bin.w+=w;bin.c+=C*w
  }
 }
 const main=bins.sort((a,b)=>b.w-a.w)[0];
 if(!size||main.w<size*.00032)return original;
 const h=Math.atan2(main.y,main.x)/rad, richness=Math.min(1,main.c/main.w*5);
 // Retain the original near-black ground, bright selection, contrasting artist and
 // stepped sweep. Rotate every stop by the same angle as the original blue accent.
 const hue=code=>lch(...code.match(/../g).map(x=>parseInt(x,16)));
 const offset=h-hue(original.accent.slice(1))[2];
 return {
  bg:hex(.203,.012+.007*richness,h),bar:hex(.256,.023,h),fg:hex(.862,.042,h),
  dim:hex(.644,.047,h),accent:hex(.754,.085+.057*richness,h),
  gold:hex(.794,.113,hue(original.gold.slice(1))[2]+offset),select:hex(.307,.05,h),
  meter:original.meter.map(code=>{
   const [L,C,H]=hue(code.slice(1));return hex(L,C*(.73+.27*richness),H+offset)
  })
 }
}

const original={
  "bg": "#15161e", "bar": "#1e2030", "fg": "#c0caf5", "dim": "#7885ac",
  "accent": "#7aa2f7", "gold": "#e0af68", "select": "#364a75",
  "meter": ["#ff2d7d", "#ff3e90", "#ff4fa3", "#ff5fb5", "#fc6fcb", "#e877e7", "#d27fff",
            "#b585ff", "#998bff", "#8093ff", "#669cff", "#4aacff", "#31b9fb", "#1dc8f5"]
};
let palette=original,painted=null,coverRequest=0;
const spectrum=$('meter');
const spectrumKey='rmpc.spectrum.v1';
let hideSpectrum=safe(()=>localStorage.getItem(spectrumKey)==='hidden',false);
function toggleSpectrum(){
 hideSpectrum=!hideSpectrum;
 safe(()=>localStorage.setItem(spectrumKey,hideSpectrum?'hidden':'shown'));
 $('more').hidden=true;updateMeter()
}
let frame=0,visiblePalette=original;
function paintQueue(){
 const p=playing&&uri&&!ref?palette:original;
 if(p===painted)return;
 painted=p;
 cancelAnimationFrame(frame);
 if(noMotion.matches||ref||document.hidden){drawPalette(p);return}
 const from=visiblePalette,start=performance.now();
 function blend(now){
  const t=clamp((now-start)/265,0,1);
  if(t>=1){drawPalette(p);return}
  const w=t*t*(3-2*t);
  const mix=(a,b)=>'#'+[1,3,5].map(i=>{
   const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);
   return Math.round(x+(y-x)*w).toString(16).padStart(2,'0')
  }).join('');
  const mid={};
  for(const k of Object.keys(p))mid[k]=k==='meter'?p[k].map((c,i)=>mix(from[k][i],c)):mix(from[k],p[k]);
  drawPalette(mid);frame=requestAnimationFrame(blend)
 }
 frame=requestAnimationFrame(blend)
}
function drawPalette(p){
 visiblePalette=p;
 for(const [k,v] of Object.entries(p))if(k!=='meter')shell.style.setProperty('--'+k,v);
 const gradient=p.meter.map((c,i)=>c+' '+i*100/14+'% '+(i+1)*100/14+'%').join(',');
 spectrum.style.setProperty('--spectrum','linear-gradient(to top,'+gradient+')')
}
async function sampleCover(t){
 const job=++coverRequest;
 let result=original;
 if(demo)result=coverPalette(S.rmpcExample.samples[Number(t.uri?.split(':').pop())]||[],original,true);
 else{
  // A separate anonymous image keeps the visible cover intact if a CDN denies canvas access.
  for(const url of new Set(t.cover.map(imageUrl).filter(Boolean))){
   if(job!==coverRequest)return;
   try{
    const img=new Image();img.crossOrigin='anonymous';img.src=url;
    await img.decode();
    if(job!==coverRequest)return;
    const canvas=el('canvas');canvas.width=canvas.height=48;
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,48,48);
    result=coverPalette(ctx.getImageData(0,0,48,48).data,original);
    break
   }catch{}
  }
 }
 if(job===coverRequest){palette=result;paintQueue()}
}
function meter(values){
 const empty=!values?.length;
 if(spectrum.hidden!==empty){
  $('right').classList.toggle('plain',empty);spectrum.hidden=empty;
  if(!empty&&!ref&&mode==='Queue'){
   const list=$('tracks'),row=list.children[idx];
   if(row&&row.offsetTop-list.offsetTop>=list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,(idx-1)*row.offsetHeight)
  }
 }
 if(empty)return;
 if(spectrum.children.length!==values.length)
  spectrum.replaceChildren(...Array.from(values,()=>el('i')));
 values.forEach((n,i)=>{
  const bar=spectrum.children[i],height=clamp(Math.round(n),0,14);
  if(height!==bar._height){
   bar._height=height;bar.style.setProperty('--cut',(14-height)*100/14+'%')
  }
 })
}
let socket=null,retryAt=0,lastPacket=0;
const floor=new Array(23).fill(0);
function disconnect(){
 const old=socket;socket=null;old?.close();
 if(old)retryAt=0;
 if(!spectrum.hidden)meter(null)
}
function updateMeter(){
 if(!ref&&hideSpectrum){disconnect();return}
 if(demo){if(mode==='Queue'||mode==='Playlist')meter(S.rmpcExample.levels);return}
 if((mode!=='Queue'&&mode!=='Playlist')||document.hidden||!uri||!readControl('play')){disconnect();return}
 const now=performance.now();
 if(socket){
  if(now-lastPacket>2500){disconnect();meter(null);retryAt=now+2500}
  return
 }
 if(now<retryAt)return;
 retryAt=now+5000;
 try{
  const ws=socket=new WebSocket('ws://127.0.0.1:17643/rmpc-spectrum-v1');
  lastPacket=now;ws.binaryType='arraybuffer';
  ws.onmessage=({data})=>{
   if(socket!==ws||!(data instanceof ArrayBuffer)||data.byteLength!==23)return;
   lastPacket=performance.now();
   spectrum.title='Spotify · Live spectrum · 35 Hz – 16 kHz';
   meter(new Uint8Array(data))
  };
  ws.onclose=()=>{if(socket===ws){socket=null;meter(null);retryAt=performance.now()+4500}}
 }catch{meter(null)}
}
document.addEventListener('visibilitychange',updateMeter);
window.addEventListener('pagehide',disconnect);

 let opened=null;
function closePlaylist(){
 const old=opened;if(!old)return;
 opened=null;switchTo(old.source,old)
}
$('backList').onclick=closePlaylist;
async function playPlaylist(t,button){
 if(button.disabled)return;
 button.disabled=true;
 try{
  const target=canonical(t.uri);
  await playItem({...t,uri:target});
  if(target.startsWith('spotify:playlist:'))rememberList(target)
 }finally{button.disabled=false}
}
$('playPlaylist').onclick=()=>execute(()=>playPlaylist(opened.info,$('playPlaylist')));
$('songFilter').oninput=()=>renderSongs(true);
function renderSideQueue(rows){
 const panel=$('upcoming');
 renderQueueRows(panel,rows,true);
 if(!rows.length)panel.textContent='Queue empty'
}
function playSong(page,t){
 if(demo)return S.rmpcExample.play(t);
 const log={featureIdentifier:page.album?'album':'playlist',referrerIdentifier:'other'};
 const options={skipTo:t.uid?{uri:t.uri,uid:t.uid}:{uri:t.uri,index:t.index}};
 return origin()?.play?origin().play({uri:page.uri},log,options):P.playUri(page.uri,log,options)
}
function markCurrent(){
 if(!opened)return;
 const token=[uri,track.uid,playing].join('/');
 if(opened.token===token)return;
 opened.token=token;
 const old=opened.current;
 if(old){old.classList.remove('now');old.firstChild.textContent=old.dataset.number}
 const matches=opened.buttons.get(uri)||[];
 const b=opened.current=matches.find(n=>n.dataset.uid===track.uid)||matches[0];
 if(b){b.classList.add('now');if(playing)b.firstChild.textContent='▶'}
}
function renderSongs(reset=false){
 const page=opened;if(!page)return;
 const list=$('songRows'),q=$('songFilter').value.trim().toLowerCase();
 if(reset){
  if(list.contains(selectedTrack))selectTrack(null);
  list.replaceChildren();list.scrollTop=0;page.buttons=new Map();page.rendered=0
 }
 const frag=document.createDocumentFragment();
 for(const t of page.rows.slice(page.rendered)){
  if(q&&![t.title,t.artist,t.album].some(s=>s.toLowerCase().includes(q)))continue;
  const b=el('button','songRow');
  b.disabled=!t.uri||t.unavailable;
  b.dataset.number=t.index+1;b.dataset.uid=t.uid||'';
  b.title=[t.artist,t.title,t.album].filter(Boolean).join(' — ');
  for(const s of [t.index+1,t.artist,t.title||'Unavailable',t.album,t.len?fmt(t.len):'—'])b.append(el('span','ellipsis',s||'—'));
  if(!b.disabled)bindTrack(b,t,()=>playSong(page,t),page.album?null:page);
  if(!page.buttons.has(t.uri))page.buttons.set(t.uri,[]);
  page.buttons.get(t.uri).push(b);frag.append(b)
 }
 page.rendered=page.rows.length;
 $('playPlaylist').disabled=page.done&&!page.rows.some(t=>t.uri&&!t.unavailable);
 list.querySelector('.status')?.remove();list.append(frag);
 page.token=null;markCurrent();
 const mins=Math.floor(page.ms/60000),n=page.rows.length;
 $('songCount').textContent=(q?list.childElementCount+' / ':'')+n+(n===1?' track':' tracks')+' · '+(mins>=60?Math.floor(mins/60)+'h ':'')+mins%60+'m';
 if(page.failed)list.append(btn('Couldn’t load tracks · Retry',()=>loadSongs(page),'status'));
 else if(!page.done)list.append(el('div','status','Loading…'));
 else if(!list.childElementCount)list.append(el('div','status',n?'No matches.':'Empty playlist.'))
}
function openPlaylist(t){
 const page=opened={source:mode,album:t.uri.startsWith('spotify:album:'),info:t,query:$('filter').value,scroll:$('list').scrollTop,
  uri:t.uri.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:'),rows:[],buttons:new Map(),ms:0,rendered:0};
 const playButton=$('playPlaylist');
 playButton.hidden=false;
 playButton.title=page.album?'Play album':'Play playlist';
 playButton.setAttribute('aria-label',playButton.title);
 $('playlistName').textContent=t.name||t.title||(page.album?'Album':'Playlist');
 $('backList').setAttribute('aria-label','Back to '+mode);
 if(!page.album)rememberList(page.uri);
 $('songFilter').value='';$('songRows').replaceChildren();
 switchTo('Playlist');$('songRows').scrollTop=0;
 return loadSongs(page)
}
async function loadSongs(page){
 page.failed=false;renderSongs();
 try{
  while(opened===page){
   const offset=page.rows.length,limit=100;
   const data=demo?{items:S.rmpcExample.rows,totalLength:S.rmpcExample.rows.length}:page.album?await albumTracks(page,offset):await platform.PlaylistAPI.getContents(page.uri,{offset,limit,trackExtensions:[]});
   if(opened!==page)return;
   if(!Array.isArray(data?.items))throw Error('Missing playlist items');
   const total=data.totalLength??data.total;
   if(!data.items.length&&offset<total)throw Error('Incomplete playlist');
   for(const item of data.items){
    const t=demo||page.album?{...item}:raw(item);
    t.index=page.rows.length;t.uid=item?.uid||t.uid;
    t.unavailable=t.unavailable||item?.isPlayable===false||item?.track?.isPlayable===false||item?.playability?.playable===false;
    page.rows.push(t);page.ms+=t.len||0
   }
   page.done=total!=null?page.rows.length>=total:data.items.length<limit;
   renderSongs();if(page.done)return
  }
 }catch(err){
  if(opened===page){console.warn('[rmpc] Playlist',err);page.failed=true;renderSongs()}
 }
}

// One track picker across the library, queue, playlist, artist and search views.
const accountId=safe(()=>platform.UserAPI._user.username,'local');
const recentKey='rmpc.destinations.v1.'+accountId;
const canonical=u=>u?.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:');
let recentLists=safe(()=>JSON.parse(localStorage.getItem(recentKey)),[]);
if(!Array.isArray(recentLists))recentLists=[];
function rememberList(u){
 recentLists=[u,...recentLists.filter(v=>u!==v)].slice(0,40);
 safe(()=>localStorage.setItem(recentKey,JSON.stringify(recentLists)))
}
let destCache=null,destTime=0,pickerId=0,selectedTrack=null,editBusy=false,undoEdit=null;
const picker=$('destination'),quick=$('quickQueue'),queueAPI=()=>platform.PlayerAPI||origin();
function closePicker(){pickerId++;picker.hidden=true}
async function destinations(){
 if(destCache&&Date.now()-destTime<30000)return destCache;
 const r=await platform.RootlistAPI?.getContents?.().catch(()=>null);
 const all=r?.items?flatten(r.items):await content('');
 destCache=unique(all.filter(p=>p.uri?.includes(':playlist:')&&p.name&&!p.isBooklist)
  .filter(p=>p.canAddTo??p.canAdd??p.canEditItems??p.isOwnedBySelf??true)
  .map(p=>({...p,name:p.name.replace(/[\u200B-\u200D\uFEFF]/g,'').trim(),uri:canonical(p.uri)})));
 destTime=Date.now();return destCache
}
function byRecent(p){
 const i=recentLists.indexOf(p.uri);
 return i>=0?1e14-i:Date.parse(p.lastPlayedAt||p.addedAt)||0
}
function bindPicker(b,t){
 if(!/^spotify:(track|episode|local):/.test(t.uri))return;
 b.oncontextmenu=e=>{
  e.preventDefault();e.stopPropagation();
  if(b._track)selectTrack(b);
  execute(()=>showPicker(t,e.clientX,e.clientY,b))
 }
}
async function showPicker(t,x,y,b){
 const seq=++pickerId,field=$('destInput'),list=$('destItems'),title=$('destTitle');
 $('more').hidden=true;
 const caption=el('b','ellipsis',t.title);caption.title=t.title;
 title.replaceChildren(caption);
 if(!b._track)title.append(btn('+ Queue',()=>{closePicker();return enqueue(t)}));
 field.value='';field.oninput=null;list.textContent='Loading…';
 const rect=b.getBoundingClientRect();
 const left=x||rect.left+20,top=y||rect.bottom;
 picker.hidden=false;
 function positionPicker(){
  picker.style.left=clamp(left,5,Math.max(5,innerWidth-picker.offsetWidth-5))+'px';
  picker.style.top=clamp(top,5,Math.max(5,innerHeight-picker.offsetHeight-5))+'px'
 }
 positionPicker();field.focus({preventScroll:true});
 try{
  const choices=(await destinations()).slice().sort((a,b)=>Number(b.name.toLowerCase()==='playlist')-Number(a.name.toLowerCase()==='playlist')||byRecent(b)-byRecent(a));
  if(seq!==pickerId)return;
  function render(){
   list.replaceChildren();
   const q=field.value.trim().toLowerCase();
   const subset=q?choices.filter(p=>p.name.toLowerCase().includes(q)):choices.slice(0,6);
   for(const p of subset){
    const dest=btn('',()=>{closePicker();return addSong(p,t)});
    const cover=el('div','art');
    setArt(cover,(p.images||[]).map(i=>i.url||i),p.name);
    dest.append(cover,el('span','ellipsis',p.name));
    dest.title=p.name;
    if(opened?.uri===p.uri&&opened.rows.some(s=>s.uri===t.uri)){
     dest.disabled=true;dest.append(el('span','','✓'))
    }
    list.append(dest)
   }
   if(!subset.length)list.textContent=q?'No matching playlists.':'No editable playlists.';
   list.scrollTop=0
  }
  field.oninput=render;render();positionPicker()
 }catch{if(seq===pickerId){list.textContent='Could not load playlists.';positionPicker()}}
}
document.addEventListener('pointerdown',e=>{
 if(!picker.hidden&&!e.composedPath().includes(picker))closePicker()
},true);
function placeQuick(){
 const b=selectedTrack;
 quick.hidden=true;
 if(!b?.isConnected||!b._track?.uri||!b.offsetHeight)return;
 const box=b.getBoundingClientRect(),panel=b.closest('#tracks,#upcoming,#songRows,#results,#profileTracks,#personal,#statsRows')||b.parentElement;
 const view=panel.getBoundingClientRect();
 if(box.top<view.top-1||box.bottom>view.bottom+1)return;
 quick.style.cssText='left:'+box.left+'px;top:'+box.top+'px;height:'+box.height+'px';
 quick.hidden=false
}
function selectTrack(b){
 if(selectedTrack!==b)selectedTrack?.classList.remove('picked');
 selectedTrack=b;
 if(b){b.classList.add('picked');b.focus({preventScroll:true})}
 placeQuick()
}
root.addEventListener('scroll',placeQuick,true);
window.addEventListener('resize',()=>{closePicker();placeQuick()});
const resizeQuick=new ResizeObserver(placeQuick);
for(const id of ['tracks','songRows','upcoming','results','profile','listening'])resizeQuick.observe($(id));
quick.onclick=()=>{const b=selectedTrack;if(b?.isConnected){b.focus({preventScroll:true});execute(()=>enqueue(b._track))}};
async function enqueue(t){
 if(quick.disabled)return;
 quick.disabled=true;
 try{
  const api=queueAPI(),entries=[{uri:t.uri,uid:null}];
  if(api?.addToQueue)await api.addToQueue(entries);
  else await S.addToQueue(entries);
  notice('Queued · '+t.title)
 }finally{quick.disabled=false}
}
function bindTrack(b,t,play,edit=null){
 b._track=t;b._edit=edit;
 b.onclick=e=>{
  if(e.target.closest('.albumJump'))return;
  selectTrack(b);
  if(e.detail===0)execute(play)
 };
 b.ondblclick=e=>{if(!e.target.closest('.albumJump'))execute(play)};
 bindPicker(b,t);
 b.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();
  const direction=e.key==='ArrowUp'?-1:1;
  const step=direction<0?'previousElementSibling':'nextElementSibling';
  let next=b[step];while(next?.disabled)next=next[step];
  if(!next?._track)return;
  if(e.altKey){if(edit&&next._edit===edit)execute(()=>moveTrack(b,next));return}
  next.scrollIntoView({block:'nearest'});selectTrack(next)
 };
 if(edit){
  b.draggable=true;
  b.ondragstart=e=>{selectTrack(b);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',t.uri);movingTrack=b};
  b.ondragover=e=>{
   if(movingTrack!==b&&movingTrack?._edit===edit&&movingTrack.parentElement===b.parentElement){
    e.preventDefault();b.classList.add(movingTrack.compareDocumentPosition(b)&4?'afterRow':'beforeRow')
   }
  };
  b.ondragleave=clearDrop;
  b.ondrop=e=>{
   const from=movingTrack;movingTrack=null;clearDrop();
   if(!from||from===b||from._edit!==edit||from.parentElement!==b.parentElement)return;
   e.preventDefault();execute(()=>moveTrack(from,b))
  };
  b.ondragend=()=>{movingTrack=null;clearDrop()}
 }
}
let movingTrack=null;
function clearDrop(){root.querySelectorAll('.afterRow,.beforeRow').forEach(n=>n.classList.remove('afterRow','beforeRow'))}
function editorKey(e){
 const path=e.composedPath(),target=path[0],k=e.key;
 if(!picker.hidden){
  if(k==='Escape'){e.preventDefault();closePicker();selectedTrack?.focus({preventScroll:true})}
  else if(k==='Enter'&&target===$('destInput')){e.preventDefault();$('destItems').querySelector('button:not(:disabled)')?.click()}
  else if(['ArrowDown','ArrowUp'].includes(k)){
   e.preventDefault();const nodes=[$('destInput'),...$('destItems').querySelectorAll('button:not(:disabled)')];
   nodes[(nodes.indexOf(target)+(k==='ArrowDown'?1:-1)+nodes.length)%nodes.length].focus()
  }
  e.stopPropagation();return true
 }
 if(target===$('query')&&k!=='Escape'){
  if(k==='Enter'&&!e.isComposing){e.preventDefault();searchMusic(true)}
  if(k==='ArrowDown'){e.preventDefault();$('results').querySelector('.item,.musicLine')?.focus()}
  e.stopPropagation();return true
 }
 if(target.tagName==='INPUT')return false;
 if(path.includes(host)&&undoEdit&&(e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){
  e.preventDefault();e.stopPropagation();execute(undoLast);return true
 }
 if(!selectedTrack||target!==selectedTrack||!target.isConnected)return false;
 if(['Delete','Backspace','+'].includes(k)){
  e.preventDefault();e.stopPropagation();
  if(!e.repeat)execute(()=>k==='+'?enqueue(target._track):removeTrack(target));
  return true
 }
 return false
}
function renderQueueRows(list,rows,compact=false){
 const prev=list.contains(selectedTrack)?selectedTrack._track:null,scroll=list.scrollTop;
 const keepFocus=prev&&root.activeElement===selectedTrack;
 if(prev)selectTrack(null);
 list.replaceChildren();
 let focus;
 idx=Math.max(0,rows.findIndex(t=>t.now));
 rows.forEach((t,i)=>{
  const b=el('button',(compact?'mini':'row')+(t.now?(compact?' now':' current'):''));
  b.title=t.artist+' — '+t.title+' · Double-click or Enter to play';
  const len=t.len?fmt(t.len):'–';
  for(const s of compact?[(t.now?'▶ ':'')+t.title,len]:[t.artist,t.title,t.album,len])b.append(el('span','ellipsis',s||'—'));
  if(!compact&&t.album){
   const album=b.children[2];album.className='albumJump';album.title='Open '+t.album;
   album.onclick=e=>{e.stopPropagation();execute(()=>albumForTrack(t))}
  }
  bindTrack(b,t,()=>playRow(t),t.upcoming?'queue':null);
  if(prev&&t.uid&&prev.uid===t.uid&&prev.uri===t.uri)focus=b;
  list.append(b)
 });
 if(focus){list.scrollTop=scroll;if(keepFocus)selectTrack(focus)}
 else list.scrollTop=!compact&&idx>0?(idx-1)*list.children[0].offsetHeight:0
}
$('cover').onclick=()=>execute(()=>albumForTrack(track));
$('cover').title='Open album';
$('album').onclick=()=>execute(()=>albumForTrack(track));
const trackRef=t=>({uri:t.uri,uid:t.uid});
function locate(rows,t){
 if(!t?.uid||rows.some(r=>r.uri===t.uri&&!r.uid))return -1;
 const index=rows.findIndex(x=>x.uid===t.uid&&x.uri===t.uri);
 return index>=0&&rows.filter(x=>x.uid===t.uid).length===1?index:-1
}
function verifyEdit(ok,msg='This list changed. Reopen it and try again.'){
 if(!ok)throw Object.assign(Error(msg),{display:msg})
}
async function writeMusic(fn){
 if(editBusy)return notice('Finishing the previous edit…');
 editBusy=true;
 try{await fn()}
 catch(e){console.warn('[rmpc] edit',e);notice(e.display||'Spotify could not apply the edit. Check playlist permissions.')}
 finally{editBusy=false}
}
async function addSong(p,t){
 await writeMusic(async()=>{
  const api=platform.PlaylistAPI;
  if(api.getItem&&await api.getItem(p.uri,t.uri))return notice('Already in '+p.name);
  await api.add(p.uri,[t.uri],{after:'end'},{silent:true});
  rememberList(p.uri);notice('Added to '+p.name);
  if(opened?.uri===p.uri)await reloadPage(opened)
 })
}
async function reloadPage(page){
 if(opened!==page)return;
 const scroll=$('songRows').scrollTop;
 opened={...page,rows:[],buttons:new Map(),ms:0,rendered:0,done:false,current:null};
 if($('songRows').contains(selectedTrack))selectTrack(null);
 $('songRows').replaceChildren();
 const next=opened;
 await loadSongs(next);
 if(opened===next)$('songRows').scrollTop=scroll
}
async function editRows(owner){
 if(owner==='queue')return (queueData().nextTracks||[]).map(raw);
 verifyEdit(owner===opened&&owner.done&&!owner.failed&&!owner.album);
 const api=platform.PlaylistAPI;
 const info=await api.getMetadata(owner.uri);
 verifyEdit((info?.canEditItems??info?.capabilities?.canEditItems??info?.isOwnedBySelf??owner.info?.isOwnedBySelf)===true,'This playlist is read-only.');
 verifyEdit(owner===opened);
 return owner.rows
}
function undoNotice(label,fn){
 undoEdit=fn;notice(label);
 $('notice').append(btn('Undo',undoLast,'undo'))
}
async function undoLast(){
 if(!undoEdit)return;
 await writeMusic(async()=>{
  const fn=undoEdit;undoEdit=null;await fn();notice('Edit undone.')
 })
}
async function editTrack(b,dest){
 const owner=b._edit,t=b._track;
 if(!owner)return;
 const q=owner==='queue',api=q?queueAPI():platform.PlaylistAPI;
 if(!q&&dest&&$('songFilter').value.trim())return notice('Clear the filter to reorder tracks.');
 const rows=await editRows(owner),i=locate(rows,t);
 verifyEdit(owner==='queue'?['Queue','Playlist'].includes(mode):mode==='Playlist');
 verifyEdit(i>=0&&b.isConnected,'Cannot safely identify this track. Reopen the list and retry.');
 const j=dest?locate(rows,dest._track):-1;
 if(dest)verifyEdit(j>=0&&i!==j&&dest.isConnected);
 const ref=trackRef(t);
 const adjacent=rows[i+1]||rows[i-1];
 if(adjacent)verifyEdit(locate(rows,adjacent)>=0);
 const restore=adjacent?{[rows[i+1]?'before':'after']:trackRef(adjacent)}:{after:'end'};
 async function move(to){
  if(q)await api.reorderQueue([ref],to);
  else await api.move(owner.uri,[ref],to)
 }
 if(dest)await move({[j<i?'before':'after']:trackRef(rows[j])});
 else if(q)await api.removeFromQueue([ref]);
 else await api.remove(owner.uri,[ref]);
 if(q){key='';refreshQueueIfActive()}
 else if(owner===opened){
  rows.splice(i,1);
  if(dest)rows.splice(j,0,t);
  else owner.ms-=t.len;
  rows.forEach((r,n)=>r.index=n);
  const scroll=$('songRows').scrollTop;
  renderSongs(true);$('songRows').scrollTop=scroll;
  if(dest&&mode==='Playlist'){
   const n=owner.buttons.get(t.uri)?.find(b=>b.dataset.uid===t.uid);
   if(n){n.scrollIntoView({block:'nearest'});selectTrack(n)}
  }
 }
 undoNotice((dest?'Moved · ':'Removed · ')+t.title,async()=>{
  if(q){
   const now=(queueData().nextTracks||[]).map(raw);
   if(adjacent)verifyEdit(locate(now,adjacent)>=0);
   if(dest)verifyEdit(locate(now,t)>=0);
   else verifyEdit(locate(now,t)<0)
  }
  if(dest)await move(restore);
  else if(!q)await api.add(owner.uri,[t.uri],restore,{silent:true});
  else if(adjacent)await api.insertIntoQueue([{uri:t.uri,uid:null}],restore);
  else await api.addToQueue([{uri:t.uri,uid:null}]);
  if(q){key='';refreshQueueIfActive()}
  else if(opened?.uri===owner.uri)await reloadPage(opened)
 })
}
function refreshQueueIfActive(){if(mode==='Queue'||mode==='Playlist')refreshQueue()}
const removeTrack=b=>writeMusic(()=>editTrack(b,null));
const moveTrack=(b,to)=>writeMusic(()=>editTrack(b,to));

// Prefer the running client's definitions. The desktop search bundle can be lazy-loaded.
const bundledQueries={"getAlbum":"0b6ce3511e1b02e4a40fa95440f992acbe85080eb308af9194322d708fc1914f","queryArtistOverview":"eafb1620d783ece118e72fbfede2b0064483e029d3c1aafafa1c2de0e25a89e7","getTrack":"e7b1bf4e95cb3d733d48b442f93006e9712fd504e8b88d7a82e6e3bac9306a6b","searchSuggestions":"384b40abf8539c17d0627bc004f87b92b98bead65ff7173f68895633c66b1c06","searchDesktop":"dd4baf2c2759133c5422531bda654eadd8363589991778e0496abb8b9d9a40bc"};
async function musicQuery(name,variables){
 const gql=S.GraphQL,hash=bundledQueries[name];
 const definition=gql?.Definitions?.[name]||(hash&&{name,operation:'query',sha256Hash:hash,value:null});
 if(!definition||!gql?.Request)throw Error(name+' unavailable');
 return (await gql.Request(definition,variables))?.data
}
const arrayOf=a=>Array.isArray(a)?a:Array.isArray(a?.items)?a.items:[];
const artOf=a=>arrayOf(a?.coverArt?.sources||a?.visuals?.avatarImage?.sources||a?.images?.items?.[0]?.sources||a?.images?.sources||a?.images).map(x=>x?.url||x?.src||x).filter(Boolean);
function normalizeSong(entry,parent){
 const value=entry?.item||entry;
 const t=value?.track||value?.data||value;
 if(!t?.uri?.startsWith('spotify:track:'))return null;
 const album=t.albumOfTrack||t.album||parent;
 const artists=arrayOf(t.artists).map(x=>({uri:x.uri,name:x.profile?.name||x.name})).filter(x=>x.name);
 return {uri:t.uri,uid:entry.uid||t.uid,title:t.name||t.title||'',artist:artists.map(x=>x.name).join(', '),artists,
  len:Number(t.duration?.totalMilliseconds||t.duration?.milliseconds||t.duration_ms||t.trackDuration?.totalMilliseconds)||0,
  album:album?.name||'',albumUri:album?.uri,cover:artOf(album),unavailable:t.playability?.playable===false||t.is_playable===false}
}
async function albumTracks(page,offset){
 const limit=50;
 try{
  const a=(await musicQuery('getAlbum',{uri:page.uri,locale:navigator.language,offset,limit}))?.albumUnion;
  const tracks=a?.tracksV2||a?.tracks;
  if(!tracks?.items)throw Error('No album');
  return {items:tracks.items.map(x=>normalizeSong(x,a)||{unavailable:true}),totalLength:tracks.totalCount??offset+tracks.items.length}
 }catch{
  const r=await S.CosmosAsync.get('https://api.spotify.com/v1/albums/'+page.uri.split(':').pop()+'/tracks?limit='+limit+'&offset='+offset);
  if(!r?.items)throw Error('Album unavailable');
  return {items:r.items.map(x=>normalizeSong(x,page.info)||{unavailable:true}),totalLength:r.total}
 }
}
async function albumForTrack(t){
 const source=mode;
 let u=t.albumUri||t.m?.album_uri,name=t.album;
 if(!u&&t.uri?.startsWith('spotify:track:')){
  const r=await musicQuery('getTrack',{uri:t.uri,trackUri:t.uri,locale:navigator.language}).catch(()=>null);
  const album=r?.trackUnion?.albumOfTrack||r?.track?.albumOfTrack;
  u=album?.uri;name||=album?.name;
  if(!u){
   const song=await S.CosmosAsync.get('https://api.spotify.com/v1/tracks/'+t.uri.split(':').pop());
   u=song?.album?.uri;name||=song?.album?.name
  }
 }
 if(mode!==source)return;
 if(!u?.startsWith('spotify:album:'))return notice('No album available for this track.');
 if(opened?.uri===u&&mode==='Playlist')return;
 if(mode==='Playlist')closePlaylist();
 return openPlaylist({uri:u,name})
}
const groupNames=['Artists','Playlists','Albums','Songs'];
function artBox(urls,label){
 const box=el('div','art');setArt(box,urls,label);return box
}
function musicCard(t){
 const song=!!t.title;
 const b=btn('',()=>song?playItem(t):t.type==='artist'?openArtist(t):openPlaylist(t),'item');
 const name=t.title||t.name,sub=t.artist||t.owner?.name||t.artists?.map(x=>x.name).join(', ')||t.type;
 const info=el('div','ellipsis');
 info.append(el('div','ellipsis',name),el('small','ellipsis',sub));
 b.append(artBox(t.cover||artOf(t),name),info);
 b.title=name+' · '+sub;b.dataset.uri=t.uri;
 if(song){bindPicker(b,t);b.disabled=!!t.unavailable}
 return b
}
function musicLine(t,i,style=''){
 const b=el('button','musicLine '+style);
 b.dataset.uri=t.uri;b.title=t.title+' · '+t.artist;b.disabled=!!t.unavailable;
 if(style==='mine')b.append(el('span','ellipsis',t.title),el('span','plays',t.count));
 else{
  if(style==='popular')b.append(el('span','rank',i+1));
  b.append(artBox(t.cover,t.album),el('span','ellipsis',t.title));
  if(style!=='popular')b.append(el('span','ellipsis',t.artist));
  b.append(el('span','ellipsis record',t.album||(style==='popular'?'':'—')),el('span','duration',t.len?fmt(t.len):'—'))
  if(style==='popular'&&!t.album)missingRelease(t,b.querySelector('.record'))
 }
 bindTrack(b,t,()=>playItem(t));
 return b
}
let marked='';
function markDiscovery(force=false){
 if(!force&&marked===mode+uri)return;
 marked=mode+uri;
 for(const n of $(mode==='Artist'?'profile':'results').querySelectorAll('.musicLine'))n.classList.toggle('current',n.dataset.uri===uri)
}
const heading=text=>el('div','musicHeading',text);
let artistPage=null;
function leaveArtist(){
 const old=artistPage;if(!old)return;
 artistPage=null;switchTo(old.source,old)
}
async function artistData(t){
 try{
  const a=(await musicQuery('queryArtistOverview',{uri:t.uri,locale:navigator.language,preReleaseV2:false,includeMusicVideoPreviews:false}))?.artistUnion;
  const d=a?.discography;
  if(!d)throw Error('Artist unavailable');
  const releases=[...arrayOf(d.popularReleasesAlbums),...['albums','singles'].flatMap(k=>arrayOf(d[k]).flatMap(x=>arrayOf(x.releases)))];
  const discs=unique(releases.map(x=>card(x,'album')));
  const tracks=arrayOf(d.topTracks).map(x=>normalizeSong(x)).filter(Boolean);
  for(const song of tracks){
   const disc=discs.find(r=>r.uri===song.albumUri)||discs.find(r=>artOf(r).some(url=>song.cover.includes(url)));
   song.album||=disc?.name||'';
   song.albumUri||=disc?.uri
  }
  return {images:artOf(a),tracks,releases:discs}
 }catch{
  const base='https://api.spotify.com/v1/artists/'+t.uri.split(':').pop();
  const [tracks,discs]=await Promise.allSettled([S.CosmosAsync.get(base+'/top-tracks?market=from_token'),S.CosmosAsync.get(base+'/albums?include_groups=album,single&limit=20')]);
  if(!tracks.value?.tracks&&!discs.value?.items)throw Error('Artist unavailable');
  return {images:[],tracks:arrayOf(tracks.value?.tracks).map(x=>normalizeSong(x)).filter(Boolean),releases:unique(arrayOf(discs.value?.items).map(x=>card(x,'album')))}
 }
}
// The artist overview sometimes omits the title of a track's particular release.
async function missingRelease(t,cell){
 try{
  if(!t.albumUri){
   const info=await musicQuery('getTrack',{uri:t.uri,trackUri:t.uri,locale:navigator.language});
   const album=info?.trackUnion?.albumOfTrack;
   t.albumUri=album?.uri;t.album=album?.name
  }
  if(!t.album&&t.albumUri){
   const info=await musicQuery('getAlbum',{uri:t.albumUri,locale:navigator.language,limit:1,offset:0});
   t.album=info?.albumUnion?.name
  }
  if(cell.isConnected&&t.album)cell.textContent=t.album
 }catch{}
}
async function personalTracks(t,panel){
 const counts=new Map(),slot=el('div','personalStats');
 panel.append(slot);
 let shown='';
 function show(){
  if(!panel.isConnected)return;
  const lifetime=trackedTop(t);
  const entries=lifetime.length?lifetime:[...counts.values()].sort((a,b)=>b.count-a.count).slice(0,3);
  const stamp=JSON.stringify([!!lifetime.length,entries.map(s=>[s.uri,s.count])]);
  if(shown===stamp)return;
  shown=stamp;
  if(slot.contains(selectedTrack))selectTrack(null);
  slot.replaceChildren();
  if(!entries.length)return;
  slot.append(heading('Your most played'));
  const list=el('div');list.id='personal';slot.append(list);
  entries.forEach((s,i)=>list.append(musicLine(s,i,'mine')));
  slot.append(el('small','historyNote',lifetime.length?'Tracked plays · This PC':'Plays in recent history'));
  if(mode==='Artist')markDiscovery(true)
 }
 artistStats={panel,show};show();
 if(slot.childElementCount)return;
 const r=await platform.PlayHistoryAPI?.getContents?.();
 for(const entry of arrayOf(r)){
  const s=normalizeSong(entry);
  if(!s||!s.artists.some(a=>a.uri?a.uri===t.uri:a.name===t.name))continue;
  const old=counts.get(s.uri);
  if(old)old.count++;else counts.set(s.uri,{...s,count:1})
 }
 show()
}
function openArtist(t){
 artistPage={source:mode,query:$('filter').value,scroll:$('list').scrollTop};
 switchTo('Artist');
 const profile=$('profile'),side=el('section','portrait'),main=el('section','bioMusic'),title=el('div','profileTitle');
 const back=btn('←',leaveArtist);back.title='Back · Escape';
 title.append(back,el('b','ellipsis',t.name));
 side.append(artBox(artOf(t),t.name),el('b','ellipsis',t.name));
 const list=el('div');list.id='profileTracks';
 main.append(title,list);profile.replaceChildren(side,main);
 personalTracks(t,side).catch(()=>{});
 async function load(){
  list.textContent='Loading…';
  try{
   const r=await artistData(t);if(!list.isConnected)return;
   if(r.images.length)setArt(side.firstChild,r.images,t.name);
   list.replaceChildren();
   if(r.tracks.length){
    const h=heading('Popular songs'),songs=el('div','popularSongs');list.append(h,songs);
    const more=btn('Show all',()=>{expanded=!expanded;show()});
    let expanded=false;
    function show(){
     if(songs.contains(selectedTrack))selectTrack(null);
     more.textContent=expanded?'Show less':'Show all';
     songs.replaceChildren(...r.tracks.slice(0,expanded?undefined:5).map((s,i)=>musicLine(s,i,'popular')))
    }
    if(r.tracks.length>5)h.append(more);
    show()
   }
   if(r.releases.length){
    const grid=el('div','musicGrid');
    grid.append(...r.releases.slice(0,18).map(musicCard));
    list.append(heading('Popular albums & singles'),grid)
   }
   if(!list.childElementCount)list.textContent='No available releases.';
   if(mode==='Artist')markDiscovery(true)
  }catch{
   list.replaceChildren(btn('Retry',load),btn('Open in Spotify',()=>openURI(t.uri)))
  }
 }
 load()
}
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function groupResults(data){
 const groups={Artists:[],Playlists:[],Albums:[],Songs:[]};
 const top=arrayOf(data.topResultsV2?.itemsV2||data.topResults).map(x=>x.item||x);
 for(const name of groupNames){
  const source=name==='Songs'?data.tracksV2||data.tracks:data[catalogs[name].field]||data[name.toLowerCase()];
  groups[name]=unique([...arrayOf(source),...top].map(x=>name==='Songs'?normalizeSong(x):card(x,catalogs[name].type)))
 }
 return groups
}
async function fetchMusic(q,full){
 const vars={query:q,searchTerm:q,offset:0,limit:full?30:10,numberOfTopResults:10,includeArtistHasConcertsField:false,includeLocalConcertsField:false,
  includeAudiobooks:false,includeAuthors:false,includePreReleases:false,includeAlbumPreReleases:false,includeEpisodeContentRatingsV2:false,isPrefix:!full};
 let best,total=-1;
 for(const op of full?['searchDesktop','searchSuggestions']:['searchSuggestions','searchDesktop']){
  const data=(await musicQuery(op,vars).catch(()=>null))?.searchV2;
  if(!data)continue;
  const groups=groupResults(data);
  const count=groupNames.reduce((n,k)=>n+groups[k].length,0);
  if(count>total){best=groups;total=count}
  if(count)return best
 }
 if(best)return best;
 const r=await S.CosmosAsync.get('https://api.spotify.com/v1/search?type=artist,playlist,album,track&limit=10&q='+encodeURIComponent(q));
 if(!r||r.error)throw Error('Search unavailable');
 return groupResults(r)
}
let searchTimer,musicSeq=0;
const query=$('query'),results=$('results');
function presentSearch(q,groups,full,only=''){
 if(results.contains(selectedTrack))selectTrack(null);
 const words=fold(q);
 const exactArtist=groups.Artists.find(t=>fold(t.name)===words);
 function score(t){
  const name=fold(t.title||t.name);
  return name===words?4:name&&words===name+' '+fold(t.artist||t.artists?.[0]?.name)?3:name.startsWith(words)?2:name.includes(words)?1:0
 }
 let order=groupNames.filter(k=>groups[k].length);
 for(const k of order)groups[k].sort((a,b)=>score(b)-score(a));
 const explicit=order.find(k=>new RegExp('^'+k.slice(0,-1)+'s?[: ]','i').test(q));
 const lead=explicit||(exactArtist?'Artists':order.find(k=>score(groups[k][0])>=3));
 if(lead==='Artists'&&exactArtist){
  const credit=t=>Number(t.artists?.some(a=>fold(a.name)===words)||false);
  for(const k of ['Songs','Albums'])groups[k].sort((a,b)=>credit(b)-credit(a))
 }
 if(lead)order=[lead,...order.filter(k=>k!==lead)];
 results.replaceChildren();results.scrollTop=0;
 if(!order.length){results.textContent='No matches.';return}
 if(!full){
  const list=el('div','liveResults');
  const first=order.map(k=>groups[k][0]),other=order.flatMap(k=>groups[k].slice(1));
  list.append(...first.concat(other).sort((a,b)=>score(b)-score(a)).slice(0,10).map(musicCard));
  results.append(list);return
 }
 const body=el('div','resultGroups');
 if(only)order=[only];
 else if(lead&&order.length>1){
  const left=el('section','feature');
  left.append(heading(lead),musicCard(groups[lead][0]));
  if(groups[lead].length>1)left.append(btn('All '+lead.toLowerCase()+' ›',()=>presentSearch(q,groups,true,lead),'allMatches'));
  results.append(left);order.shift()
 }
 results.append(body);
 for(const k of order){
  const arr=groups[k],limit=only?arr.length:k==='Songs'?5:3;
  const label=heading(only?'':k);
  if(only)label.append(btn('← '+k,()=>presentSearch(q,groups,true)));
  else if(arr.length>limit)label.append(btn('Show all',()=>presentSearch(q,groups,true,k)));
  const list=el('div',k==='Songs'?'musicSongs':'musicGrid');
  for(const [i,t] of arr.slice(0,limit).entries())list.append(k==='Songs'?musicLine(t,i):musicCard(t));
  body.append(label,list)
 }
 if(mode==='Search')markDiscovery(true)
}
function searchMusic(full){
 clearTimeout(searchTimer);const seq=++musicSeq,q=query.value.trim();
 if(results.contains(selectedTrack))selectTrack(null);
 results.replaceChildren();
 if(!q)return;
 searchTimer=setTimeout(async()=>{
  if(seq!==musicSeq)return;
  results.textContent='Searching…';
  try{
   const groups=await fetchMusic(q,full);
   if(seq===musicSeq)presentSearch(q,groups,full)
  }catch{
   if(seq===musicSeq)results.replaceChildren(btn('Search failed · Retry',()=>searchMusic(full)),btn('Open in Spotify',()=>route('/search/'+encodeURIComponent(q))))
  }
 },full?0:240)
}
query.oninput=e=>{if(!e.isComposing)searchMusic(false)};
$('submitQuery').onclick=()=>searchMusic(true);
$('clearQuery').onclick=()=>{query.value='';searchMusic(false);query.focus()};

// Per-account aggregates. No audio, playlist membership or event log is stored.
const statsView=$('listening');
const totals=new Map(),dirtyStats=new Set();
let ledger=null,statsSince=0,statsLoading=false,statsAccount='',statsIssue='',nextAttempt=0;
let resumePoint=null,playSession=null,previousPoint=null,statsKind='Songs',statsOrder='count',statsLimit=60;
let lastStatsWrite=0,lastStatsPaint=0,artistStats=null;
function loadLedger(user){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('rmpc.listening.v1.'+user,1);
  request.onupgradeneeded=()=>{
   request.result.createObjectStore('tracks',{keyPath:'uri'});
   request.result.createObjectStore('settings')
  };
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
   const db=request.result;
   const tx=db.transaction(['tracks','settings'],'readwrite');
   const rows=tx.objectStore('tracks').getAll(),settings=tx.objectStore('settings');
   const resume=settings.get('resume'),start=settings.get('since'),now=Date.now();
   start.onsuccess=()=>{if(!start.result)settings.put(now,'since')};
   tx.oncomplete=()=>resolve({db,rows:rows.result,resume:resume.result,since:start.result||now});
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function startLedger(){
 if(demo||statsLoading||ledger||Date.now()<nextAttempt)return;
 statsLoading=true;
 try{
  const users=platform.UserAPI;
  const user=users?._user?.username||(await users?.getUser?.())?.username;
  if(!user)throw Error('Account unavailable');
  const data=await loadLedger(user);
  statsAccount=user;statsSince=data.since;resumePoint=data.resume;ledger=data.db;
  for(const record of data.rows)totals.set(record.uri,record);
  statsIssue='';sampleStats()
 }catch{
  nextAttempt=Date.now()+15000;
  statsIssue='Waiting for your Spotify account and local storage.'
 }finally{statsLoading=false;updateStats()}
}
function flushStats(){
 if(!ledger||!dirtyStats.size)return;
 const changed=[...dirtyStats];dirtyStats.clear();
 const failed=()=>{
  for(const id of changed)dirtyStats.add(id);
  statsIssue='Could not save listening stats on this PC.';updateStats()
 };
 try{
  const tx=ledger.transaction(['tracks','settings'],'readwrite'),store=tx.objectStore('tracks');
  // One checkpoint keeps a continued play from counting again after restarting the client.
  const session=playSession,point=previousPoint;
  if(session&&point?.uri===session.record.uri){
   tx.objectStore('settings').put({uri:point.uri,pos:point.pos,heard:session.heard,counted:session.counted},'resume')
  }
  tx.onabort=failed;
  tx.oncomplete=()=>{if(statsIssue){statsIssue='';updateStats()}};
  for(const id of changed)store.put(totals.get(id));
  lastStatsWrite=Date.now()
 }catch{failed()}
}
function statSong(item){
 const t=raw(item),m=t.m,artists=[];
 for(const key of Object.keys(m)){
  if(!/^artist_name(?::\d+)?$/.test(key)||!m[key])continue;
  const id=m[key.replace('name','uri')];
  artists.push({name:m[key],uri:id?.startsWith('spotify:artist:')?id:''})
 }
 for(const a of arrayOf(item.artists)){
  const name=a.profile?.name||a.name;
  if(!name)continue;
  const found=artists.find(x=>x.uri&&x.uri===a.uri||x.name===name);
  if(found)found.uri ||= a.uri;
  else artists.push({name,uri:a.uri})
 }
 if(!artists.length&&t.artist)artists.push({name:t.artist,uri:''});
 return {uri:t.uri,title:t.title,artist:artists.map(a=>a.name).join(', '),artists,album:t.album,albumUri:t.albumUri,
  cover:t.cover.filter(v=>imageUrl(v)).slice(0,2),ms:0,count:0}
}
function refreshSong(record,item){
 const updated=statSong(item);
 if(!updated.title)return;
 record.title=updated.title;
 if(updated.artists.length>=record.artists.length&&updated.artists.length){
  for(const a of updated.artists)if(!a.uri)a.uri=record.artists.find(b=>b.name===a.name)?.uri||'';
  record.artists=updated.artists;record.artist=updated.artist
 }
 if(updated.album)record.album=updated.album;
 if(updated.albumUri)record.albumUri=updated.albumUri
}
function statPoint(){
 const snapshot=state(),item=snapshot?.item||P.data?.item;
 if(!item?.uri?.startsWith('spotify:track:'))return null;
 const duration=Number(safe(()=>P.getDuration(),0)||snapshot?.duration||item.metadata?.duration?.milliseconds||item.metadata?.duration);
 const pos=Number(position());
 if(!(duration>0)||!Number.isFinite(pos))return null;
 return {uri:item.uri,uid:item.uid,item,pos:clamp(pos,0,duration),duration,stamp:performance.now(),
  active:readControl('play')&&!snapshot?.isBuffering}
}
function creditTime(session,ms){
 if(!(ms>0))return;
 const song=session.record;
 if(!song.title){session.pending=(session.pending||0)+ms;return}
 ms+=session.pending||0;session.pending=0;
 session.heard+=ms;song.ms+=ms;
 const play=!session.counted&&session.heard>=Math.min(30000,session.duration*.9);
 if(play){song.count++;session.counted=true}
 totals.set(song.uri,song);dirtyStats.add(song.uri);
 if(play||Date.now()-lastStatsWrite>=10000)flushStats();
 if(play)updateStats();
 else if(mode==='Listening stats'&&Date.now()-lastStatsPaint>=4000&&
         !statsView.contains(selectedTrack)&&!statsView.contains(root.activeElement))renderStats()
}
function sampleStats(){
 if(!ledger){startLedger();return}
 if(platform.UserAPI?._user?.username&&platform.UserAPI._user.username!==statsAccount){
  flushStats();ledger.close();ledger=null;totals.clear();playSession=previousPoint=null;statsSince=0;
  statsView.replaceChildren();artistStats=null;$('personal')?.parentElement.replaceChildren();updateStats();startLedger();return
 }
 const p=statPoint(),old=previousPoint;
 if(!p){
  flushStats();
  const missing=(state()?.item||P.data?.item)?.uri;
  if(missing&&missing!==playSession?.record.uri)playSession=null;
  previousPoint=null;return
 }
 previousPoint=p;
 const dt=old?p.stamp-old.stamp:0;
 const same=old&&p.uri===old.uri;
 // A queue refresh may replace a UID without starting a new play.
 const restart=same&&old.uid&&p.uid&&old.uid!==p.uid&&p.pos<2000&&old.pos>p.pos;
 const wrap=same&&old.active&&p.pos<old.pos&&dt>0&&dt<90000&&Math.abs(old.duration-old.pos+p.pos-dt)<600;
 const fresh=!playSession||p.uri!==playSession.record.uri||wrap||restart;
 if(!fresh&&(!playSession.record.title||!playSession.record.artists.length||old?.item!==p.item)){
  refreshSong(playSession.record,p.item)
 }
 // When background timers are throttled, require matching media and wall clocks.
 if(old&&old.active&&dt>0&&(dt<90000||Math.abs((fresh?old.duration+p.pos:p.pos)-old.pos-dt)<1500)){
  const advance=fresh?old.duration-old.pos:p.pos-old.pos;
  // A position jump is a seek. Credit only progress consistent with elapsed playback.
  if(advance>0&&advance<=dt+850&&(!fresh||Math.abs(advance+p.pos-dt)<1500))creditTime(playSession,Math.min(advance,dt+100))
 }
 if(fresh){
  const resume=resumePoint?.uri===p.uri&&p.pos>0&&Math.abs(resumePoint.pos-p.pos)<2500?resumePoint:null;
  resumePoint=null;
  const record=totals.get(p.uri)||statSong(p.item);
  if(totals.has(p.uri))refreshSong(record,p.item);
  playSession={record,duration:p.duration,heard:resume?.heard||0,counted:!!resume?.counted};
  if(old){
   const remaining=old.duration-old.pos;
   if(old.active&&dt>0&&p.pos>0&&remaining<=dt+100&&Math.abs(remaining+p.pos-dt)<850)
    creditTime(playSession,Math.min(p.pos,Math.max(0,dt-remaining)));
   flushStats()
  }
 }
 if(!p.active&&old?.active){
  flushStats();
  if(mode==='Listening stats'&&!statsView.contains(selectedTrack))renderStats()
 }
}
function pollStats(){safe(sampleStats)}
function formatHours(ms){
 const seconds=Math.floor(ms/1000),minutes=Math.floor(seconds/60);
 return minutes>=60?Math.floor(minutes/60)+'h '+minutes%60+'m':minutes?minutes+'m '+seconds%60+'s':seconds+'s'
}
function rankByPlays(a,b){return b.count-a.count||b.ms-a.ms}
function listeningRows(kind){
 if(kind==='Songs')return [...totals.values()];
 const seen=new Map();
 for(const t of totals.values()){
  const entities=kind==='Artists'?t.artists:[{name:t.album,uri:t.albumUri}];
  const used=new Set();
  for(const a of entities){
   if(!a.name)continue;
   const id=a.uri||a.name;
   if(used.has(id))continue;
   used.add(id);
   if(!seen.has(id))seen.set(id,{name:a.name,uri:a.uri,ms:0,count:0,artist:kind==='Albums'?t.artist:''});
   const r=seen.get(id);r.ms+=t.ms;r.count+=t.count
  }
 }
 return [...seen.values()]
}
function renderStats(){
 if(mode!=='Listening stats')return;
 lastStatsPaint=Date.now();
 const scroll=$('statsRows')?.scrollTop||0;
 const summary=el('section','statsSummary'),panel=el('section','statsTable');
 const {plays,ms}=Array.from(totals.values()).reduce((v,t)=>({plays:v.plays+t.count,ms:v.ms+t.ms}),{plays:0,ms:0});
 const since=statsSince?new Date(statsSince).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'';
 summary.append(heading('Listening stats'),el('small','',since?'Since '+since+' · This PC':'This PC'));
 for(const [label,val] of [['Time listened',formatHours(ms)],['Plays',plays.toLocaleString()],['Unique songs',[...totals.values()].filter(t=>t.count).length.toLocaleString()]]){
  const box=el('div','statValue');box.append(el('b','',val),el('div','',label));summary.append(box)
 }
 const tabs=el('div','statsTabs');
 for(const name of ['Songs','Artists','Albums']){
  const tab=btn(name,()=>{statsKind=name;statsLimit=60;$('statsRows').scrollTop=0;renderStats()},statsKind===name?'on':'');
  tab.setAttribute('aria-pressed',String(name===statsKind));tabs.append(tab)
 }
 const header=el('div','statLine statHeader');
 header.append(el('span','','#'),el('span','',statsKind.slice(0,-1)),el('span','statBy',statsKind==='Artists'?'':'Artist'));
 for(const [field,label] of [['count','Plays'],['ms','Time']]){
  const b=btn(label+(statsOrder===field?' ↓':''),()=>{statsOrder=field;$('statsRows').scrollTop=0;renderStats()});
  b.classList.toggle('ordered',statsOrder===field);
  b.title='Rank by '+label.toLowerCase();header.append(b)
 }
 const list=el('div');list.id='statsRows';
 const rows=listeningRows(statsKind).filter(t=>t.count||statsOrder==='ms').sort((a,b)=>b[statsOrder]-a[statsOrder]||rankByPlays(a,b));
 function append(){
  list.querySelector('.load')?.remove();
  const start=list.childElementCount;
  for(let i=start;i<Math.min(rows.length,statsLimit);i++){
   const t=rows[i],song=statsKind==='Songs';
   const b=el('button','statLine'+(song?' statSong':''));
   b.append(el('span','rank',i+1),el('span','ellipsis',t.title||t.name),el('span','ellipsis statBy',t.artist),el('span','statCount',t.count.toLocaleString()),el('span','statTime',formatHours(t.ms)));
   b.title=[t.title||t.name,t.artist].filter(Boolean).join(' · ');
   if(song)bindTrack(b,t,()=>playItem(t));
   else if(t.uri)b.onclick=()=>execute(()=>statsKind==='Artists'?openArtist(t):openPlaylist(t));
   else b.disabled=true;
   list.append(b)
  }
  if(rows.length>statsLimit)list.append(btn('Load more ↓',()=>{statsLimit+=60;append()},'load'))
 }
 append();
 if(!rows.length)list.append(el('div','statsEmpty',!ledger?'Opening local stats…':'Play a song to start your rankings.'));
 panel.append(tabs,header,list);
 if(statsView.contains(selectedTrack))selectTrack(null);
 statsView.replaceChildren(summary,panel);
 if(statsIssue)summary.append(el('div','statsWarning',statsIssue));
 summary.append(el('small','statsHint','A play counts after 30 seconds or 90% of the song, whichever comes first.'));
 list.scrollTop=scroll
}
function updateStats(){
 if(mode==='Listening stats')renderStats();
 if(mode==='Artist'&&artistStats?.panel.isConnected)artistStats.show()
}
function trackedTop(t){
 return [...totals.values()].filter(s=>s.count&&s.artists.some(a=>a.uri?a.uri===t.uri:a.name===t.name)).sort(rankByPlays).slice(0,3)
}
if(!demo){
 setInterval(pollStats,1000);
 for(const type of ['songchange','onplaypause','onseek'])safe(()=>P.addEventListener(type,pollStats));
 document.addEventListener('visibilitychange',()=>{pollStats();flushStats()});
 window.addEventListener('pagehide',()=>{pollStats();flushStats()});
 startLedger()
}

// A request opens only while Audio is visible. The helper authenticates the
// Spotify process before accepting a single command, then closes the socket.
const audioPage=$('audioPage');
audioPage.innerHTML=`
 <section class="outputs">
  <div class="musicHeading">Playback outputs<button id="audioRefresh">Refresh</button></div>
  <div id="devices"></div>
  <small>Set default changes Windows playback for all apps. Call settings stay the same.</small>
 </section>
 <section class="routing">
  <div class="musicHeading">Signal check</div>
  <div id="signalTitle" role="status"></div>
  <div id="signalTrack"><i></i></div>
  <dl id="signalDetails"></dl>
  <div id="audioAdvice"></div>
  <div class="musicHeading">Connections</div>
  <div id="audioActions"></div>
 </section>`;
let audioSocket=null,audioTimer=0,lastSignal='',lastSound=0;
function stopAudioCheck(){
 clearTimeout(audioTimer);
 const old=audioSocket;audioSocket=null;
 if(old)old.close()
}
function requestAudio(command='status'){
 if(mode!=='Audio'||document.hidden)return;
 if(audioSocket?._acting)return;
 stopAudioCheck();
 if(demo){showOutputs(null);return}
 let ws;
 function finish(data){
  if(audioSocket!==ws)return;
  stopAudioCheck();
  showOutputs(data);
  audioTimer=setTimeout(()=>requestAudio(),data?950:3400)
 }
 try{
  ws=audioSocket=new WebSocket('ws://127.0.0.1:17643/rmpc-audio-v1');
  ws._acting=command!=='status';
  ws.onopen=()=>{if(ws===audioSocket)ws.send(command)};
  ws.onmessage=e=>{
   const data=safe(()=>JSON.parse(e.data),null);
   finish(Array.isArray(data?.rows)?data:null)
  };
  ws.onclose=()=>finish(null);
  audioTimer=setTimeout(()=>finish(null),3500)
 }catch{audioSocket=null;showOutputs(null)}
}
function startAudioCheck(){
 lastSound=0;lastSignal='';
 $('devices').replaceChildren();$('signalTitle').textContent='Checking outputs…';
 $('signalDetails').replaceChildren();$('audioAdvice').textContent='';
 $('signalTrack').firstChild.style.width='0%';
 requestAudio()
}
const podsName=r=>/airpods/i.test(r.name)&&!/hands.free|headset/i.test(r.name);
function showOutputs(data){
 const rows=data?.rows||[],pods=rows.find(podsName);
 const current=rows.find(r=>r.selected);
 const active=rows.filter(r=>r.active).sort((a,b)=>b.peak-a.peak)[0];
 const playing=readControl('play'),appLevel=safe(()=>P.getVolume(),null);
 const target=active||current,peak=active?.peak||0;
 if(peak>0){lastSignal=active.id;lastSound=Date.now()}
 const signal=active&&lastSignal===active.id&&Date.now()-lastSound<4500;
 const list=$('devices');
 const sorted=[...rows].sort((a,b)=>Number(podsName(b))-Number(podsName(a))||Number(b.selected)-Number(a.selected));
 const stamp=JSON.stringify([!!data,sorted.map(r=>[r.id,r.name,r.selected])]);
 if(list._stamp!==stamp||!list.children.length){
  list._stamp=stamp;list.replaceChildren();
  if(!data)list.append(el('div','audioEmpty',demo?'Audio controls are available in the desktop client.':'Windows helper unavailable. Check that rmpc Spectrum is running, then refresh.'));
  else if(!pods){
   const pair=btn('Bluetooth ↗',()=>requestAudio('bluetooth'),'audioButton');
   const row=el('div','device');
   const desc=el('div');desc.append(el('b','','AirPods'),el('small','','No stereo output available'));
   row.append(desc,pair);list.append(row)
  }
  for(const r of sorted){
   const row=el('div','device'),desc=el('div');
   row.classList.toggle('defaultOutput',r.selected);
   desc.append(el('div','deviceName',r.name),el('small','deviceInfo'));
   const action=r.selected?el('b','defaultLabel','✓ Default'):btn('Set default',()=>requestAudio('use:'+r.id),'audioButton');
   action.title=r.selected?'Windows playback default':'Use '+r.name+' for Windows playback';
   row.append(desc,action);list.append(row)
  }
 }
 list.querySelectorAll('.deviceInfo').forEach((node,i)=>{
  const r=sorted[i];
  node.textContent=[r.active?'Spotify active':'Connected',r.muted?'Muted':r.level>=0?r.level+'%':''].filter(Boolean).join(' · ')
 });
 $('signalTrack').firstChild.style.width=playing&&peak>0?Math.min(100,peak)+'%':'0%';
 const details=$('signalDetails');
 const lines=[['Windows',current?.name||(data?'No default':'Unavailable')],['Spotify',active?.name||(playing?'No local session':'Paused')],['App volume',Number.isFinite(appLevel)?Math.round(appLevel*100)+'%':'Unknown']];
 const key=JSON.stringify(lines);
 if(details._key!==key||!details.children.length){
  details._key=key;details.replaceChildren();
  for(const [k,v] of lines)details.append(el('dt','',k),el('dd','',v))
 }
 let title,advice;
 if(!data){title='No live readings';advice='Spotify Connect can still show where your music is playing.'}
 else if(!rows.length){title='No outputs found';advice='Connect headphones or speakers in Windows.'}
 else if(active&&current&&active!==current){title='Spotify is using another output';advice='Open Volume mixer and set Spotify’s output to Default. Pause and resume if needed.'}
 else if(target?.muted||target?.level===0){title='Windows output is muted';advice='Open Sound to check the output volume.'}
 else if(active?.blocked||appLevel===0){title='Spotify is muted';advice='Check the volume at the top of this window and Spotify’s slider in Volume mixer.'}
 else if(pods&&current&&!pods.selected&&(!active||active!==pods)){title='AirPods available';advice='Choose Set default next to your AirPods to switch Windows playback.'}
 else if(!playing){title='Ready to check';advice='Press play below to check the Spotify signal.'}
 else if(!active){title='No local Spotify session';advice='Open Spotify Connect and choose this PC. Then check Spotify’s output in Volume mixer.'}
 else if(signal){title=podsName(active)?'Signal reaching AirPods':'Spotify signal detected';advice=podsName(active)?'Still silent? Reconnect the AirPods in Bluetooth.':'The active Spotify output matches Windows.'}
 else {title=active.peak<0?'Session active · level unavailable':'Waiting for signal';advice='Try a louder passage, then check Spotify in Volume mixer.'}
 writeText('signalTitle',title);writeText('audioAdvice',advice);
 if(data?.error){writeText('audioAdvice',data.error);notice(data.error)}
 for(const b of $('audioActions').querySelectorAll('[data-windows]'))b.disabled=!data
}
$('audioRefresh').onclick=()=>requestAudio();
for(const [label,command] of [['Bluetooth','bluetooth'],['Volume mixer','apps-volume'],['Sound','sound']]){
 const b=btn(label+' ↗',()=>requestAudio(command),'audioButton');
 b.dataset.windows='';b.disabled=true;$('audioActions').append(b)
}
$('audioActions').append(btn('Spotify Connect ↗',()=>route('/connect-device-picker'),'audioButton'));
document.addEventListener('visibilitychange',()=>{
 if(mode==='Audio'){if(document.hidden)stopAudioCheck();else startAudioCheck()}
});
window.addEventListener('pagehide',stopAudioCheck);

// One data-only peer. Exchange complete descriptions so no signaling service is needed.
function jamLink({opened,received,ended},servers){
 const pc=new RTCPeerConnection({iceServers:servers});
 let channel,closed=false,timeout,grace;
 function close(reason){
  if(closed)return;
  closed=true;
  clearTimeout(timeout);clearTimeout(grace);
  channel?.close();pc.close();
  if(reason)ended(reason)
 }
 function arm(ms,message){
  clearTimeout(timeout);
  timeout=setTimeout(()=>close(message),ms)
 }
 arm(300000,'Invite expired. Start again.');
 pc.onconnectionstatechange=()=>{
  if(pc.connectionState==='failed')close('No direct path. Try a TURN relay or a different network.');
  clearTimeout(grace);
  if(pc.connectionState==='disconnected')grace=setTimeout(()=>close('Connection lost. Pair again.'),12000)
 };
 function bind(c){
  if(channel||c.label!=='rmpc-jam-2'){c.close();return}
  channel=c;
  c.onopen=()=>{
   if(closed)return;
   clearTimeout(timeout);opened()
  };
  c.onclose=()=>close('Room closed. Pair again to start fresh.');
  c.onmessage=e=>{
   if(typeof e.data!=='string'||e.data.length>4096)return;
   const msg=safe(()=>JSON.parse(e.data),null);
   if(msg&&typeof msg==='object')received(msg)
  }
 }
 pc.ondatachannel=e=>bind(e.channel);
 async function description(){
  // Gather host and server-reflexive candidates before copying the code.
  await pc.setLocalDescription();
  if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
   const done=()=>{clearTimeout(limit);pc.onicegatheringstatechange=null;resolve()};
   const limit=setTimeout(done,8000);
   pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')done()}
  });
  if(closed)return;
  const {type,sdp}=pc.localDescription;
  if(!sdp.includes('a=candidate:'))throw Error('No network candidates. Try other network settings.');
  return 'jam2-'+type+'-'+btoa(sdp)
 }
 async function accept(code,type){
  const prefix='jam2-'+type+'-';
  const sdp=code.startsWith(prefix)&&code.length<24000?safe(()=>atob(code.slice(prefix.length)),''):'';
  const media=sdp.match(/^m=.*/gm)||[];
  if(media.length!==1||!/^m=application \d+ UDP\/DTLS\/SCTP webrtc-datachannel$/.test(media[0])||!sdp.includes('a=candidate:'))
   throw Error('Paste the full '+type+' code from your friend.');
  try{await pc.setRemoteDescription({type,sdp})}
  catch{throw Error('Invalid '+type+'. Check the code and try again.')}
  if(channel?.readyState!=='open')arm(type==='offer'?120000:45000,'Pairing timed out. Try again or configure TURN.')
 }
 return {
  close,
  invite(){bind(pc.createDataChannel('rmpc-jam-2'));return description()},
  async join(code){await accept(code,'offer');return description()},
  finish(code){return accept(code,'answer')},
  send(msg){
   if(closed||channel?.readyState!=='open')return;
   if(channel.bufferedAmount>524288)return close('Network too slow. Pair again.');
   try{channel.send(JSON.stringify(msg))}catch{close('Connection lost. Pair again.')}
  }
 }
}

function jamBoard(area,send){
 const view=$('jPaper'),rail=$('jRail');
 const overlay=makeLyricsOverlay(view,rail,seek,noMotion);
 const svg=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
 const ink=svg('svg');
 ink.setAttribute('viewBox','0 0 1200 1200');
 ink.setAttribute('fill','none');
 ink.setAttribute('stroke-linecap','round');
 ink.setAttribute('stroke-linejoin','round');
 let rendered,trackId='',animation=0,start=null,drawing=false;
 function tick(){
  if(uri&&!lyricState)loadLyrics();
  const key=/^spotify:track:[a-zA-Z0-9]+$/.test(uri)?uri:"";
  if(rendered===lyrics&&trackId===key)return;
  stop();rendered=lyrics;trackId=key;
  overlay.setLines(lyrics);rail.append(ink);redraw()
 }
 function follow(now){
  if(mode!=='Jam'){animation=0;return}
  if(pointer===null&&!document.hidden&&rendered===lyrics)
   overlay.frame(now,seeking?+$('seek').value:now<seekGuard?time:position());
  animation=requestAnimationFrame(follow)
 }
 function show(){
  overlay.reflow();
  if(!animation)animation=requestAnimationFrame(follow)
 }
 const colors=['#7dcfff','#ff9eaa','#e0af68','#9ece6a','#bb9af7','#e1e6ff'];
 const names=['Sky','Rose','Amber','Leaf','Lilac','Chalk'];
 const sizes=[3,7,14];
 const mine=[],theirs=[];
 let color=0,width=0,clock=0,guest=false,pointer=null,frame=0;
 // The SVG moves with Vinyl's lyric rail. Both axes use the same width-based scale.
 function paint(){
  frame=0;
  $('jUndo').disabled=$('jClear').disabled=!mine.some(s=>s.id===trackId);
  const strokes=guest?[...theirs,...mine]:[...mine,...theirs];
  const visible=strokes.filter(s=>s.id===trackId).sort((a,b)=>a.t-b.t);
  ink.replaceChildren(...visible.map(s=>{
   if(!s.path){
    s.path=svg('polyline');s.path.setAttribute('stroke',colors[s.c]);
    s.path.setAttribute('stroke-width',sizes[s.w])
   }
   if(s.count!==s.points.length){
    const p=s.points;
    s.path.setAttribute('points',p.length===2?[...p,p[0]+.01,p[1]].join(' '):p.join(' '));
    s.count=p.length
   }
   return s.path
  }))
 }
 function redraw(){if(!frame)frame=requestAnimationFrame(paint)}
 function select(i){
  color=i;
  Array.from($('jColors').children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
 }
 colors.forEach((value,i)=>{
  const b=btn('',()=>select(i));b.style.backgroundColor=value;b.title=names[i];
  b.setAttribute('aria-label',names[i]);$('jColors').append(b)
 });
 $('jSize').onclick=()=>{
  width=(width+1)%sizes.length;
  $('jSize').textContent='Pen · '+sizes[width]
 };
 function point(e){
  const r=rail.getBoundingClientRect(),scale=1200/r.width;
  return [Math.round(clamp((e.clientX-r.left)*scale,0,1200)),Math.round(clamp((e.clientY-r.top)*scale,-10000,1000000))]
 }
 function add(list,s){
  if(list.length===200)list.shift();
  list.push(s);redraw()
 }
 function stop(){
  if(pointer!==null&&view.hasPointerCapture(pointer))view.releasePointerCapture(pointer);
  pointer=null
 }
 view.onpointerdown=e=>{
  if(e.button!==0||pointer!==null)return;
  e.preventDefault();view.setPointerCapture(e.pointerId);pointer=e.pointerId;
  let line=e.target.closest('button');
  if(line){
   const range=document.createRange();range.selectNodeContents(line);
   if(!Array.from(range.getClientRects()).some(r=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom))line=null
  }
  start={x:e.clientX,y:e.clientY,line,p:point(e)};
  drawing=false
 };
 function begin(){
  drawing=true;
  const s={id:trackId,t:++clock,c:color,w:width,points:start.p};
  add(mine,s);send({k:'ink',...s})
 }
 view.onpointermove=e=>{
  if(e.pointerId!==pointer)return;
  if(!drawing){
   if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<3)return;
   begin()
  }
  const s=mine.at(-1),p=point(e);
  if(s.points.length>=8192)return stop();
  if(p[0]===s.points.at(-2)&&p[1]===s.points.at(-1))return;
  s.points.push(...p);send({k:'move',t:s.t,points:p});redraw()
 };
 view.onpointerup=e=>{
  if(e.pointerId!==pointer)return;
  if(!drawing){
   if(start.line)start.line.click();
   else if(!view.classList.contains('reading'))begin();
   else overlay.resync(position())
  }
  stop()
 };
 view.onpointercancel=view.onlostpointercapture=e=>{if(e.pointerId===pointer)stop()};
 view.addEventListener('wheel',e=>{if(pointer!==null){e.preventDefault();e.stopImmediatePropagation()}},{capture:true,passive:false});
 function remove(list,id,all){
  for(let i=list.length-1;i>=0;i--)if(list[i].id===id){
   list.splice(i,1);if(!all)break
  }
  redraw()
 }
 for(const k of ['undo','clear'])$(k==='undo'?'jUndo':'jClear').onclick=()=>{
  stop();remove(mine,trackId,k==='clear');send({k,id:trackId})
 };
 function receive({k,t,c,w,points,id}){
  if(k!=='move'&&(typeof id!=='string'||(id&&!/^spotify:track:[a-zA-Z0-9]{1,32}$/.test(id))))return;
  if(k==='undo'||k==='clear')return remove(theirs,id,k==='clear');
  if(!Array.isArray(points)||points.length!==2||!points.every(Number.isInteger)||points[0]<0||points[0]>1200||points[1]<-10000||points[1]>1000000)return;
  if(k==='ink'&&Number.isSafeInteger(t)&&t>0&&t<1e12&&Number.isInteger(c)&&colors[c]&&Number.isInteger(w)&&sizes[w]){
   clock=Math.max(clock,t);add(theirs,{id,t,c,w,points})
  }else if(k==='move'){
   const s=theirs.at(-1);
   if(s&&s.t===t&&s.points.length<8192){s.points.push(...points);redraw()}
  }
 }
 function reset(second){
  stop();guest=second;mine.length=theirs.length=clock=0;select(guest?1:0);redraw()
 }
 reset(false);
 return {reset,receive,stop,tick,show}
}

// Jam is independent of Spotify's native session. A connected peer is not proof of membership.
const jam=(()=>{
 const page=$('jam');
 page.innerHTML=`
 <aside>
  <div class="jHeading">Listening together<button id="jNative">Spotify ↗</button></div>
  <div id="jNow"><div class="art" id="jCover"></div>
   <div><strong id="jStatus" role="status"></strong><small id="jDetail"></small></div>
  </div>
  <div class="jListener"><span>You</span><progress id="jLocal" max="1"></progress><span id="jTime"></span></div>
  <div class="jListener"><span>Friend</span><progress id="jRemote" max="1"></progress><span id="jOther"></span></div>
  <div class="jHeading"><span id="jRoom">Private room</span><button hidden id="jLeave">Cancel</button></div>
  <div id="jSetup">
   <small>Start or join a Jam in Spotify first. Pair here to share drawings and playback estimates.</small>
   <div class="jRow"><button id="jInvite" class="on">Create invite</button><button id="jJoin">Join room</button></div>
   <small>Pairing starts a blank room. Share codes privately. Your friend can see your IP. Playback sharing pauses outside this tab.</small>
   <details><summary>Network settings</summary>
    <small>Direct pairing uses Google STUN outside the demo. Optional TURN relay for restricted networks.</small>
    <input id="jTurn" placeholder="turns:relay.example.org:5349" aria-label="TURN URL">
    <input id="jUser" placeholder="TURN username" aria-label="TURN username">
    <input id="jPass" type="password" placeholder="TURN password" aria-label="TURN password" autocomplete="new-password">
   </details>
  </div>
  <small id="jInstruction" role="status"></small>
  <div id="jOutgoing" hidden><input id="jCode" aria-label="Your pairing code" readonly><button id="jCopy">Copy</button></div>
  <div id="jIncoming" hidden><input id="jInput" maxlength="24000" aria-label="Friend’s pairing code"><button class="on" id="jPair">Pair</button></div>
  <small id="jError" role="alert"></small>
 </aside>
 <section>
  <div class="jHeading">Whiteboard<small id="jScope">Only you</small></div>
  <div id="jSketch">
   <div id="jPaper"><div id="jRail"></div></div>
   <div id="jTools"><div id="jColors"></div><button id="jSize">Pen · 3</button><button id="jUndo">Undo</button><button id="jClear">Clear mine</button></div>
  </div>
 </section>`;
 for(const input of page.querySelectorAll('input')){
  input.spellcheck=false;
  if(!input.autocomplete)input.autocomplete='off'
 }
 const board=jamBoard($('jSketch'),send);

 let peer=null,online=false,reply=false,remote=null,aligned=0,seen=0,interval,art,nonce=0;
 const pending=new Map();
 function send(m){peer?.send(m)}
 function sample(){
  const id=mode==='Jam'&&/^spotify:track:[a-zA-Z0-9]+$/.test(uri)?uri:'';
  const ms=safe(()=>P.getProgress(),null),play=safe(()=>P.isPlaying(),null);
  if(!id||currentTrack().uri!==id||!Number.isFinite(ms)||ms<0||typeof play!=='boolean')return {id:'',away:mode!=='Jam'};
  return {id,ms:Math.round(ms),play}
 }
 function probe(){
  if(!online)return;
  if(performance.now()-seen>15000)return end('Connection lost. Pair again.');
  if(pending.size>=20)pending.clear();
  pending.set(++nonce,performance.now());send({k:'ping',n:nonce})
 }
 function receive(m){
  if(!online)return;
  if(m.k==='ping'&&Number.isSafeInteger(m.n))return send({k:'pong',n:m.n,...sample()});
  if(m.k==='away'){remote={away:true};aligned=0;return}
  if(m.k==='pong'&&pending.has(m.n)){
   const now=performance.now(),rtt=now-pending.get(m.n);
   pending.delete(m.n);seen=now;
   const me=sample(),previous=remote;
   remote={away:m.away===true};
   if(/^spotify:track:[a-zA-Z0-9]{1,32}$/.test(m.id)&&typeof m.id==='string'&&
      Number.isFinite(m.ms)&&m.ms>=0&&m.ms<86400000&&typeof m.play==='boolean'){
    remote={id:m.id,ms:m.ms+(m.play?rtt/2:0),raw:m.ms,play:m.play,rtt,local:me.ms}
   }
   const close=me.id&&me.id===remote.id&&me.play&&remote.play&&rtt<500&&Math.abs(me.ms-remote.ms)<=500;
   const moving=previous?.id===me.id&&remote.raw>previous.raw&&me.ms>previous.local;
   aligned=close?(moving?aligned+1:1):0;
   if(mode==='Jam')update(me);
   return
  }
  board.receive(m)
 }
 function update(me){
  const fresh=online&&performance.now()-seen<3500;
  const other=fresh?remote:null;
  const same=!!me.id&&me.id===other?.id;
  const theirTime=other?.id?other.ms+(other.play?performance.now()-seen:0):null;
  const diff=theirTime-me.ms;
  let label='Solo',detail='Pair to compare playback.';
  if(online){
   if(!other){label='Checking…';detail='Waiting for playback data.';aligned=0}
   else if(other.away){label='Friend away';detail='Jam tab closed.'}
   else if(!me.id||!other.id){label='Waiting for music';detail='Both players need a Spotify track.'}
   else if(!same){label='Different tracks';detail='Check your Spotify Jam.'}
   else if(me.play!==other.play){label='One paused';detail=me.play?'Friend paused.':'You paused.'}
   else if(!me.play){label='Both paused';detail='Same track.'}
   else if(other.rtt>=500){label='Same track';detail='Network delay too high.'}
   else {
    label=Math.abs(diff)>500?'Out of sync':aligned>=3?'Looks synced':'Checking…';
    detail='Est. gap '+(Math.abs(diff)/1000).toFixed(1)+' s'+(Math.abs(diff)>500?(diff>0?' · friend ahead':' · you ahead'):'')
   }
  }
  $('jStatus').textContent=label;$('jDetail').textContent=detail;
  $('jTime').textContent=me.id?fmt(me.ms):'–:––';
  $('jOther').textContent=theirTime==null?'–:––':fmt(theirTime);
  $('jLocal').value=duration&&me.id?me.ms/duration:0;
  $('jRemote').value=same&&duration?theirTime/duration:0;

 }
 function tick(){
  if(art!==track){art=track;setArt($('jCover'),track.cover||[],track.album)}
  board.tick();update(sample())
 }
 function end(message=''){
  peer?.close();peer=null;
  if(online){board.reset(false)}
  online=false;reply=false;remote=null;aligned=0;clearInterval(interval);pending.clear();
  $('jRoom').textContent='Private room';$('jScope').textContent='Only you';
  $('jInstruction').textContent='';$('jError').textContent=message;
  $('jSetup').hidden=false;$('jLeave').hidden=$('jOutgoing').hidden=$('jIncoming').hidden=true;
  $('jInput').value=$('jCode').value='';
  if(mode==='Jam')tick()
 }
 function opened(){
  online=true;seen=performance.now();
  board.reset(reply);
  $('jOutgoing').hidden=$('jIncoming').hidden=true;
  $('jCode').value=$('jInput').value='';
  $('jRoom').textContent='● Connected';$('jScope').textContent='Shared · 2';
  $('jLeave').textContent='Leave';
  $('jInstruction').textContent='Comparing player positions only. Sound at your headphones may differ. Leaving clears the room for both of you.';
  $('jError').textContent='';
  interval=setInterval(probe,1000);probe()
 }
 function input(prompt,action){
  $('jIncoming').hidden=false;$('jInput').value='';$('jInput').placeholder=prompt;
  $('jPair').textContent=action;$('jPair').disabled=false;$('jInput').focus()
 }
 function output(code){
  $('jCode').value=code;$('jOutgoing').hidden=false;$('jCopy').textContent='Copy'
 }
 function connect(){
  if(!window.RTCPeerConnection)throw Error('WebRTC unavailable in this client.');
  const servers=demo?[]:[{urls:'stun:stun.l.google.com:19302'}];
  const urls=$('jTurn').value.trim();
  if(urls){
   if(!/^turns?:[^\s]+$/i.test(urls))throw Error('Enter a turn: or turns: address.');
   servers.push({urls,username:$('jUser').value,credential:$('jPass').value})
  }
  try{return jamLink({opened,received:receive,ended:end},servers)}
  catch{throw Error('Could not start WebRTC. Check network settings.')}
 }
 async function startPair(join){
  end();reply=join;
  $('jSetup').hidden=true;$('jLeave').hidden=false;$('jLeave').textContent='Cancel';
  if(join){
   $('jInstruction').textContent='Paste your friend’s invite to create a reply.';
   return input('Paste invite','Create reply')
  }
  let link;
  try{
   link=peer=connect();$('jInstruction').textContent='Creating invite…';
   const code=await link.invite();
   if(peer!==link)return;
   $('jInstruction').textContent='Send this invite privately. Paste the reply below within five minutes.';
   output(code);input('Paste reply','Connect')
  }catch(e){if(!peer||peer===link)end(e.message)}
 }
 $('jInvite').onclick=()=>startPair(false);
 $('jJoin').onclick=()=>startPair(true);
 $('jLeave').onclick=()=>end();
 $('jPair').onclick=async()=>{
  const code=$('jInput').value.trim();
  $('jError').textContent='';$('jPair').disabled=true;
  let link=peer;
  try{
   if(reply)link=peer=connect();
   const answer=reply?await link.join(code):await link.finish(code);
   if(peer!==link||online)return;
   $('jIncoming').hidden=true;$('jOutgoing').hidden=true;
   if(reply)output(answer);
   $('jInstruction').textContent=reply?'Send this reply back within two minutes. Waiting for your friend…':'Connecting…'
  }catch(e){
   if(peer!==link)return;
   if(reply){peer?.close();peer=null}
   $('jError').textContent=e.message;$('jPair').disabled=false
  }
 };
 $('jCopy').onclick=async()=>{
  const field=$('jCode');field.select();
  try{await navigator.clipboard.writeText(field.value);$('jCopy').textContent='Copied'}
  catch{$('jCopy').textContent=document.execCommand('copy')?'Copied':'Select & copy'}
 };
 $('jNative').onclick=()=>choose('Spotify');
 function visible(show){
  if(page.hidden===!show)return;
  page.hidden=!show;
  aligned=0;remote=null;pending.clear();
  if(!show){board.stop();send({k:'away'})}
  else {board.show();if(online)probe()}
 }
 return {visible,tick}
})();

 function playRow(t){
  if(demo)return S.rmpcExample.play(t);
  if(t.now)return press('play');
  if(t.upcoming&&origin()?.skipToNext)return origin().skipToNext({uri:t.uri,uid:t.uid??null});
  return origin()?.play?origin().play({uri:t.uri},{},{}):P.playUri(t.uri)
 }
 function refreshQueue(){
  let rows;
  if(demo&&ref)rows=S.rmpcExample.rows;
  else{
   const q=queueData();
   rows=[...(q.prevTracks||[]).slice(-4).map(raw),...(uri?[{...track,len:duration,now:true}]:[]),...(q.nextTracks||[]).slice(0,100).map(t=>({...raw(t),upcoming:true}))].filter(t=>t.uri&&!t.uri.includes('delimiter')&&t.title)
  }
  if(mode==='Playlist')rows=rows.filter(t=>t.now||t.upcoming);
  const k=rows.map(t=>[t.uri,t.uid,t.now,t.title,t.len].join('/')).join('|')||'-';
  if(k===key)return;
  key=k;if(mode==='Playlist')return renderSideQueue(rows);
  const list=$('tracks');
  if(!ref){
   renderQueueRows(list,rows);
   if(!rows.length)list.append(btn('Choose music from your library →',()=>choose('Library')));
   return
  }
  list.replaceChildren();
  idx=ref?2:Math.max(0,rows.findIndex(t=>t.now));
  const select=i=>{list.children[idx]?.classList.remove('chosen');idx=i;list.children[i]?.classList.add('chosen')};
  rows.forEach((t,i)=>{
   const b=btn('',()=>{select(i);b.focus()},'row'+(t.now?' current':'')+(idx===i?' chosen':''));
   b.title='Double-click or press Enter to play • '+t.title;
   for(const s of [t.artist,t.title,t.album,t.len?fmt(t.len):'–'])b.append(el('span','',s||'—'));
   b.ondblclick=()=>execute(()=>playRow(t));
   b.onkeydown=e=>{
    if(['ArrowUp','ArrowDown','Enter'].includes(e.key)){e.stopPropagation();e.preventDefault();
     if(e.key==='Enter')execute(()=>playRow(t));
     else{select(clamp(i+(e.key==='ArrowUp'?-1:1),0,rows.length-1));list.children[idx].focus()}
    }
   };
   list.append(b)
  });
  if(!rows.length)list.append(btn('Choose music from your library →',()=>choose('Library')));
  else if(!ref&&idx>0)list.scrollTop=Math.max(0,(idx-1)*list.children[0].offsetHeight)
 }
 function currentTrack(){
  const api=window.Spicetify.Player;
  const snapshot=state();
  const candidates=[snapshot?.item,api.data?.item,queueData().track,queueData().currentTrack].filter(Boolean);
  const data=candidates.map(x=>raw(x.metadata?{uri:x.uri,metadata:x.metadata,uid:x.uid}:x));
  let t=data.find(x=>x.uri&&x.title)||data.find(x=>x.uri)||raw(null);
  if(demo)return t;
  const bar=document.querySelector('[data-testid="now-playing-widget-v2"],[data-testid="now-playing-widget"],.main-nowPlayingWidget-nowPlaying');
  if(bar){
   const title=bar.querySelector('[data-testid="context-item-link"],a[href*="/track/"],a[href*="/episode/"]');
   const path=title?.getAttribute('href')?.match(/\/(track|episode)\/([A-Za-z0-9]+)/);
   if(!t.uri&&path)t.uri='spotify:'+path[1]+':'+path[2];
   t.title ||= title?.textContent?.trim()||'';
   t.artist ||= [...bar.querySelectorAll('a[href*="/artist/"]')].map(a=>a.textContent).filter(Boolean).join(', ');
   const src=bar.querySelector('img')?.src;
   if(src&&(!path||t.uri?.endsWith(path[2])))t.cover.push(src);
  }
  return t
 }
 function tick(){
  if(mode==='Off'||mode==='Native')return;
  const t=currentTrack();
  duration=Number(safe(()=>P.getDuration(),0)||state()?.duration)||t.len||0;
  if(t.uri!==uri||performance.now()>=seekGuard)time=clamp(position()||0,0,duration);

  const changed=uri!==(t.uri||'');
  if(changed||track.uid!==t.uid||!track.m||track.cover.join()!==t.cover.join()||track.title!==t.title||track.album!==t.album||track.artist!==t.artist){
   track=t;uri=t.uri||'';key='';
   if(changed){
    $('next').classList.remove('waiting');$('previous').classList.remove('waiting');
    cancelDrag();seeking=false;request++;lyricState='';lyrics=[];seekGuard=0;overlay.setLines([]);if(!demo&&!spectrum.hidden)meter(floor);
    if(mode==='Vinyl'&&openRecord&&uri)loadLyrics()
   }
   $('song').textContent=t.title||'Spotify';$('who').textContent=t.artist||'Choose a track';$('album').textContent=t.album?' – '+t.album:'';
   sampleCover(t);
   for(const id of ['cover','label','sleeve'])setArt($(id),t.cover,t.album);
  }
  if(mode==='Search'||mode==='Artist')markDiscovery();
  if(mode==='Queue'||mode==='Playlist'){refreshQueue();updateMeter();if(mode==='Playlist')markCurrent()}
  if(mode==='Vinyl'&&!animation)animation=requestAnimationFrame(animate);
  if(mode==='Jam')jam.tick();
  paintControls();
  if(!seeking&&!drag)progress(time);
  pollVolume();
 }
 const unique=arr=>{const seen=new Set();return arr.filter(t=>t?.uri&&!seen.has(t.uri)&&seen.add(t.uri))};
 const flatten=a=>a.flatMap(t=>t.items?[t,...flatten(t.items)]:[t]);
 async function content(directory=folder){
  const api=platform.LibraryAPI;if(!api?.getContents)throw Error('Library unavailable');
  const a=[];
  for(let offset=0;offset<10000;offset+=200){
   const r=await api.getContents({offset,limit:200,flattenTree:true,...directory?{folderUri:directory}:{}});
   a.push(...r.items);if(!r.items.length||a.length>=r.totalLength||r.items.length<200)break
  }
  return unique(a)
 }
 async function readLibrary(name,restore){
  const id=++librarySeq;
  items=[];homeGroups=null;$('list').classList.remove('recentGrid');
  $('list').textContent='Loading…';$('section').textContent=name==='Home'?'Home / Recently played':name==='Library'?'Home / Saved':name;
  resetCollection(name);
  if(name==='Home'||name==='Library'){
   const recent=name==='Home';
   const toggle=btn(recent?'Saved':'Recently played',()=>choose(recent?'Library':'Home'));
   toggle.title=recent?'Browse your saved library':'Return to recently played';
   $('actions').append(toggle)
  }
  if(folder)$('actions').prepend(btn('← All folders',()=>choose('Directories')));
  let arr=[];
  try{
   if(name==='Home'){
    const groups=await recentHome();
    if(id!==librarySeq||mode!==name)return;
    if(!groups.some(g=>g.rows.length))return switchTo('Library');
    homeGroups=groups;arr=groups.flatMap(g=>g.rows);
   }else if(name==='Playlists'||name==='Directories'&&!folder){
    const r=await platform.RootlistAPI?.getContents?.();
    const a=r?.items?flatten(r.items):await content();
    arr=unique(a.filter(t=>t.type===(name==='Directories'?'folder':'playlist')))
   }else{
    const a=await content();
    const kinds={Artists:['artist'],Albums:['album'],Music:['playlist','album','artist','liked_songs'],Podcasts:['show','podcast','your_episodes'],Audiobooks:['audiobook','book','author']};
    if(name==='Album Artists')arr=unique(a.filter(t=>t.type==='album').flatMap(t=>t.artists||[t.artist]));
    else arr=kinds[name]?a.filter(t=>kinds[name].includes(t.type)):a
   }
   if(id!==librarySeq||mode!==name)return;
   items=arr;if(restore)$('filter').value=restore.query;
   renderItems();if(restore){
    $('list').scrollTop=restore.scroll;
    if(name==='Home')for(const col of $('list').querySelectorAll('.recentItems'))col.scrollTop=recentScroll[col.dataset.group]||0
   }
  }catch(e){
   if(id!==librarySeq)return;
   $('list').textContent='This list could not load. Use Spotify to open your full library.';
   $('actions').prepend(btn('Retry',()=>readLibrary(name)))
  }
 }
 function renderItems(){
  const f=$('filter').value.toLowerCase().trim();
  if(mode==='Home'){
   if(homeGroups)renderRecent(f);
   return
  }
  const results=matches??collectionItems().filter(t=>(t.name+' '+(t.owner?.name||'')+' '+(t.artists||[]).map(a=>a.name).join(' ')).toLowerCase().includes(f));
  const list=$('list');list.replaceChildren();list.scrollTop=0;
  let off=0;
  function batch(){
   const more=list.querySelector('.load');if(more)more.remove();
   for(const t of results.slice(off,off+60)){
    list.append(libraryCard(t))
   }
   off+=60;if(off<results.length)list.append(btn('Load more ↓',batch,'load'))
  }
  batch();if(!results.length)list.textContent=f?'No matches.':curated&&!editing?'Choose favorites with Edit.':'No saved items here.'
 }
 // Recent groups come from the same play history as the artist view.
// Keep them separate from curated favorites and the saved collection.
let homeGroups=null;
const recentScroll={},artistPhotos=new Map();
function libraryCard(t){
 const b=btn('',()=>activateItem(t),'item'),img=el('div','art'),info=el('div','ellipsis');
 const name=t.name||t.title||t.uri;
 const by=t.subtitle||t.artists?.map(a=>a.name).join(', ')||t.owner?.name||String(t.type||'').replaceAll('_',' ');
 setArt(img,artOf(t).length?artOf(t):artOf(t.album),name);
 info.append(el('div','ellipsis',name),el('small','ellipsis',by));
 b.append(img,info);configureItem(b,t);
 if(!editing&&((mode==='Playlists'&&canonical(t.uri).startsWith('spotify:playlist:'))||
              (mode==='Albums'&&t.uri.startsWith('spotify:album:')))){
  const card=el('div','playlistCard');
  img.querySelector('.start')?.remove();
  const shortcut=btn('▶',()=>playPlaylist(t,shortcut),'playCover');
  shortcut.title='Play '+name;shortcut.setAttribute('aria-label',shortcut.title);
  card.append(b,shortcut);
  return card
 }
 if(mode==='Home'&&t.uri.startsWith('spotify:artist:')&&!artOf(t).length&&!demo)portraitObserver.observe(img);
 return b
}
async function recentHome(){
 const hist=await platform.PlayHistoryAPI?.getContents?.().catch(()=>null);
 const tracks=unique(arrayOf(hist).map(e=>e?.track||e).filter(t=>/^spotify:(track|episode|local):/.test(t?.uri)));
 const songs=tracks.slice(0,30);
 const albums=[],artists=[];
 for(const t of tracks){
  const album=t.album;
  if(album?.uri?.startsWith('spotify:album:')&&album.name){
   const credits=arrayOf(t.artists);
   albums.push({...album,type:'album',artists:credits,images:artOf(album).length?album.images:t.images})
  }
  for(const artist of arrayOf(t.artists)){
   if(!artist?.uri?.startsWith('spotify:artist:')||!artist.name)continue;
   artists.push({...artist,type:'artist',artists:null,subtitle:t.name})
  }
 }
 if(!tracks.length||!albums.length||!artists.length){
  const saved=await content('').catch(()=>[]);
  for(const t of saved.filter(t=>t.lastPlayedAt).sort((a,b)=>Date.parse(b.lastPlayedAt)-Date.parse(a.lastPlayedAt))){
   if(t.type==='artist')artists.push(t);
   if(t.type==='album')albums.push(t);
   if(t.type==='track')songs.push(t)
  }
 }
 return [{name:'Songs',rows:unique(songs).slice(0,30)},{name:'Albums',rows:unique(albums).slice(0,30)},{name:'Artists',rows:unique(artists).slice(0,30)}]
}
function renderRecent(filter){
 const list=$('list');list.replaceChildren();list.scrollTop=0;
 portraitObserver.disconnect();portraitJobs.clear();
 list.classList.add('recentGrid');
 const groups=homeGroups.map(g=>({...g,rows:g.rows.filter(t=>[t.name,t.album?.name,t.subtitle,...arrayOf(t.artists).map(a=>a.name)].filter(Boolean).join(' ').toLowerCase().includes(filter))}));
 if(!groups.some(g=>g.rows.length)){list.textContent='No matches.';return}
 for(const g of groups){
  const column=el('section','recentColumn'),body=el('div','recentItems');
  body.dataset.group=g.name;
  body.onscroll=()=>{if(body.isConnected)recentScroll[g.name]=body.scrollTop};
  column.append(heading(g.name),body);
  for(const t of g.rows)body.append(libraryCard(t));
  if(!g.rows.length)body.append(el('small','recentEmpty',filter?'No matches.':'Nothing played recently.'));
  list.append(column)
 }
}
const portraitJobs=new Set();
let loadingPhotos=0;
const portraitObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)portraitJobs.add(e.target);
  else portraitJobs.delete(e.target)
 }
 fillPortraits()
});
function fillPortraits(){
 while(loadingPhotos<2&&portraitJobs.size){
  const img=portraitJobs.values().next().value;
  portraitJobs.delete(img);
  if(!img.isConnected||mode!=='Home')continue;
  portraitObserver.unobserve(img);
  const b=img.closest('.item'),id=b.dataset.uri;
  loadingPhotos++;
  (async()=>{
   let urls=artistPhotos.get(id);
   if(!urls){
    const r=await musicQuery('queryArtistOverview',{uri:id,locale:navigator.language,preReleaseV2:false,includeMusicVideoPreviews:false});
    urls=artOf(r?.artistUnion);
    if(urls.length){
     if(artistPhotos.size>=120)artistPhotos.delete(artistPhotos.keys().next().value);
     artistPhotos.set(id,urls)
    }
   }
   if(img.isConnected&&urls.length){
    const overlay=img.querySelector('.start');
    setArt(img,urls,img.title);
    if(overlay)img.append(overlay)
   }
  })().catch(()=>{}).finally(()=>{loadingPhotos--;fillPortraits()})
 }
}

 // Keep local metadata for favorites that aren't saved to the Spotify library.
const catalogs={
 Artists:{type:'artist',field:'artists',detail:'queryArtistOverview',node:'artistUnion'},
 Albums:{type:'album',field:'albumsV2',detail:'getAlbum',node:'albumUnion'},
 Playlists:{type:'playlist',field:'playlists'}
};
let matches=null,searchVersion=0,cards=[];
function clearSearch(){
 searchVersion++;matches=null;
 const find=$('findCollection');if(find)find.disabled=false
}
function card(entry,type){
 const a=entry?.data||entry;
 const name=a?.profile?.name||a?.name;
 const uri=a?.uri?.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:');
 if(!name||!uri?.startsWith('spotify:'+type+':')||!/^spotify:\w+:[a-zA-Z0-9]{22}$/.test(uri))return null;
 const images=a.visuals?.avatarImage?.sources||a.coverArt?.sources||a.images?.items?.[0]?.sources||a.images?.sources||a.images;
 const result={name,uri,type,images:Array.isArray(images)?images.slice(0,3).map(i=>({url:i.url||i.src})):[]};
 if(type==='album'){
  const artists=a.artists?.items||a.artists;
  if(Array.isArray(artists))result.artists=artists.map(t=>({name:t?.profile?.name||t?.name})).filter(t=>t.name)
 }
 if(type==='playlist'){
  const owner=a.ownerV2?.data||a.owner;
  const by=owner?.name||owner?.displayName||owner?.display_name||owner?.username;
  if(by)result.owner={name:by}
 }
 return result
}
async function lookup(q,tab){
 const {type,field,detail,node}=catalogs[tab];
 const link=q.match(/^(?:spotify:(?:user:[^:]+:)?|https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?(?:embed\/)?)(artist|album|playlist)[:/]([\da-zA-Z]{22})(?:[/?#].*)?$/);
 if((link&&link[1]!==type)||(!link&&/^(?:https?:|spotify:)/i.test(q)))throw Error('Invalid link');
 const id=link?.[2],target=id&&'spotify:'+type+':'+id;
 const normalize=rows=>unique((rows||[]).map(t=>card(t,type)).filter(t=>t&&(!target||t.uri===target)));
 if(target){
  const local=normalize([...items,...cards]);
  if(local.length)return local
 }
 if(demo)return items.filter(t=>t.name.toLowerCase().includes(q.toLowerCase()));
 if(target&&type==='playlist'&&platform.PlaylistAPI?.getMetadata){
  try{
   const meta=await platform.PlaylistAPI.getMetadata(target);
   const found=normalize([{uri:target,...meta}]);
   if(found.length)return found
  }catch{}
 }
 const gql=S.GraphQL,defs=gql?.Definitions;
 const queries=id?[defs?.[detail]]:[defs?.['search'+tab],defs?.searchSuggestions];
 for(const def of queries.filter(Boolean)){
  try{
   const vars=id?{uri:target,locale:navigator.language,includePrerelease:false,offset:0,limit:1}:
    {query:q,searchTerm:q,offset:0,limit:30,numberOfTopResults:30,includeAuthors:false,includeAlbumPreReleases:false,includeEpisodeContentRatingsV2:false,includeAudiobooks:false,includePreReleases:false};
   const r=await gql.Request(def,vars);
   const search=r?.data?.searchV2;
   const rows=id?[r?.data?.[node]]:search?.[field]?.items??search?.topResultsV2?.itemsV2?.map(t=>t.item);
   const found=normalize(rows);
   if(found.length)return found
  }catch{}
 }
 if(!id&&type!=='playlist'){
  const results=await fetchMusic(q,true).catch(()=>null);
  if(results?.[tab]?.length)return results[tab]
 }
 const path=id?type+'s/'+id:'search?type='+type+'&limit=10&q='+encodeURIComponent(q);
 const r=await S.CosmosAsync.get('https://api.spotify.com/v1/'+path);
 const rows=id?[r]:r?.[type+'s']?.items;
 if(!rows||r?.error)throw Error('Lookup failed');
 return normalize(rows)
}
async function findCollection(){
 const q=$('filter').value.trim(),{type}=catalogs[mode];
 if(!q){$('filter').focus();return notice('Enter a name or paste a Spotify '+type+' link.')}
 const version=++searchVersion;
 $('findCollection').disabled=true;
 try{
  const results=await lookup(q,mode);
  if(version!==searchVersion)return;
  matches=results;renderItems()
 }catch{
  if(version===searchVersion)notice('Could not find that '+type+'. Try a Spotify '+type+' link or a name.')
 }finally{if(version===searchVersion)$('findCollection').disabled=false}
}
let curated=false, editing=false, favorites=[], collectionKey='', moving='';
function resetCollection(name){
 clearSearch();cards=[];$('filter').placeholder='Filter';
 curated=!!catalogs[name]&&!ref;
 editing=false;moving='';favorites=[];
 $('actions').replaceChildren();$('filter').value='';
 if(!curated)return;
 const account=safe(()=>S.Platform.UserAPI._user.username,'local');
 collectionKey='rmpc.favorites.v1.'+account+'.'+name;
 const saved=safe(()=>JSON.parse(localStorage.getItem(collectionKey)),[]);
 if(Array.isArray(saved))favorites=[...new Set(saved.filter(u=>typeof u==='string'))];
 const find=btn('Find',findCollection);find.id='findCollection';find.hidden=true;
 const {type}=catalogs[name];
 find.title='Search Spotify by '+type+' name or link';
 const savedCards=safe(()=>JSON.parse(localStorage.getItem(collectionKey+'.cards')),[]);
 if(Array.isArray(savedCards))cards=savedCards.map(t=>card(t,type)).filter(Boolean)
 if(type!=='playlist')find.textContent='+ Add';
 const edit=btn('Edit',()=>{
  clearSearch();editing=!editing;moving='';
  find.hidden=!editing;
  $('filter').placeholder=editing?name.slice(0,-1)+' name or link · Enter':'Filter';
  edit.textContent=editing?'Done':'Edit';
  edit.setAttribute('aria-pressed',String(editing));
  $('filter').value='';renderItems()
 });
 edit.title='Select favorites and drag to arrange them. Done locks the order.';
 $('actions').append(edit,find);
}
function collectionItems(){
 if(!curated)return items;
 const available=unique([...items,...cards]);
 const lookup=new Map(available.map(t=>[t.uri,t]));
 const selected=favorites.map(u=>lookup.get(u)).filter(Boolean);
 if(!editing)return selected;
 const kept=new Set(favorites);
 return selected.concat(available.filter(t=>!kept.has(t.uri)))
}
function storeOrder(next,focusUri){
 const list=$('list'),scroll=list.scrollTop;
 const count=list.querySelectorAll('.item').length;
 favorites=next;
 try{
  cards=cards.filter(t=>next.includes(t.uri));
  localStorage.setItem(collectionKey+'.cards',JSON.stringify(cards))
  localStorage.setItem(collectionKey,JSON.stringify(next))
 }
 catch{notice('Favorites are available for this session only.')}
 renderItems();
 while(list.querySelector('.load')&&list.querySelectorAll('.item').length<count)list.querySelector('.load').click();
 list.scrollTop=scroll;
 const b=[...list.children].find(n=>n.dataset.uri===focusUri);
 if(b)b.focus({preventScroll:true})
}
function reorder(from,to){
 const a=favorites.indexOf(from),b=favorites.indexOf(to);
 if(a<0||b<0||a===b)return;
 const next=favorites.slice();next.splice(a,1);next.splice(b,0,from);
 storeOrder(next,from)
}
function playable(t){return /^spotify:(track|episode|local|artist|album|playlist|user:[^:]+:playlist):/.test(t.uri)}
async function playItem(t){
 if(demo)return S.rmpcExample.play(t);
 if(t.uri===uri&&readControl('play'))return;
 if(t.uri===uri)return transport('play');
 if(origin()?.play)return origin().play({uri:t.uri},{},{});
 return P.playUri(t.uri)
}
function activateItem(t){
 if(editing){
  const has=favorites.includes(t.uri);
  const saved=card(t,catalogs[mode].type);
  if(!has&&saved)cards=unique([saved,...cards]);
  storeOrder(has?favorites.filter(u=>u!==t.uri):[...favorites,t.uri],t.uri);
  return
 }
 if(/^spotify:(?:user:[^:]+:)?playlist:/.test(t.uri))return openPlaylist(t);
 if(t.uri.startsWith('spotify:artist:'))return openArtist(t);
 if(t.uri.startsWith('spotify:album:'))return openPlaylist(t);
 if(playable(t))return playItem(t);
 return openURI(t.uri)
}
function configureItem(b,t){
 b.dataset.uri=t.uri;
 if(editing){
  const selected=favorites.includes(t.uri);
  b.setAttribute('aria-pressed',String(selected));
  const small=b.querySelector('small'),by=small.textContent;
  const action=selected?'Selected · click to remove':'Click to add';
  small.textContent=by&&by!==catalogs[mode].type?by+' · '+action:action;
  b.title=selected?'Click to hide · Drag to reorder · Alt + arrow keys to move':'Click to add to favorites';
  if(!selected)return;
  if(matches){b.title='Click to remove from favorites';return}
  b.draggable=true;
  b.ondragstart=e=>{moving=t.uri;e.dataTransfer.setData('text/plain',moving);e.dataTransfer.effectAllowed='move'};
  b.ondragover=e=>{if(moving){e.preventDefault();b.classList.add('dropTarget')}};
  b.ondragleave=()=>b.classList.remove('dropTarget');
  b.ondragend=()=>{moving='';b.classList.remove('dropTarget')};
  b.ondrop=e=>{
   e.preventDefault();b.classList.remove('dropTarget');
   const from=moving;moving='';reorder(from,t.uri)
  };
  b.onkeydown=e=>{
   if(!e.altKey||!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const step=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   reorder(t.uri,favorites[favorites.indexOf(t.uri)+step])
  };
  return
 }
 if(!playable(t))return;
 const isList=/:(playlist|artist|album):/.test(t.uri);
 if(!isList)bindPicker(b,raw(t));
 b.title=(isList?'View tracks':'Play')+' · Shift-click or Shift+Enter to open in Spotify';
 b.firstElementChild.append(el('span','start',isList?'→':'▶'));
 b.onclick=e=>execute(()=>e.shiftKey?openURI(t.uri):activateItem(t));
 b.onkeydown=e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();openURI(t.uri)}}
}

 $('filter').oninput=()=>{clearSearch();renderItems()};
 // Hold a requested state over stale Spotify reads, with a bounded rollback.
 const pending=new Map();
 const readControl=id=>id==='play'?!!safe(()=>P.isPlaying(),state()?.isPaused===false):
   id==='repeat'?Number(safe(()=>P.getRepeat(),state()?.repeat||0)):!!safe(()=>P.getShuffle(),state()?.shuffle||false);
 function controlState(id){
  const actual=readControl(id), action=pending.get(id);
  if(!action)return actual;
  if(actual===action.value){
   if(performance.now()-action.at>180)pending.delete(id);
   return actual
  }
  if(performance.now()-action.at<1450)return action.value;
  pending.delete(id);return actual
 }
 function writeText(id,s){if($(id).textContent!==s)$(id).textContent=s}
 function paintControls(){
  playing=controlState('play');paintQueue();
  const repeat=controlState('repeat'),shuffle=controlState('shuffle');
  writeText('status',playing?'[Playing]':uri?'[Paused]':'[Stopped]');
  writeText('play',ref?'▶':playing?'Ⅱ':'▶');writeText('bit',ref?'(119 kbps)':'');
  $('repeat').classList.toggle('one',repeat===2);
  $('repeat').title=['Repeat off','Repeat all','Repeat one'][repeat]||'Repeat';
  for(const [id,active] of [['repeat',!!repeat],['shuffle',shuffle],['play',playing]]){
   if(id!=='play')$(id).classList.toggle('chosen',active);
   $(id).setAttribute('aria-pressed',String(active))
  }
 }
 let queuedTick=false;
 function syncSoon(){
  if(queuedTick||document.hidden)return;
  queuedTick=true;
  requestAnimationFrame(()=>{queuedTick=false;safe(tick)})
 }
 function press(id){
  const before=controlState(id), value=id==='repeat'?(before+1)%3:!before;
  const action={at:performance.now(),value};
  pending.set(id,action);paintControls();
  execute(async()=>{
   try{
    if(id==='play'){
     const method=value?'play':'pause';
     if(demo)await P.togglePlay();
     else await transport(method)
    }else if(id==='shuffle')await (P.setShuffle?transport('setShuffle',value):P.toggleShuffle());
    else await (P.setRepeat?transport('setRepeat',value):P.toggleRepeat())
   }catch(error){
    if(pending.get(id)===action){pending.delete(id);paintControls()}
    throw error
   }finally{syncSoon()}
  })
 }
 for(const id of ['play','shuffle','repeat'])$(id).onclick=()=>press(id);
 for(const [id,method] of [['previous','back'],['next','next']]){
  $(id).onclick=()=>execute(async()=>{
   const b=$(id);b.classList.add('waiting');
   clearTimeout(b._wait);b._wait=setTimeout(()=>b.classList.remove('waiting'),1200);
   try{await transport(method)}finally{syncSoon()}
  })
 }
 shell.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  b.classList.add('pressed');clearTimeout(b._press);
  b._press=setTimeout(()=>b.classList.remove('pressed'),130)
 },true);
 // Draw from input events immediately. Coalesce Spotify writes and ignore
 // delayed device echoes until the final value has had time to settle.
 const volume=$('volume'),percent=$('percent');
 let volumeTimer=0,volumeUntil=0,targetVolume=0,lastWrite=-Infinity,held=false;
 function drawVolume(n){
  const v=clamp(n,0,100);
  fill(volume,v);percent.textContent=Math.round(v)+'%';
  volume.setAttribute('aria-valuetext',percent.textContent)
 }
 function sendVolume(){
  clearTimeout(volumeTimer);volumeTimer=0;
  lastWrite=performance.now();volumeUntil=lastWrite+700;
  execute(()=>P.setVolume(targetVolume/100))
 }
 function pollVolume(){
  if(held||volumeTimer||performance.now()<volumeUntil)return;
  const n=safe(()=>P.getVolume(),null);
  if(Number.isFinite(n))drawVolume(n*100)
 }
 volume.onpointerdown=()=>{held=true};
 const releaseVolume=()=>{if(held){held=false;if(volumeTimer)sendVolume()}};
 window.addEventListener('pointerup',releaseVolume,true);
 window.addEventListener('pointercancel',releaseVolume,true);
 window.addEventListener('blur',releaseVolume);
 volume.oninput=()=>{
  targetVolume=+volume.value;drawVolume(targetVolume);
  const remain=32-(performance.now()-lastWrite);
  if(remain<=0)sendVolume();
  else if(!volumeTimer)volumeTimer=setTimeout(sendVolume,remain)
 };
 volume.onchange=()=>{if(volumeTimer)sendVolume()};
 $('seek').oninput=e=>{seeking=true;progress(+e.target.value)};
 $('seek').onchange=e=>{seeking=false;seek(+e.target.value)};
 $('seek').onpointercancel=()=>{seeking=false};

 $('full').onclick=()=>execute(async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()});
 document.addEventListener('fullscreenchange',()=>{shell.classList.toggle('desktop',!demo&&mode!=='Native'&&!document.fullscreenElement);$('move').hidden=!!document.fullscreenElement||demo});
 $('leave').onclick=()=>choose('Spotify');
 shell.addEventListener('click',e=>{if(!e.target.closest('#more')&&e.target.textContent!=='More')$('more').hidden=true});
 document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))$('more').hidden=true});
 const toggle=()=>switchTo(mode==='Off'||mode==='Native'?last:'Off');
 document.addEventListener('keydown',e=>{
  if(e.altKey&&e.shiftKey&&e.code==='KeyR'){e.preventDefault();e.stopPropagation();toggle();return}
  if(mode==='Off'||mode==='Native')return;
  if(mode==='Jam'&&e.composedPath().some(t=>t.tagName==='INPUT')&&e.key!=='Escape'){e.stopPropagation();return}
  if(editorKey(e))return;
  if(e.key==='Escape'){
   if(!$('more').hidden)$('more').hidden=true;
   else if(mode==='Playlist')closePlaylist();
   else if(mode==='Artist')leaveArtist();
   else if(mode==='Listening stats'||mode==='Audio'||mode==='Jam')choose('Home');
   else if(drag)cancelDrag();
   else if(document.fullscreenElement||mode==='Native')return;
   else choose('Spotify');
   e.stopPropagation();e.preventDefault()
  }
  if(e.composedPath().includes($('songFilter')))e.stopPropagation();
  if(e.composedPath().includes($('filter'))){
   if(e.key==='Enter'&&curated&&editing&&!e.isComposing){
    e.preventDefault();$('findCollection')?.click()
   }
   e.stopPropagation()
  }
 },true);
 document.body.append(host);
 if(!demo){
  safe(()=>new S.Topbar.Button('rmpc · Alt+Shift+R','<svg viewBox="0 0 24 24" width="20" height="20"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 4h20v16H2zM6 9l3 3-3 3m6 0h6"/></svg>',toggle))
 }
 setInterval(()=>{if(!document.hidden&&mode!=='Off')safe(tick)},350);
 P.addEventListener?.('songchange',()=>{safe(tick);syncSoon()});
 for(const name of ['onplaypause','onvolumechange','onqueuechange'])safe(()=>P.addEventListener?.(name,syncSoon));
 document.addEventListener('visibilitychange',syncSoon);
 $('right').classList.add('plain');switchTo('Queue');
 if(demo)S.rmpcExample.init((action)=>{ref=action==='reference';switchTo(ref?'Queue':action)})
}
start()
})();

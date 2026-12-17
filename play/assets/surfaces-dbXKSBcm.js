var Oe=Object.defineProperty;var Ke=(l,n,o)=>n in l?Oe(l,n,{enumerable:!0,configurable:!0,writable:!0,value:o}):l[n]=o;var j=(l,n,o)=>Ke(l,typeof n!="symbol"?n+"":n,o);import{B as R,F as k,C as I,M as q,n as Qe,g as Z,l as ie,S as ce,D as ee,V as _,P as Te,h as Y,Q as we,I as K,r as H,m as Je,o as le,p as xe,q as We,t as Ie,R as et,u as ue,v as Ne,w as tt,N as Be,x as Ve,y as ot,E as je,z as nt,T as at,A as Ue,H as se,f as st,J as Se,K as _e,U as rt,W as it,X as ye,Y as ct,Z as lt,_ as ut,$ as ft,a0 as mt,a1 as dt}from"./Game-Bn-BD_uY.js";function pt(l,n){const o=H(n),t=new Float32Array(l*l).map(()=>o()*2-1),e=(a,r)=>t[(r%l+l)%l*l+(a%l+l)%l];return(a,r)=>{const s=Math.floor(a),f=Math.floor(r),i=a-s,m=r-f,u=i*i*(3-2*i),c=m*m*(3-2*m),d=e(s,f)+(e(s+1,f)-e(s,f))*u,h=e(s,f+1)+(e(s+1,f+1)-e(s,f+1))*u;return d+(h-d)*c}}function ve(l,n,o,t){const e=Array.from({length:o},(a,r)=>pt(n<<r,t+r*101));return(a,r)=>{let s=0,f=.5;for(let i=0;i<o;i++){const m=(n<<i)/l;s+=f*e[i](a*m,r*m),f*=.5}return s}}function $e(l,n,o,t){const e=new Uint8Array(l*l*4),a=new Float32Array(4);for(let s=0;s<l;s++)for(let f=0;f<l;f++){a[3]=1,n(f,s,a);const i=(s*l+f)*4;for(let m=0;m<4;m++)e[i+m]=Math.max(0,Math.min(255,Math.round(a[m]*255)))}const r=new Ie(e,l,l,et);return r.wrapS=r.wrapT=ue,r.magFilter=Ne,r.minFilter=tt,r.generateMipmaps=!0,r.anisotropy=8,r.colorSpace=Be,r.needsUpdate=!0,t.add(r)}const te=l=>Math.max(0,Math.min(1,l)),me=(l,n,o)=>{const t=te((o-l)/(n-l));return t*t*(3-2*t)};function Ct(l,n){const{xs:o,zs:t}=l,e=o.length,a=t.length,r=new Float32Array(e*a*3),s=new Float32Array(e*a);for(let u=0;u<a;u++)for(let c=0;c<e;c++){const d=u*e+c;s[d]=l.height(o[c],t[u]),r[d*3]=o[c],r[d*3+1]=s[d],r[d*3+2]=t[u]}const f=[],i=(u,c)=>c*e+u;for(let u=0;u<a-1;u++)for(let c=0;c<e-1;c++)l.cull!==void 0&&Math.max(s[i(c,u)],s[i(c+1,u)],s[i(c,u+1)],s[i(c+1,u+1)])<l.cull||((c+u)%2?f.push(i(c,u),i(c,u+1),i(c+1,u),i(c+1,u),i(c,u+1),i(c+1,u+1)):f.push(i(c,u),i(c,u+1),i(c+1,u+1),i(c,u),i(c+1,u+1),i(c+1,u)));const m=new R;return m.setAttribute("position",new k(r,3)),m.setIndex(f),m.computeVertexNormals(),ht(m,l.color,l.splat),n.add(m)}function kt(l,n,o){const t=l.attributes.position,e=(a,r)=>{let s=0,f=a.length-1;for(;f>s+1;){const i=s+f>>1;a[i]<=r?s=i:f=i}return s};return(a,r)=>{const s=e(n,a),f=e(o,r),i=te((a-n[s])/(n[s+1]-n[s])),m=te((r-o[f])/(o[f+1]-o[f])),u=f*n.length+s,c=t.getY(u),d=t.getY(u+1),h=t.getY(u+n.length),x=t.getY(u+n.length+1),p=(s+f)%2?Math.max(0,i+m-1):Math.min(i,m);return c+(d-c)*i+(h-c)*m+(c+x-d-h)*p}}function ht(l,n,o){const t=l.attributes.position,e=l.attributes.normal,a=new Float32Array(t.count*3),r=new Float32Array(t.count*4),s=new Float32Array(t.count*2),f=new I;for(let i=0;i<t.count;i++){const m=t.getX(i),u=t.getY(i),c=t.getZ(i),d=e.getY(i);f.set(n(m,c,u,d)),a.set([f.r,f.g,f.b],i*3);const h=o(m,c,u,d),x=Math.max(1e-4,h[0]+h[1]+h[2]+h[3]);r.set([h[0]/x,h[1]/x,h[2]/x,h[3]/x],i*4),s[i*2]=m*.25,s[i*2+1]=c*.25}return l.setAttribute("color",new k(a,3)),l.setAttribute("splat",new k(r,4)),l.setAttribute("uv",new k(s,2)),l}function Dt(l,n){const{xs:o,zs:t}=n,e=o.length,a=t.length,r=new Float32Array(e*a*3),s=new Float32Array(e*a),f=new Float32Array(e*a*3),i=new Float32Array(e*a),m=new Float32Array(e*a*2),u=new I(n.colors[0]),c=new I(n.colors[1]),d=new I(n.colors[2]),h=new I;for(let b=0;b<a;b++)for(let S=0;S<e;S++){const z=b*e+S,D=o[S],W=t[b],N=n.depth(D,W);s[z]=N,r.set([D,0,W],z*3);const G=me(0,n.shallow,N);h.copy(d).lerp(c,G).lerp(u,me(n.shallow,n.deep,N)),f.set([h.r,h.g,h.b],z*3),i[z]=1-me(0,n.foam,N),m.set([D*.02,W*.02],z*2)}const x=[],p=(b,S)=>S*e+b;for(let b=0;b<a-1;b++)for(let S=0;S<e-1;S++)Math.max(s[p(S,b)],s[p(S+1,b)],s[p(S,b+1)],s[p(S+1,b+1)])<-2||x.push(p(S,b),p(S,b+1),p(S+1,b+1),p(S,b),p(S+1,b+1),p(S+1,b));const v=l.add(new R);if(v.setAttribute("position",new k(r,3)),v.setAttribute("color",new k(f,3)),v.setAttribute("foam",new k(i,1)),v.setAttribute("uv",new k(m,2)),v.setAttribute("normal",new k(new Float32Array(e*a*3).map((b,S)=>S%3===1?1:0),3)),v.setIndex(x),n.ice){const b=new q(v,n.ice);return b.receiveShadow=!0,{mesh:b,foamTex:n.ice.map,update(){}}}const w=256,y=H(91),g=[];for(let b=0;b<22;b++){const S=Math.round((y()*2-1)*(2+b*1.3)),z=Math.round((y()*2-1)*(2+b*1.3))||1;g.push([S,z,y()*Math.PI*2,1/(1+b*.35)])}const M=ve(w,16,3,92),P=new Float32Array(w*w);for(let b=0;b<w;b++)for(let S=0;S<w;S++){let z=0;for(const[D,W,N,G]of g)z+=G*Math.sin((D*S+W*b)/w*Math.PI*2+N);P[b*w+S]=z*.5+M(S,b)*1.4}const F=l.add(Qe(P,w,.82));F.anisotropy=8;const C=ve(256,8,4,93),A=$e(256,(b,S,z)=>{const D=te(.5+C(b,S)*1.1);z[0]=z[1]=z[2]=D},!1,l),T={value:0},B={value:0},E=n.normalScale??1,$=(n.waves??1)**-1,Q=l.add(new Z({vertexColors:!0,roughness:n.roughness??.145,metalness:0,normalMap:F,normalScale:new ie(E,E),envMapIntensity:1}));Q.userData.scenic={kind:"water",strength:E,waves:n.waves??1},Q.onBeforeCompile=b=>{b.uniforms.uTime=T,b.uniforms.uShower=B,b.uniforms.tFoam={value:A},b.vertexShader=`attribute float foam;
varying float vFoam;
varying vec2 vWPos;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFoam = foam; vWPos = position.xz;`),b.fragmentShader=`uniform float uTime, uShower;
uniform sampler2D tFoam;
varying float vFoam;
varying vec2 vWPos;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float foamN = texture2D( tFoam, vWPos * 0.05 + vec2( uTime * 0.011, uTime * 0.004 ) ).r * 0.6
            + texture2D( tFoam, vWPos * 0.16 - vec2( uTime * 0.02, -uTime * 0.007 ) ).r * 0.4;
          float surge = 0.5 + 0.5 * sin( vFoam * 15.0 - uTime * 1.8 + foamN * 8.0 );
          // 白沫被回流拉开，浅滩只在碎波经过时发白。
          float veins = texture2D(tFoam, vWPos * vec2(0.34,0.21) + foamN * 0.14 + vec2(uTime * 0.023, 0.0)).r;
          float foamMask = smoothstep( 0.85, 1.19, foamN * 0.58 + surge * 0.27 + veins * 0.36 + vFoam * 0.34 )
            * smoothstep(0.02, 0.54, vFoam) * (0.38 + 0.62 * veins);
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.86, 0.9, 0.92 ), foamMask );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix( roughnessFactor, 0.7, foamMask );`).replace("#include <normal_fragment_maps>",`float wd = length( vViewPosition );
          vec3 mapN = normalize(
            ( texture2D( normalMap, vWPos * ${(.021*$).toFixed(5)} + vec2( uTime * 0.008, uTime * 0.005 ) ).xyz * 2.0 - 1.0 ) * ( 1.0 - 0.7 * smoothstep( 150.0, 1400.0, wd ) )
            + ( texture2D( normalMap, vWPos * ${(.0068*$).toFixed(5)} + vec2( -uTime * 0.003, uTime * 0.0045 ) ).xyz * 2.0 - 1.0 )
            + ( texture2D( normalMap, vWPos * ${(.083*$).toFixed(5)} + vec2( uTime * 0.017, -uTime * 0.011 ) ).xyz * 2.0 - 1.0 ) * 0.6 * ( 1.0 - smoothstep( 25.0, 260.0, wd ) ) );
          mapN.xy *= normalScale * (1.0 - 0.55 * smoothstep( 120.0, 1800.0, wd ));
          // 短波随风增强，近水面额外叠一层扩散的雨圈。远处只留风浪，防止细纹闪烁。
          mapN.xy *= 1.0 + uShower * 0.38;
          if (uShower > 0.005 && wd < 62.0) {
            vec2 cell = vWPos * 1.43;
            vec2 seed = fract(floor(cell) * vec2(0.1031,0.1137));
            float phase = fract(39.19 * dot(seed, seed.yx + 0.47));
            float age = fract(uTime * (1.07 + phase * 0.83) + phase);
            vec2 q = fract(cell) - 0.5 + 0.22 * (seed - 0.5);
            float r = length(q);
            float d = (r - age * 0.36) * 18.0;
            float ring = d * exp(-d*d) * (1.0 - age) * (1.0 - smoothstep(0.32,0.39,r));
            mapN.xy += q/max(0.001,r) * ring * uShower * 0.38 * (1.0-smoothstep(16.0,62.0,wd));
          }
          normal = normalize( tbn * mapN );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          #if NUM_DIR_LIGHTS > 0
            // 粗糙水面会把太阳沿视线拉成一条碎光，方位跟随场地的太阳。
            vec3 sunlight = directionalLights[0].direction;
            vec3 reflected = reflect(-normalize(vViewPosition), normal);
            vec3 upWater = mat3(viewMatrix) * vec3(0.0,1.0,0.0);
            vec3 across = normalize(cross(upWater, sunlight));
            float streak = exp(-85.0 * pow(abs(dot(reflected, across)), 2.0));
            float sparkle = pow(max(0.0, dot(reflected, sunlight)), 155.0)
              + streak * pow(max(0.0, dot(reflected, sunlight)), 12.0) * smoothstep(0.34,0.77,veins) * 0.52;
            reflectedLight.directSpecular += directionalLights[0].color * vec3(1.0,0.78,0.48)
              * sparkle * (1.0 - foamMask) * 0.48;
          #endif`)},Q.customProgramCacheKey=()=>`scenic-water-${$.toFixed(3)}`;const fe=new q(v,Q);return fe.receiveShadow=!1,{mesh:fe,foamTex:A,update(b,S=0){B.value=S,T.value=b}}}function Ft(l,n){const t=ve(256,4,6,301),e=$e(256,(i,m,u)=>{const c=te(.5+t(i,m)*1.05);u[0]=u[1]=u[2]=c},!1,l),a={value:0},r=l.add(new ce({uniforms:{map:{value:e},uBakedSky:{value:0},uProbe:{value:new _},uTime:a,uCover:{value:n.cover},uScale:{value:n.scale},uColor:{value:new I(n.color??16777215)},uShade:{value:new I(n.shade??10135220)},uFade:{value:new ie(...n.fade??[2200,4300])},uSpeed:{value:n.speed??1}},vertexShader:`
        varying vec2 vXZ;
        varying vec3 vEye;
        void main() {
          vec4 wp = modelMatrix * vec4( position, 1.0 );
          vXZ = wp.xz;
          vEye = wp.xyz - cameraPosition;
          gl_Position = projectionMatrix * viewMatrix * wp;
          // 云在天空层，压低视觉仰角时仍然让山峰挡在前面。
          gl_Position.z = gl_Position.w;
        }`,fragmentShader:`
        uniform sampler2D map;
        uniform float uTime;
        uniform float uCover;
        uniform float uScale;
        uniform vec3 uColor;
        uniform vec3 uShade;
        uniform vec2 uFade;
        uniform float uSpeed;
        uniform float uBakedSky;
        uniform vec3 uProbe;
        varying vec2 vXZ;
        varying vec3 vEye;
        void main() {
          vec2 p = vXZ / uScale + vec2( uTime * 0.0035, uTime * 0.0012 ) * uSpeed;
          float d = texture2D( map, p ).r * 0.62 + texture2D( map, p * 2.9 + 0.37 ).r * 0.38;
          float edge = texture2D( map, p * 6.1 + 0.03 ).r;
          d += (edge - 0.5) * 0.19;
          float a = smoothstep( uCover, uCover + 0.2, d );
          float thick = smoothstep( uCover + 0.04, uCover + 0.4, d );
          vec3 c = mix( uColor, uShade, thick * 0.7 );
          float fade = 1.0 - smoothstep( uFade.x, uFade.y, length(vEye) );
          a *= 0.84 + 0.16 * edge;
          c += vec3(0.38,0.33,0.27) * smoothstep(0.48,0.75,edge) * (1.0 - thick);
          float rim = d - texture2D(map, p + vec2(-0.012,0.008)).r;
          c *= 1.0 + clamp(1.8 * rim, -0.12, 0.57);
          float panorama = uBakedSky * (1.0 - smoothstep(52.0,145.0,length(cameraPosition - uProbe)));
          // 烘焙天穹上只留极淡的高云飘动。
          gl_FragColor = vec4( c, a * fade * (1.0 - 0.956 * panorama) );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:ee,fog:!1})),s=l.add(new Te(n.radius*2,n.radius*2,1,1).rotateX(-Math.PI/2)),f=new q(s,r);return f.position.y=n.y*.39,f.frustumCulled=!1,f.renderOrder=-1,{mesh:f,update(i){a.value=i}}}function vt(l,n){const o=l.attributes.position,t=new Float32Array(o.count*2),e=new _,a=new _,r=new _,s=new _;for(let f=0;f+2<o.count;f+=3){e.fromBufferAttribute(o,f),a.fromBufferAttribute(o,f+1),r.fromBufferAttribute(o,f+2),s.copy(r).sub(a).cross(e.clone().sub(a));const i=Math.abs(s.x),m=Math.abs(s.y),u=Math.abs(s.z);for(let c=0;c<3;c++){const d=c===0?e:c===1?a:r;let h,x;m>=i&&m>=u?(h=d.x,x=d.z):i>=u?(h=d.z,x=d.y):(h=d.x,x=d.y),t[(f+c)*2]=h/n,t[(f+c)*2+1]=x/n}}return l.setAttribute("uv",new k(t,2)),l}function Tt(l,n,o){const t=new xe(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal");const e=We(t);t.dispose();const a=H(l*103),r=[];for(let m=0;m<7;m++){const u=m*Math.PI*2/7+a()*.47;r.push([new _(Math.cos(u),a()*.61-.21,Math.sin(u)),.61+a()*.38])}r.push([new _(a()*.35-.17,1,a()*.4-.16),.87]),r.push([new _(0,-1,0),.61]);const s=new _,f=e.attributes.position;for(let m=0;m<f.count;m++){s.fromBufferAttribute(f,m).normalize();let u=0;for(const[h,x]of r)u+=Math.max(s.dot(h)/x,0)**15;s.multiplyScalar(1/u**(1/15));const c=s.y+s.x*.14-s.z*.09,d=Math.tanh(Math.sin(c*12+l)*3)*(o?.072:.018);s.x+=d+.031*Math.sin(s.z*7+s.y*4),s.z-=d*.62+.042*Math.cos(s.x*6+c*3),s.y+=Math.sin(s.x*5+s.z*2+l)*.043,f.setXYZ(m,s.x,s.y,s.z)}e.computeVertexNormals();const i=e.toNonIndexed();return e.dispose(),i}function Wt(l,n=2,o=1){let t=new xe(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=We(t);const e=H(l),a=Array.from({length:7},()=>[new _(e()-.5,e()-.5,e()-.5).normalize(),1.5+e()*3.5,e()*6,.08+e()*.1]),r=new _,s=t.attributes.position;for(let i=0;i<s.count;i++){r.fromBufferAttribute(s,i).normalize();let m=1;for(const[u,c,d,h]of a)m+=Math.sin(r.dot(u)*c+d)*h*o;r.multiplyScalar(m),r.y<-.25&&(r.y=-.25+(r.y+.25)*.25),s.setXYZ(i,r.x,r.y,r.z)}t.computeVertexNormals();const f=t.toNonIndexed();return t.dispose(),f}function gt(l,n){const t=Ve(512);t.canvas.dataset.scenicLeaf=l;const e=H(l.length*131+7),a=s=>s[Math.floor(e()*s.length)];if(t.clearRect(0,0,512,512),t.lineCap="round",l==="pine")for(let s=0;s<90;s++){const f=e()*Math.PI*2,i=Math.sqrt(e())*200,m=256+Math.cos(f)*i,u=256+Math.sin(f)*i;t.strokeStyle="#5a4630",t.lineWidth=3,t.beginPath(),t.moveTo(256+Math.cos(f)*i*.6,256+Math.sin(f)*i*.6),t.lineTo(m,u),t.stroke();for(let c=0;c<34;c++){const d=e()*Math.PI*2,h=22+e()*34;t.strokeStyle=a(["#5c7a3c","#6f8f47","#4a6632","#83a058","#3f5a2c"]),t.lineWidth=1.6+e()*1.4,t.beginPath(),t.moveTo(m,u),t.lineTo(m+Math.cos(d)*h,u+Math.sin(d)*h),t.stroke()}}else if(l==="spruce")for(let s=0;s<13;s++){const f=(s-6)/6,i=462-149*f**2+(e()-.5)*27,m=[];for(let u=0;u<=20;u++){const c=u/20;m.push([256+f*(12+176*c**.81)+Math.sin(u*.44+s)*10,13+i*c])}for(let u=1;u<m.length;u++){const[c,d]=m[u];for(const h of[-1,1]){const x=(36+e()*24)*(1-.66*(u/20)**5),p=c+h*x,v=d+10+e()*14;t.strokeStyle="#33412b",t.lineWidth=1.8,t.beginPath(),t.moveTo(c,d),t.lineTo(p,v),t.stroke();for(let w=0;w<9;w++){const y=w/9,g=c+(p-c)*y,M=d+(v-d)*y;t.strokeStyle=a(["#354733","#475e38","#536f42","#2c422c","#698655"]),t.lineWidth=2.5,t.beginPath(),t.moveTo(g,M),t.lineTo(g+h*7,M-6-e()*4),t.moveTo(g,M),t.lineTo(g+h*4,M+7+e()*4),t.stroke()}}}t.strokeStyle="#4b3a2a",t.lineWidth=3,t.beginPath(),m.forEach(([u,c],d)=>d?t.lineTo(u,c):t.moveTo(u,c)),t.stroke()}else if(l==="cypress")for(let s=0;s<2600;s++){const f=e()*Math.PI*2,i=Math.sqrt(e())*236,m=256+Math.cos(f)*i,u=256+Math.sin(f)*i;t.fillStyle=a(["#26401f","#2f4c27","#3a5a30","#213819","#4c6c3c"]),t.beginPath(),t.ellipse(m,u,4+e()*7,2+e()*4,e()*3,0,Math.PI*2),t.fill()}else if(l==="acacia")for(let s=0;s<40;s++){const f=e()*Math.PI*2,i=Math.sqrt(e())*170,m=256+Math.cos(f)*i*.3,u=256+Math.sin(f)*i*.3,c=256+Math.cos(f)*(i+60),d=256+Math.sin(f)*(i+60);t.strokeStyle="#4a3a28",t.lineWidth=2,t.beginPath(),t.moveTo(m,u),t.lineTo(c,d),t.stroke();for(let h=0;h<22;h++){const x=.3+e()*.7,p=m+(c-m)*x+(e()-.5)*30,v=u+(d-u)*x+(e()-.5)*30;for(let w=0;w<6;w++)t.fillStyle=a(["#6a7a38","#7b8a44","#5a6a30","#8d9c52","#4f5e2a"]),t.beginPath(),t.ellipse(p+(e()-.5)*16,v+(e()-.5)*16,3+e()*3,2+e()*2,e()*3,0,Math.PI*2),t.fill()}}else{const s=l==="olive"?["#7d8a62","#95a07a","#6a7752","#a7b08b","#5d6a48"]:["#3f6a2c","#4e7a35","#5d8a40","#355c26","#6f9a4c"];for(let f=0;f<26;f++){const i=e()*Math.PI*2,m=80+e()*150,u=256+Math.cos(i)*m,c=256+Math.sin(i)*m;t.strokeStyle="#5a4630",t.lineWidth=3,t.beginPath(),t.moveTo(256,270),t.quadraticCurveTo(u,260,u,c),t.stroke();for(let d=0;d<16;d++){const h=.15+e()*.85;t.save(),t.translate(256+(u-256)*h+(e()-.5)*40,270+(c-270)*h+(e()-.5)*40),t.rotate(i+(e()-.5)*2.6);const x=l==="olive"?.7:.55+e()*.6;t.scale(x,l==="olive"?x*.45:x*(.6+e()*.4)),t.fillStyle=a(s),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(6,-16,26,-12,40,-1),t.bezierCurveTo(26,11,8,15,0,0),t.fill(),t.restore()}}}const r=n.add(ot(t));return r.anisotropy=4,r}const oe={value:0},ne={value:1};function It(l,n=1){ne.value=n,oe.value=l}function Nt(l,n){const o=l.add(new Z({map:gt(n,l),color:n==="spruce"?12964057:16777215,alphaTest:.38,side:ee,vertexColors:!0,roughness:n==="spruce"?.91:.68,metalness:0}));return o.userData.scenic={kind:"leaf",leaf:n},o.onBeforeCompile=t=>{t.uniforms.uWind=oe,t.uniforms.uWindPower=ne,t.vertexShader=`uniform float uWind, uWindPower;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 root = instanceMatrix[3].xz;
        #else
          vec2 root = vec2( 0.0 );
        #endif
        float ph = dot( root, vec2( 0.13, 0.17 ) ) + uWind * 1.1;
        transformed.xz += vec2( sin( ph + position.y * 0.3 ), cos( ph * 0.8 ) ) * 0.012 * position.y * uWindPower;`),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 sz = vec2( textureSize( map, 0 ) );
          vec2 dd = max( abs( dFdx( vMapUv * sz ) ), abs( dFdy( vMapUv * sz ) ) );
          float lod = log2( max( max( dd.x, dd.y ), 1.0 ) );
          // 透明像素的黑色也被平均进了缩小级别。还原枝叶自身的颜色。
          diffuseColor.rgb /= max(0.48, diffuseColor.a);
          diffuseColor.a *= 1.0 + lod * 0.185;
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // 给背阳面保留漫射的叶绿，逆光时只在受光叶缘透出暖光。
        #if NUM_DIR_LIGHTS > 0
          float thin = max(0.0, -dot(normal, directionalLights[0].direction));
          float through = pow(max(0.0, dot(-normalize(vViewPosition), directionalLights[0].direction)), 4.0);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * (vec3(0.12,0.15,0.09)
            + directionalLights[0].color * thin * (0.075 + 0.21 * through) * vec3(0.92,1.0,0.48));
        #endif`)},o.customProgramCacheKey=()=>"scenic-leaf-"+n,o}class wt{constructor(){j(this,"pos",[]);j(this,"nor",[]);j(this,"uv",[]);j(this,"col",[]);j(this,"idx",[]);j(this,"q",new we);j(this,"e",new je);j(this,"v",new _)}spray(n,o,t,e,a,r){const s=this.pos.length/3,f=Math.cos(e),i=Math.sin(e),m=.13*Math.sin(3.57*e);for(const[u,c,d,h,x]of[[-.64,0,-.12,0,1],[-1.05,1+m,-.31,0,0],[1.04,1-m,-.23,1,0],[.64,0,-.13,1,1],[0,.52,.17,.5,.5]]){this.v.lerpVectors(n,o,c),this.pos.push(this.v.x-i*u*t,this.v.y+t*(d+u*a*c),this.v.z+f*u*t),this.v.set(f*.57-i*u,.9-u*a*c,i*.57+f*u).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.uv.push(h,x);const p=r*(.55+.58*c);this.col.push(p,p,p)}for(let u=0;u<4;u++)this.idx.push(s+u,s+4,s+(u+1)%4)}card(n,o,t,e,a,r,s,f=1){const i=this.pos.length/3;this.q.setFromEuler(this.e.set(t,e,a,"YXZ"));const m=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]];for(const[u,c,d,h]of m)this.v.set(u*o,c*o*f,0).applyQuaternion(this.q).add(n),this.pos.push(this.v.x,this.v.y,this.v.z),this.nor.push(r.x,r.y,r.z),this.uv.push(d,h),this.col.push(s,s,s);this.idx.push(i,i+1,i+2,i,i+2,i+3)}geometry(){const n=new R;return n.setAttribute("position",new k(this.pos,3)),n.setAttribute("normal",new k(this.nor,3)),n.setAttribute("uv",new k(this.uv,2)),n.setAttribute("color",new k(this.col,3)),n.setIndex(this.idx),n}}function L(l,n,o,t=7,e=6){const a=new nt(l),r=new at(a,e,1,t,!1),s=r.attributes.position,f=r.attributes.uv,i=new _,m=new _,u=a.getLength();for(let c=0;c<s.count;c++){const d=f.getX(c);a.getPointAt(d,m),i.fromBufferAttribute(s,c).sub(m).multiplyScalar(n+(o-n)*d).add(m),s.setXYZ(c,i.x,i.y,i.z),f.setXY(c,f.getY(c)*Math.max(1,Math.round(n*8)),d*u/1.6)}return r}function xt(l){const n=Ue(l)??new R;for(const o of l)o.dispose();return n}function Bt(l,n,o,t){const e=H(n*17+o*3+1),a=new wt,r=[],s=o?.22:1,f=o?1.9:1,i=new _,m=new _,u=Math.PI*2;if(l==="umbrellaPine"){const c=(e()-.5)*1.6,d=new _(c,8.2,(e()-.5)*.8);r.push(L([new _(0,-.3,0),new _(c*.15,3,.1),new _(c*.6,6,0),d],.36,.2,o?5:8,o?3:6));for(let v=0;v<4;v++){const w=v/4*u+e()*.8,y=new _(d.x+Math.cos(w)*(2+e()*1.6),9.6+e()*.6,d.z+Math.sin(w)*(2+e()*1.6));if(!o||v<2){const g=d.clone().add(new _(0,-.6,0));if(r.push(L([g,d.clone().lerp(y,.5).add(new _(0,.6,0)),y],.17,.07,5,o?2:4)),!o)for(const M of[-1,1]){const P=y.clone().add(new _(Math.cos(w+M*.85)*1.9,.4,Math.sin(w+M*.85)*1.9));r.push(L([g.clone().lerp(y,.62),y,P],.084,.02,5,4))}}}const h=5.2,x=9.9,p=Math.round(230*s);for(let v=0;v<p;v++){const w=e()*u,y=Math.sqrt(e())*h,g=e()<.3,M=(1-(y/h)**2)*1.5;i.set(d.x+Math.cos(w)*y,x+(g?-.5:M)+(e()-.5)*.6,d.z+Math.sin(w)*y),m.set((i.x-d.x)/(h*h),(i.y-x+.8)/2.2,(i.z-d.z)/(h*h)).normalize();const P=g?.42+e()*.12:.72+y/h*.12+e()*.2;a.card(i,(1.9+e()*.9)*f,-Math.PI/2+(e()-.5)*.9,e()*u,(e()-.5)*.6,m,P)}}else if(l==="cypress"){const c=11.5+e()*2.5;r.push(L([new _(0,-.3,0),new _(0,c*.5,0),new _(0,c*.9,0)],.24,.06,o?5:7,o?2:6));const d=x=>x<.6?.3:1*Math.sin(Math.PI*Math.min(1,(x-.4)/(c-.2)))**.6*(1-x/c*.45),h=Math.round(200*s);for(let x=0;x<h;x++){const p=.8+e()*(c-.8),v=e()*u,w=d(p)*(.55+e()*.45);i.set(Math.cos(v)*w,p,Math.sin(v)*w),m.set(Math.cos(v),.25,Math.sin(v)).normalize();const y=.5+w/Math.max(.1,d(p))*.3+p/c*.15;a.card(i,(1+e()*.5)*f,(e()-.5)*.8,v+Math.PI/2+(e()-.5)*.8,(e()-.5)*.5,m,y,1.3)}}else if(l==="spruce"){const c=14+e()*4,d=c*.22;if(r.push(L([new _(0,-.3,0),new _(0,c*.5,0),new _(0,c,0)],.32,.04,o?5:7,o?2:6)),!o)for(let x=0;x<48;x++){const p=x*2.4,v=1.9+(c-2.4)*x/48,w=d*(1-v/c)*(.82+e()*.17),y=new _(Math.cos(p)*w,v-w*.26,Math.sin(p)*w);r.push(L([new _(0,v,0),y.clone().multiplyScalar(.55).setY(v-w*.24),y],.06*(1-v/c),.009,4,3))}const h=o?71:95;for(let x=0;x<h;x++){const p=(x+e()*.62)/h,v=1.9+p*(c-1.92),w=d*(1-p)**.88*(.72+e()*.37)+.14,y=2.4*x+(e()-.5)*.42,g=.72+p*.28+e()*.24,M=F=>new _(Math.cos(y)*w*F,v-w*F*(.32-.22*p),Math.sin(y)*w*F);a.spray(M(0),M(1),(o?.49:.325)*w+.12,y,e()-.5,g);const P=M(.69);if(P.y-=(.278+.079*Math.sin(5.7*y))*w+.07,a.spray(M(.12),P,w*.28+.11,y+.14,(e()-.5)*2.5,g*.8),!o)for(let F=0;F<6;F++){const C=F%2?1:-1,A=.14+F*.125,T=y+C*(.42+.49*e()),B=(.28+.22*e())*w*(1.18-.35*A),E=M(A),$=E.clone().add(new _(Math.cos(T)*B,-B*(.25+e()*.45),Math.sin(T)*B));a.spray(E,$,.35*B+.11,T,C*(.29+.54*e()),g*(.83+e()*.3))}}}else if(l==="acacia"){const c=new _((e()-.5)*.5,1.8+e()*.6,(e()-.5)*.5);r.push(L([new _(0,-.3,0),new _(.1,1,0),c],.26,.18,o?5:7,3));const d=3+Math.floor(e()*2);for(let p=0;p<d;p++){const v=p/d*u+e()*.7,w=new _(Math.cos(v)*(2.2+e()*1.4),5.2+e()*.8,Math.sin(v)*(2.2+e()*1.4)),y=c.clone().lerp(w,.45).add(new _(Math.sin(v)*.28,.56,0));if(r.push(L([c,y,w],.16,.06,5,o?2:5)),!o)for(let g=-1;g<=1;g++){const M=w.clone().add(new _(Math.cos(v+g)*1.8,.52,Math.sin(v+g)*1.8)),P=y.clone().lerp(M,.62).add(new _(0,.3,0));r.push(L([y,P,M],.082,.026,5,4)),r.push(L([P,M.clone().add(new _(Math.sin(v),.12,-Math.cos(v)))],.044,.012,4,2))}}const h=5+e()*1.2,x=Math.round(190*s);for(let p=0;p<x;p++){const v=e()*u,w=Math.sqrt(e())*h,y=e()<.35?-.52:0;i.set(Math.cos(v)*w*1.1,6.1+y+(1-w/h)*.63+.33*Math.sin(3*v+n)*w/h+(e()-.5)*.35,Math.sin(v)*w),m.set(i.x/(h*h),.5,i.z/(h*h)).normalize();const g=y?.45+e()*.15:.7+e()*.3;a.card(i,(1.7+e()*.8)*f,-Math.PI/2+(e()-.5)*1.05,e()*u,0,m,g,.86)}}else if(l==="bush"){const c=Math.round(34*(o?.45:1));for(let d=0;d<c;d++){const h=e()*u,x=e()*Math.PI*.5;i.set(Math.cos(h)*Math.cos(x)*1.1,.25+Math.sin(x)*.9,Math.sin(h)*Math.cos(x)*1.1),m.copy(i).setY(i.y+.3).normalize(),a.card(i,(.95+e()*.4)*(o?1.35:1),(e()-.5)*2,e()*u,(e()-.5)*2,m,.5+Math.sin(x)*.4+e()*.1)}}else{r.push(L([new _(0,.4,0),new _(.05,1.3,0)],.06,.04,5,2));for(let c=0;c<40;c++){const d=e()*u,h=(e()-.3)*Math.PI;i.set(Math.cos(d)*Math.cos(h)*.7,1.75+Math.sin(h)*.6,Math.sin(d)*Math.cos(h)*.7),m.set(i.x,i.y-1.75,i.z).normalize(),a.card(i,.75+e()*.3,(e()-.5)*2,e()*u,(e()-.5)*2,m,.55+Math.max(0,Math.sin(h))*.35+e()*.1)}}return{bark:t.add(r.length?xt(r):new R),leaves:t.add(a.geometry())}}function Vt(l,n,o,t,e,a={}){if(!e.length)return[];const r=[],s=new I;if(n.bark.attributes.position){const i=new K(n.bark,t,e.length);e.forEach((m,u)=>i.setMatrixAt(u,m)),i.castShadow=!!a.shadow,i.receiveShadow=!0,i.computeBoundingSphere(),r.push(i)}const f=new K(n.leaves,o,e.length);e.forEach((i,m)=>{f.setMatrixAt(m,i),f.setColorAt(m,s.set(a.tint?a.tint(m):16777215))}),f.castShadow=!!a.shadow,f.receiveShadow=!0,f.computeBoundingSphere(),r.push(f);for(const i of r)l.add(i);return r}function jt(l,n,o){const t=H(o.seed),e=[],a=[];for(let p=0;p<o.blades-(o.meadow?0:2);p++){const v=p*2.4+t()*.6,w=Math.cos(v),y=Math.sin(v),g=o.bladeH[0]+t()*(o.bladeH[1]-o.bladeH[0]),M=.02+t()*.05,P=o.bladeW*(.7+t()*.6),F=o.meadow?.11+t()**2*.52:.15+t()*.25;e.push(w*M-y*P*.5,0,y*M+w*P*.5,w*M+y*P*.5,0,y*M-w*P*.5,w*(M+g*F),g,y*(M+g*F)),a.push(...o.root,...o.root,...o.tip)}if(o.seedHead){let p=6;for(let g=15;g<e.length;g+=9)e[g+1]>e[p+1]&&(p=g);const[v,w,y]=e.slice(p,p+3);o.meadow?e.push(v-.006,w-.021,y,v+.006,w-.019,y+.003,v*1.15,w+.076,y*1.15):e.push(v-.014,w-.028,y-.006,v+.012,w-.03,y+.005,v*1.24,w+.167,y*1.24),a.push(...o.tip,...o.tip,2,1.94,1.76)}const r=new Array(e.length/3*2).fill(-1);o.meadow&&o.seedHead&&r.fill(-2,r.length-6);const s=o.bladeH[1]*.86,f=Math.min(.51,s*.88);if(!o.meadow)for(const[p,v]of[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]])e.push((2*p-1)*f,v*s,v*s*.21),a.push(...v?o.tip:o.root),r.push(p,1-v);const i=n.add(new R);i.setAttribute("sprig",new k(r,2)),i.setAttribute("position",new k(e,3)),i.setAttribute("color",new k(a,3)),i.setAttribute("normal",new k(new Array(e.length/3).fill([0,1,0]).flat(),3));const m=n.add(new Z({side:ee,vertexColors:!0,roughness:.92})),u=(o.sway??1).toFixed(3);m.userData.tufts={value:null},m.userData.hasTufts={value:0},m.onBeforeCompile=p=>{p.uniforms.uWind=oe,p.uniforms.uWindPower=ne,p.uniforms.uTufts=m.userData.tufts,p.uniforms.uHasTufts=m.userData.hasTufts,p.vertexShader=`uniform float uWind, uWindPower, uHasTufts; attribute vec2 sprig; varying vec2 vSprig;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 rootXZ = instanceMatrix[3].xz;
        vSprig = vec2(-1.0);
        // 一丛中只有零星高茎抽穗，整片草甸的明暗随风向起伏。
        if (sprig.x < -1.5 && (gl_InstanceID & 3) != 0) transformed = vec3(0.0);
        if (sprig.x >= 0.0) {
          vec2 offset = vec2(float(gl_InstanceID & 1), float((gl_InstanceID >> 1) & 1));
          vSprig = (sprig * 0.972 + 0.014 + offset) * 0.5;
          transformed *= uHasTufts;
        }
        float phase = dot( rootXZ, vec2( 0.31, 0.22 ) ) + uWind * 1.9;
        float gust = 0.6 + 0.4 * sin( dot( rootXZ, vec2( 0.021, 0.017 ) ) + uWind * 0.6 );
        transformed.xz += transformed.y * vec2( 0.22 * sin( phase ) + 0.09 * sin( phase * 2.3 ), 0.12 * cos( phase ) ) * gust * uWindPower * ${u};`),p.fragmentShader=`varying vec2 vSprig; uniform sampler2D uTufts;
`+p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vSprig.x >= 0.0) {
          // 图集保留原图的亮度纹理和叶脉，叶色随高山草甸和旱季草场变化。
          vec3 stem = texture2D(uTufts, vSprig).rgb;
          float green = max(stem.r, stem.g);
          if (green < 0.106) discard;
          diffuseColor.rgb *= clamp(vec3(0.53) + 1.63 * green + (stem - stem.ggg) * 0.37, 0.57, 1.68);
        }`)},m.customProgramCacheKey=()=>`scenic-grass-${u}`;const c=new Map;let d=0;for(let p=0;p<o.count*6&&d<o.count;p++){const v=o.minX+t()*(o.maxX-o.minX),w=o.minZ+t()*(o.maxZ-o.minZ);if(!o.accept(v,w))continue;const y=Math.floor(v/o.tile)*1e4+Math.floor(w/o.tile);let g=c.get(y);g||c.set(y,g=[]),g.push([v,w]),d++}const h=new Je,x=new I;for(const p of c.values()){const v=new K(i,m,p.length);p.forEach(([w,y],g)=>{var P;h.position.set(w,o.height(w,y)-.02,y),h.rotation.set(0,t()*Math.PI*2,0);const M=.6+t()*.8;h.scale.set(M,M*(.7+t()*.6)*(((P=o.density)==null?void 0:P.call(o,w,y))??1),M),h.updateMatrix(),v.setMatrixAt(g,h.matrix),v.setColorAt(g,x.setHSL(o.hue[0]+t()*(o.hue[1]-o.hue[0]),o.sat[0]+t()*(o.sat[1]-o.sat[0]),o.light[0]+t()*(o.light[1]-o.light[0]),le))}),v.receiveShadow=!0,v.computeBoundingSphere(),l.add(v)}return d}const Ut=(l,n,o,t,e,a=t)=>new Y().compose(new _(l,n,o),new we().setFromAxisAngle(new _(0,1,0),e),new _(t,a,t));function $t(l,n,o,t,e){if(!o.length)return;const a=[],r=[],s=e?5:3;for(let c=0;c<s;c++){const d=c*Math.PI*2/s,h=Math.cos(d),x=Math.sin(d),p=e?.039:.061,v=(y,g,M,P)=>{a.push((h*y-x*g)*p,e+M*p,(x*y+h*g)*p),r.push(P,P,P)},w=.5+.37*Math.sin(d*1.5);v(0,0,0,.55),v(.65,.41,.27,1.14),v(1,0,w,1.42),v(0,0,0,.55),v(1,0,w,1.42),v(.62,-.4,.29,.92)}e&&(a.push(-.005,0,0,.005,0,0,0,e,0),r.push(.11,.34,.025,.11,.34,.025,.21,.49,.05));const f=n.add(new R);f.setAttribute("position",new k(a,3)),f.setAttribute("color",new k(r,3)),f.computeVertexNormals();const i=n.add(new Z({side:ee,vertexColors:!0,roughness:.79}));i.customProgramCacheKey=()=>"scenic-petals",i.onBeforeCompile=c=>{c.uniforms.uWind=oe,c.uniforms.uWindPower=ne,c.vertexShader=`uniform float uWind, uWindPower;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 root = instanceMatrix[3].xz;
      float phase = dot(root,vec2(0.31,0.22)) + uWind*1.9;
      transformed.xz += (0.023+position.y)*vec2(0.125*sin(phase),0.05*cos(phase))*uWindPower;`)};const m=new K(f,i,o.length),u=new I;o.forEach((c,d)=>{m.setMatrixAt(d,c),m.setColorAt(d,u.set(t[d]))}),m.receiveShadow=!0,l.add(m)}class Gt{constructor(){j(this,"items",new Set)}add(n){return this.items.add(n),n}dispose(n){n==null||n.traverse(o=>{o instanceof K&&this.add(o),o instanceof q&&this.add(o.geometry)});for(const o of this.items)o.dispose();this.items.clear()}}function Rt(l,n={}){return l.add(new Z({vertexColors:!0,flatShading:!0,roughness:n.roughness??.9,metalness:n.metalness??0,emissive:new I(n.emissive??0)}))}const Pe=new Map;function X(l,n){let o=Pe.get(l);return o||(o=n(),o.deleteAttribute("uv"),o.index&&(o=o.toNonIndexed()),Pe.set(l,o)),o}const ze=new Y,ge=new we,Ge=new je,Re=new _,qe=new _,U=new I;class Ae{constructor(){j(this,"parts",[])}get count(){return this.parts.length}add(n,o,t){const e=n.clone();t&&e.applyMatrix4(t);const a=e.attributes.position,r=new Float32Array(a.count*3);if(typeof o=="function"){const s=new _;for(let f=0;f<a.count;f+=3){s.set(0,0,0);for(let i=0;i<3;i++)s.x+=a.getX(f+i)/3;for(let i=0;i<3;i++)s.y+=a.getY(f+i)/3;for(let i=0;i<3;i++)s.z+=a.getZ(f+i)/3;U.set(o(s));for(let i=0;i<3;i++)r.set([U.r,U.g,U.b],(f+i)*3)}}else{U.set(o);for(let s=0;s<a.count;s++)r.set([U.r,U.g,U.b],s*3)}return e.setAttribute("color",new se(r,3)),this.parts.push(e),this}put(n,o){const t=n.clone();return o&&t.applyMatrix4(o),this.parts.push(t),this}box(n,o,t,e,a=0,r=0,s=0,f=0,i=0,m=0){return this.add(X("box",()=>new _e(1,1,1)),e,O(a,r+o/2,s,n,o,t,i,f,m))}cyl(n,o,t,e,a=0,r=0,s=0,f=7,i=0,m=0,u=0){const c=X(`cyl${f}:${(n/Math.max(o,1e-4)).toFixed(3)}`,()=>new Se(n/Math.max(o,1e-4),1,1,f));ze.makeTranslation(0,.5,0);const d=new Y().makeScale(o,t,o),h=new Y().makeRotationFromEuler(Ge.set(i,u,m)),x=new Y().makeTranslation(a,r,s).multiply(h).multiply(d).multiply(ze);return this.add(c,e,x)}cone(n,o,t,e=0,a=0,r=0,s=7,f=0){return this.add(X(`cone${s}`,()=>new rt(1,1,s)),t,O(e,a+o/2,r,n,o,n,0,f,0))}hip(n,o,t,e,a=0,r=0,s=0,f=0){if(t>n)return this.hip(t,o,n,e,a,r,s,f+Math.PI/2);const i=X(`hip-${n}-${t}`,()=>{const m=[-n/2,0,-t/2],u=[n/2,0,-t/2],c=[n/2,0,t/2],d=[-n/2,0,t/2],h=[(t-n)/2,1,0],x=[(n-t)/2,1,0],p=[m,x,u,d,c,x,m,d,h,u,x,c,m,u,c,m,c,d];n>t&&p.push(m,h,x,d,x,h);const v=new R;return v.setAttribute("position",new k(p.flat(),3)),v.computeVertexNormals(),v});return this.add(i,e,O(a,r,s,1,o,1,0,f,0))}gable(n,o,t,e,a=0,r=0,s=0,f=0){const i=X("gable",()=>{const m=[-.5,0,-.5],u=[.5,0,-.5],c=[.5,1,0],d=[-.5,1,0],h=[-.5,0,.5],x=[.5,0,.5],p=[m,d,c,m,c,u,h,x,c,h,c,d,m,h,d,u,c,x,m,u,x,m,x,h],v=new R;return v.setAttribute("position",new k(p.flat(),3)),v.computeVertexNormals(),v});return this.add(i,e,O(a,r,s,n,t,o,0,f,0))}blob(n,o,t,e,a=0,r=0,s=0,f=0,i=0){return this.add(X(`ico${i}`,()=>new xe(1,i)),e,O(a,r,s,n,o,t,0,f,0))}slab(n,o,t,e,a=0,r=0,s=0,f=0){return this.add(X("dode",()=>new it(1,0)),e,O(a,r,s,n,o,t,0,f,0))}beam(n,o,t,e,a=5){const r=Re.copy(o).sub(n),s=r.length(),f=X(`cyl${a}:1.000`,()=>new Se(1,1,1,a));ge.setFromUnitVectors(new _(0,1,0),r.normalize());const i=new Y().compose(n.clone().add(o).multiplyScalar(.5),ge,qe.set(t,s,t));return this.add(f,e,i)}voxels(n,o,t,e,a,r,s,f){const i=X("box",()=>new _e(1,1,1)),m=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],u=[],c=[],d=[],h=(p,v,w)=>p>=0&&v>=0&&w>=0&&p<e&&v<a&&w<r&&f(p,v,w)!==null,x=i.attributes.position;for(let p=0;p<e;p++)for(let v=0;v<a;v++)for(let w=0;w<r;w++){const y=f(p,v,w);y!==null&&(U.set(y),m.forEach(([g,M,P],F)=>{if(!h(p+g,v+M,w+P))for(let C=F*6;C<F*6+6;C++)u.push(n+(p+.5+x.getX(C))*s,o+(v+.5+x.getY(C))*s,t+(w+.5+x.getZ(C))*s),c.push(g,M,P),d.push(U.r,U.g,U.b)}))}if(u.length){const p=new R;p.setAttribute("position",new k(u,3)),p.setAttribute("normal",new k(c,3)),p.setAttribute("color",new k(d,3)),this.parts.push(p)}return this}geometry(n,o){const t=Ue(this.parts)??new R;for(const e of this.parts)e.dispose();return this.parts=[],o&&t.attributes.position&&vt(t,o),n==null||n.add(t),t}mesh(n,o,t=!1,e=!0,a){const r=new q(this.geometry(o,a),n);return r.castShadow=t,r.receiveShadow=e,r}}function O(l,n,o,t,e,a,r,s,f){return new Y().compose(Re.set(l,n,o),ge.setFromEuler(Ge.set(r,s,f)),qe.set(t,e,a))}function qt(l,n,o,t){const e=new K(l,n,Math.max(1,o.length));return o.forEach((a,r)=>e.setMatrixAt(r,a)),t&&t.forEach((a,r)=>e.setColorAt(r,U.set(a))),e.count=o.length,e.receiveShadow=!0,e.computeBoundingSphere(),e}function Et(l,n,o,t=1,e=0,a=t){return O(l,n,o,t,a,t,0,e,0)}function Lt(l,n,o,t,e){const a=[0];let r=0,s=n;for(;r<e;)r>=l&&(s=Math.min(t,s*o)),r+=s,a.push(r);return[...a.slice(1).reverse().map(f=>-f),...a]}function Xt(l){const n=H(l),o=new Uint8Array(512),t=new Float32Array(256);for(let a=0;a<256;a++)o[a]=a,t[a]=n()*2-1;for(let a=255;a>0;a--){const r=Math.floor(n()*(a+1));[o[a],o[r]]=[o[r],o[a]]}for(let a=0;a<256;a++)o[a+256]=o[a];const e=(a,r)=>t[o[(a&255)+o[r&255]]];return(a,r)=>{const s=Math.floor(a),f=Math.floor(r),i=a-s,m=r-f,u=i*i*(3-2*i),c=m*m*(3-2*m),d=e(s,f)+(e(s+1,f)-e(s,f))*u,h=e(s,f+1)+(e(s+1,f+1)-e(s,f+1))*u;return d+(h-d)*c}}function Yt(l,n,o,t=4){let e=0,a=.5,r=1;for(let s=0;s<t;s++)e+=a*l(n*r,o*r),r*=2.03,a*=.5;return e}const Zt=(l,n,o)=>{const t=Math.max(0,Math.min(1,(o-l)/(n-l)));return t*t*(3-2*t)},Ht=(l,n,o)=>new I(l).lerp(new I(n),Math.max(0,Math.min(1,o)));function Ot(l,n="#f3f1ea",o=.9){const t=new st,e=new Ae().box(.12,.1,.42,n).box(.05,.04,.1,"#e8a33c",0,.02,-.25).geometry();t.add(new q(e,l));const a=[];for(const r of[-1,1]){const s=new Ae().box(o/2,.03,.22,n,r*o/4,.04,0).box(.12,.031,.16,"#3a3a3a",r*o*.46,.04,.02).geometry(),f=new q(s,l);t.add(f),a.push(f)}return{group:t,wings:a}}function yt(l,n){if(l==="savanna"){if(n==="winter")return[1.36,.79,.53];if(n!=="autumn")return[.88,1.28,.78]}else{if(n==="winter")return null;if(n==="autumn")return[2.57,.84,.43];if(n==="spring")return[.95,1.19,.88]}return[1,1,1]}function Kt(l,n,o,t,e,a,r,s,f,i=!1){var c;const m=(c=l.userData).scans??(c.scans=[]);let u=m.find(d=>d.key===n&&d.shadow===i);u||(u={key:n,shadow:i,matrices:[]},m.push(u)),u.matrices.push(new Y().makeRotationY(f).scale(new _(a,r,s)).setPosition(o,t,e).toArray())}function Qt(l,n){n.userData.scanFallback=!0,l.add(n)}async function Ee(l){const n=new Image,o=URL.createObjectURL(l);try{return n.src=o,await n.decode(),n}finally{URL.revokeObjectURL(o)}}function bt(l,n){l.customProgramCacheKey=()=>"scenic-scan-grain",l.onBeforeCompile=o=>{o.uniforms.uGrain={value:n.map},o.uniforms.uGrainNormal={value:n.normalMap},o.uniforms.uGrainMean={value:new _().fromArray(n.userData.scenic.mean)},o.fragmentShader=`
      uniform sampler2D uGrain, uGrainNormal;
      uniform vec3 uGrainMean;
    `+o.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      {
        vec3 world = cameraPosition - vViewPosition * mat3(viewMatrix);
        vec3 q = world * 0.397;
        vec3 up = normal * mat3(viewMatrix);
        vec3 w = pow(abs(up), vec3(4.0));
        w /= max(0.001, dot(w,vec3(1.0)));
        vec3 grains = w.x * texture2D(uGrain, q.zy).rgb
                    + w.y * texture2D(uGrain, q.xz).rgb
                    + w.z * texture2D(uGrain, q.xy).rgb;
        float nearRock = 1.0 - smoothstep(23.0, 77.0, length(vViewPosition));
        diffuseColor.rgb *= mix(vec3(1.0), clamp(grains / uGrainMean, 0.32, 1.94), 0.55 * nearRock);
        vec3 slope = vec3(0.0);
        slope.zy += w.x * (texture2D(uGrainNormal, q.zy).xy * 2.0 - 1.0);
        slope.xz += w.y * (texture2D(uGrainNormal, q.xz).xy * 2.0 - 1.0);
        slope.xy += w.z * (texture2D(uGrainNormal, q.xy).xy * 2.0 - 1.0);
        slope -= up * dot(up, slope);
        normal = normalize(normal + mat3(viewMatrix) * slope * (0.64 * nearRock));
      }`)}}async function Mt(l,n,o,t,e){const a=await new Response(o.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();if(t.aborted)return;const r=new DataView(a).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,r))),f=4+r,i=l.userData.scans,m=l.userData.leafTint,u=g=>!m&&["grass_medium_01","shrub_04"].includes(g);if(!i.every(g=>u(g.key)||s.some(M=>M.key===g.key)))throw new Error("扫描件与场地布局不一致");const c=new Map;for(const g of s)for(const M of[g.color,g.bump,g.opacity,g.tufts]){if(!M||c.has(M[0]))continue;const P=new Blob([new Uint8Array(a,f+M[0],M[1])],{type:"image/jpeg"});c.set(M[0],Ee(P))}const d=new Map,h=await Promise.all([...c.values()]);if(t.aborted)return;const x=(g,M)=>{let P=d.get(g[0]);return P||(P=n.add(new ye(h[[...c.keys()].indexOf(g[0])])),P.flipY=!1,M&&(P.colorSpace=le),P.anisotropy=4,P.needsUpdate=!0,d.set(g[0],P),P)},p=g=>new Uint16Array(a,f+g[0],g[1]/2),v=[],w=l.children.find(g=>{var M;return g instanceof q&&g.userData.scanFallback&&((M=g.material.userData.scenic)==null?void 0:M.kind)==="rock"});for(const g of s){const M=n.add(new R),P=p(g.pos),F=Float32Array.from(P,(A,T)=>g.lo[T%3]+g.size[T%3]*A/65535);M.setAttribute("position",new k(F,3)),M.setAttribute("normal",new se(new Int8Array(a,f+g.normal[0],g.normal[1]).slice(),3,!0)),M.setAttribute("uv",new se(p(g.uv).slice(),2,!0)),M.setIndex(new se(p(g.indices).slice(),1));const C=n.add(new Z({map:x(g.color,!0),normalMap:g.bump?x(g.bump,!1):null,normalScale:new ie(.81,.81),roughness:g.leaf?.72:.87,side:ee}));g.opacity&&(C.alphaMap=x(g.opacity,!1),C.alphaTest=g.key==="grass_medium_01"?.22:.3),C.color.fromArray(g.tint),g.leaf&&m&&C.color.multiply(new I().fromArray(m)),C.userData.scenic={kind:"scan"},C.userData.foliage=g.leaf,C.customProgramCacheKey=()=>"scenic-scan-"+Number(g.leaf)+Number(g.mask),g.bump&&w&&bt(C,w.material),g.leaf&&(C.onBeforeCompile=A=>{A.uniforms.uBreeze=oe,A.uniforms.uWindPower=ne,A.vertexShader=`uniform float uBreeze, uWindPower;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += sin(uBreeze * 1.42 + instanceMatrix[3].x + position.z * 6.0) * position.y * 0.005 * uWindPower;`),g.opacity&&(A.fragmentShader=A.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 diffuseColor.rgb /= max(0.43, diffuseColor.a);`)),A.fragmentShader=A.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.14,0.19,0.09);`)}),e(C);for(const A of i.filter(T=>T.key===g.key)){const T=new K(M,C,A.matrices.length),B=new Y;A.matrices.forEach((E,$)=>T.setMatrixAt($,B.fromArray(E))),T.receiveShadow=!0,T.castShadow=A.shadow,T.computeBoundingSphere(),v.push(T)}}const y=s[0].tufts;l.traverse(g=>{g.userData.scanFallback&&(g.visible=!1),y&&g instanceof q&&g.material.userData.tufts&&(g.material.userData.tufts.value=x(y,!1),g.material.userData.hasTufts.value=1)}),l.add(...v)}function J(l){var n;l==null||l.dome.dispose(),l==null||l.source.dispose(),(n=l==null?void 0:l.color)==null||n.dispose()}function de(l,n=!1){const o=new ye(l);return o.colorSpace=le,o.wrapS=ue,o.generateMipmaps=!1,o.flipY=n,o.minFilter=o.magFilter=Ne,o.needsUpdate=!0,o}function St(l,n,o,t,e,a,r){const s=new URLSearchParams(typeof location>"u"?"":location.search),f=s.get("scenicBake"),i=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,m=(s.get("scenicQuality")??(i?"compact":"full"))==="compact",u={state:"loading",scans:"off",format:0,width:0,enabled:f!=="off",mask:f==="mask",gain:a,pending:"",error:"",clock:t},c=Number(s.get("scenicGain"));c>0&&c<=4&&(u.gain=c);const d={clock:t};l.userData.bake=u,l.userData.photoLighting=d;const h=n.add(new Ie(null,1,1,ct));h.wrapS=ue,h.minFilter=h.magFilter=lt;let x="",p;const v=t.state.season;l.userData.leafTint=yt(o,v);let w=5;const y=new AbortController,{signal:g}=y;n.add({dispose(){y.abort(),J(d.current),J(d.next),d.current=d.next=void 0}});const M="./scenic/",P=async(b,S)=>{const z=M+o+"/"+b+"?v="+encodeURIComponent(S),D=await fetch(z,{signal:g});if(!D.ok)throw new Error(b+" "+D.status);return D},F=async(b,S,z,D)=>{const W=await Ee(await(await P(b,S)).blob());if(W.width!==z||W.height!==D)throw new Error(b+" 尺寸错误");return W},C=(b,S)=>{const z=b==null?void 0:b[S];return(z==null?void 0:z.format)===w&&z.photoVersion===b.photo.version&&b.photo.layout===p.layout&&e.every((D,W)=>D===z.probe[W])};let A;const T=async b=>{const S=p.weather[b],z=S.photo,D=w===4?"v4-"+b+"-":"v5-"+v+"-"+b+"-",W=z.prefix??D,N=z.textureVersion??z.version,G=A&&S[A];if(A&&!C(S,A))throw new Error(b+" 缺少同一档位的条带");const V=G&&m&&G.compact?G.compact:G;if(V&&x&&x!==V.depth)throw new Error("天气之间距离图不匹配");const Xe=async()=>{if(!V||x)return;const He=await P(V.depth,p.layout),Me=await new Response(He.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),ae=V.width/2;if(Me.byteLength!==ae*ae)throw new Error("距离图尺寸错误");g.aborted||(h.image={data:new Uint8Array(Me),width:ae,height:ae},h.needsUpdate=!0,x=V.depth)},[Ye,Ze,be]=await Promise.all([F(W+"dome.jpg",N,4096,1280),F(W+"env.jpg",N,1024,512),V?F(D+A+(V===G?"":"-compact")+".jpg",V.version,V.width/2,V.width/2):void 0,Xe()]);return g.throwIfAborted(),{sky:b,dome:de(Ye),source:de(Ze,!0),color:be&&de(be),width:(V==null?void 0:V.width)??0,range:(G==null?void 0:G.range)??1,skyRange:z.skyRange,envRange:z.envRange,lighting:ut(o,b,v)}};let B=0;const E=b=>{J(d.current),d.current=b,u.state=A??"photo",u.width=b.width,u.format=w,u.error="",console.info("[风景]",o,v,b.sky,u.state,u.width,"v"+w)},$=async b=>{u.pending=b;try{let S;try{S=await T(b)}catch(z){if(d.current||!A||g.aborted)throw z;console.warn("[风景] 全景条带未就绪，使用实拍环境",z),A=void 0,S=await T(b)}if(g.aborted)return J(S);b===t.state.from?E(S):b===t.state.to?d.next=S:J(S),B=0,u.error=""}catch(S){if(g.aborted)return;d.current||(u.state="error"),u.error=String(S),B=12,console.warn("[风景] 暂缓天气切换",S)}finally{u.pending=""}},Q=async()=>{var W;const b=await fetch(M+"seasons.json",{signal:g,cache:"no-cache"});if(!b.ok)throw new Error("清单 "+b.status);const S=(W=(await b.json())[o])==null?void 0:W[v];if(g.aborted)return;if(!(S!=null&&S.weather))throw new Error("缺少季节包 "+v);p=S;const z=p.weather[t.state.from];f!=="off"&&p.legacy&&!C(z,"final")&&!C(z,"preview")&&(p=p.legacy,w=4),u.scans="loading",P(p.scans.file??"v4-near.bin",p.scans.version).then(N=>Mt(l,n,N,g,r)).then(()=>{g.aborted||(u.scans="ready")}).catch(N=>{g.aborted||(u.scans="error",console.warn("[风景] 保留代理网格",N))});const D=p.weather[t.state.from];f!=="off"&&(f!=="preview"&&C(D,"final")?A="final":C(D,"preview")&&(A="preview")),await $(t.state.from)};return typeof Image<"u"&&s.get("scenicPhoto")!=="off"?d.arrival=Q().catch(b=>{g.aborted||(u.state="error",u.error=String(b),console.warn("[风景] 使用实时光照",b))}):u.state="live",{update:b=>{var W,N;B-=b;const S=t.state,z=()=>{d.next&&S.from===d.next.sky&&(E(d.next),d.next=void 0)};z(),d.next&&(d.next.sky!==S.to||!t.preload)&&(J(d.next),d.next=void 0);const D=((W=d.current)==null?void 0:W.sky)===S.from;p&&!u.pending&&B<=0&&(D?t.preload&&!d.next&&$(S.to):$(S.from)),t.advance(b,D&&((N=d.next)==null?void 0:N.sky)===S.to,D),z()},control:u,light:d,depth:h}}function _t(l,n,o,t=!1){const e=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,a=o==="alps",r={drops:{value:0},seconds:{value:0},drift:{value:0}};function s(m,u){const c=n.add(new ft),d=H(7982),h=new Float32Array(m*4);for(let v=0;v<h.length;v++)h[v]=d();c.instanceCount=m,c.setAttribute("seed",new mt(h,4)),c.setAttribute("position",new k([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]);const x=n.add(new ce({uniforms:r,transparent:!0,side:ee,depthWrite:!1,vertexShader:`
        attribute vec4 seed;
        varying vec2 xy;
        varying float opacity, age;
        uniform float drops, seconds, drift;
        void main() {
          xy = position.xy;
          opacity = drops;
          age = 0.0;
          ${t?`
            // 雪片绕气流缓慢翻转。速度由粒径决定，临近镜头、触地、回卷前后逐渐淡出。
            vec3 box = vec3(33.0,23.0,33.0);
            float phase = seed.x*87.1 + seconds*(0.83 + seed.y*1.12);
            vec3 travel = vec3(drift + sin(phase)*0.29, -seconds*(0.78+seed.w*0.95), -seconds*0.19 + 0.38*cos(phase*0.78));
            vec3 delta = mod(seed.xyz*box + travel - cameraPosition, box) - box*0.5;
            vec3 pos = cameraPosition + delta;
            float d = length(delta);
            vec4 view = viewMatrix * vec4(pos,1.0);
            float flake = 0.012 + 0.021*seed.w + d*0.00062;
            float spin = phase*1.37;
            xy.y *= 1.15 + 0.42*sin(phase);
            view.xy += mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*position.xy*flake;
            opacity *= (0.39+seed.w*0.38) * smoothstep(0.91,2.7,d) * (1.0-smoothstep(8.0,15.9,d));
            opacity *= smoothstep(0.015,0.33,pos.y) * (1.0-smoothstep(9.5,11.45,abs(delta.y)));
          `:u?`
            // 每次命中换一个落点。只在球场或有铺装的平台范围内生成水圈。
            float phase = seconds * (1.3 + seed.w * 1.2) + seed.z;
            age = fract(phase);
            vec2 r = fract(seed.xy + floor(phase) * vec2(0.697,0.353));
            vec2 p = r * vec2(18.21,36.45) - vec2(9.105,18.225);
            ${o==="cliff"?"if (seed.w < 0.56) p = r * vec2(37.9,65.7) - vec2(12.2,22.2);":""}
            bool court = abs(p.x) < 9.145 && abs(p.y) < 18.285;
            float y = court ? (abs(p.x)<5.5 && abs(p.y)<11.9 ? 0.029 : 0.016) : 0.011;
            vec3 point = vec3(p.x, y, p.y);
            point.xz += xy * (0.038 + 0.116 * age);
            point.y += (xy.y+1.0)*0.038 * (1.0-smoothstep(0.05,0.39,age));
            vec4 view = modelViewMatrix * vec4(point,1.0);
            opacity *= (1.0 - smoothstep(23.0,54.0,length(view.xyz))) * 0.55;
          `:`
            vec3 box = vec3(35.0,24.0,35.0);
            vec3 velocity = vec3(2.7 + 1.7 * drops, -10.9 - seed.w*5.4, -1.4);
            vec3 travel = vec3(drift, seconds*velocity.y, seconds*velocity.z);
            vec3 delta = mod(seed.xyz * box + travel - cameraPosition, box) - box*0.5;
            vec3 pos = cameraPosition + delta;
            float d = length(delta);
            opacity *= smoothstep(0.85,3.0,d) * (1.0 - smoothstep(11.0,17.3,d)) * smoothstep(0.0,0.19,pos.y);
            opacity *= ${a?"0.145":"0.205"} * (0.53 + seed.w);
            vec4 view = viewMatrix * vec4(pos + xy.y * velocity * ${a?"0.008":"0.014"},1.0);
            vec2 axis = (mat3(viewMatrix) * velocity).xy;
            view.xy += xy.x * (0.0044 + d * 0.00044) * vec2(-axis.y,axis.x) / max(length(axis),0.001);
          `}
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        varying vec2 xy;
        varying float opacity, age;
        void main() {
          ${t?`
            float r = length(xy) + 0.076 * cos(6.0*atan(xy.y,xy.x+0.0001));
            float a = 1.0-smoothstep(0.14,0.96,r);
          `:u?`
            float r = length(xy);
            float ring = 1.0 - smoothstep(0.032, 0.14+fwidth(r), abs(r-0.7));
            float spray = (1.0 - smoothstep(0.08,0.2,abs(r-0.42))) * max(0.0,cos(atan(xy.y,xy.x)*5.0));
            float a = (ring+spray) * (1.0-age)*(1.0-age);
          `:"float a = (1.0-abs(xy.x)) * (1.0-xy.y*xy.y);"}
          gl_FragColor = vec4(vec3(0.78,0.89,1.0), a * opacity);
        }`}));x.forceSinglePass=!0;const p=new q(c,x);return p.frustumCulled=!1,p.renderOrder=4,p.visible=!1,l.add(p),p}const f=s(t?e?2050:4320:e?1460:3150,!1),i=t?null:s(e?338:790,!0);return(m,u)=>{r.drops.value=u,r.seconds.value+=m,r.drift.value+=m*(t?.59+.34*Math.sin(r.seconds.value*.49):2.7+1.7*u),f.visible=u>.002,i&&(i.visible=f.visible)}}const pe=[0,3,0],Ce={cliff:1,alps:1,savanna:1},Le=`
  uniform sampler2D scenicColor, scenicDepth, scenicDome, nextDome, nextColor;
  uniform float skyBlend, rainAmount, eveningAmount, lightning;
  uniform vec3 scenicOrigin;
  uniform float scenicStrength, scenicGain, scenicDebug, scenicV2, scenicPhoto, scenicSkyGain;
  uniform vec2 scenicCut;

  vec2 scenicUV(vec3 v) {
    return vec2(0.5 + atan(v.x, -v.z) * 0.159154943, 0.5 - asin(clamp(v.y, -1.0, 1.0)) * 0.318309886 * (1.0 + scenicV2));
  }

  vec3 skyColor(vec3 v) {
    vec2 p = vec2(0.5 + atan(v.x, -v.z) * 0.159154943, 1.0 - asin(clamp(v.y, 0.0, 1.0)) * 0.636619772);
    if (scenicPhoto > 0.5) p.y = (1.57079633 - asin(clamp(v.y, -1.0, 1.0))) * 0.509295818;
    vec3 sky = textureLod(scenicDome, p, 0.0).rgb;
    if (skyBlend > 0.0) sky = mix(sky, textureLod(nextDome, p, 0.0).rgb, skyBlend);
    return sky * scenicSkyGain * (1.0 + lightning * vec3(0.36,0.48,0.69));
  }

  float scenicMeters(float d) {
    return 32.0 * exp2(d * (255.0 * 8.0 / 254.0));
  }

  // 第二版把长条左右两半上下存放。逐个映射四个相邻像素，正前方和背后都能跨缝取样。
  ivec2 scenicSize() {
    ivec2 sz = textureSize(scenicDepth, 0);
    return scenicV2 > 0.5 ? ivec2(sz.x * 2, sz.y / 2) : sz;
  }
  ivec2 addressAt(ivec2 st, ivec2 sz) {
    st.x = (st.x + sz.x) % sz.x;
    if (scenicV2 > 0.5 && st.x >= sz.x / 2) st += ivec2(-sz.x / 2, sz.y);
    return st;
  }
  float depthAt(vec2 uv, bool skyline) {
    ivec2 sz = scenicSize();
    ivec2 p = ivec2(floor(uv * vec2(sz)));
    p.y = skyline ? 0 : clamp(p.y, 1, sz.y - 1);
    return texelFetch(scenicDepth, addressAt(p, sz), 0).r;
  }

  // 近处仍然逐个比对深度。中远处允许烘焙专有的树、雪檐和房屋装饰遮住后面的代理面。
  // 天空按眼睛的方向读，不能把近处树冠复制到另一座山上。
  vec4 scenicSample(vec2 uv, float dist, vec3 ray, bool backdrop, out float prior) {
    ivec2 sz = scenicSize();
    vec2 p = uv * vec2(sz) - 0.5;
    ivec2 ij = ivec2(floor(p));
    vec2 f = fract(p);
    float trust = scenicV2 * smoothstep(144.0, 244.0, dist);
    vec4 accum = vec4(0.0);
    float air = 0.0;
    prior = 0.0;
    for (int y = 0; y < 2; ++y) {
      for (int x = 0; x < 2; ++x) {
        ivec2 st = ij + ivec2(x, y);
        st.y = clamp(st.y, 1, sz.y - 1);
        st = addressAt(st, sz);
        float raw = texelFetch(scenicDepth, st, 0).r;
        float meters = scenicMeters(raw);
        float error = abs(dist - meters) / (1.0 + 0.024 * dist);
        float w = (x == 0 ? 1.0 - f.x : f.x) * (y == 0 ? 1.0 - f.y : f.y);
        float farMask = smoothstep(116.0, 172.0, meters);
        if (raw > 0.999) {
          // 地平线以下没有命中物体常常是近裁面截掉的谷底，不能补成天空。
          if (!backdrop) air += w * trust * (1.0 - smoothstep(0.497, 0.505, uv.y));
        } else {
          float strict = 1.0 - smoothstep(0.72, 2.2, error);
          w *= backdrop ? farMask : max(strict, trust * farMask);
          // 在远地形前露出的近树和岩石不能按背后地形的距离淡掉。
          prior += w * (1.0 - smoothstep(scenicCut.x, scenicCut.y, meters));
          vec3 pixel = texelFetch(scenicColor, st, 0).rgb;
          if (skyBlend > 0.0) pixel = mix(pixel, texelFetch(nextColor, st, 0).rgb, skyBlend);
          accum += vec4(pixel, 1.0) * w;
        }
      }
    }
    vec3 rgb = accum.rgb * scenicGain;
    if (air > 0.0) rgb += skyColor(ray) * air;
    float coverage = accum.a + air;
    prior /= max(coverage, 0.0001);
    float strip = 1.0 - smoothstep(0.47, 0.499, abs(uv.y - 0.5));
    return vec4(rgb / max(coverage, 0.0001), smoothstep(0.055, 0.86, coverage) * strip);
  }
`,ke=`
  // 水面按反射线修正取样方向。第二版的空气透视已根据实际反射物的距离计算。
  vec3 mirror = reflect(-normalize(vViewPosition), normal) * mat3(viewMatrix);
  if (mirror.y > 0.0) {
    vec3 mirrored = skyColor(mirror);
    float reflectionWeight = scenicPhoto;
    if (presence > 0.0) {
      float first = scenicMeters(depthAt(scenicUV(mirror), false));
      vec2 mirrorUV = scenicUV(normalize(toSurface + mirror * max(first, 200.0)));
      float raw = depthAt(mirrorUV, false);
      float meters = scenicMeters(raw);
      float prior;
      vec4 sampleRay = scenicSample(mirrorUV, meters, mirror, false, prior);
      if (scenicV2 > 0.5) {
        // 湖畔用带深度的林缘，远雪峰用完整分辨率的照片。即使还没有烘焙也能看到倒影。
        mirrored = mix(mirrored, sampleRay.rgb, sampleRay.a * mix(1.0, prior * presence, scenicPhoto));
        reflectionWeight = max(reflectionWeight, presence);
      } else if (raw < 0.999) {
        mirrored = sampleRay.rgb;
        #if defined(USE_FOG) && defined(FOG_EXP2)
          mirrored = mix(mirrored, fogColor, 1.0 - exp(-pow(meters * fogDensity, 2.0)));
        #endif
        reflectionWeight = presence;
      }
    }
    float fresnel = 0.13 + 0.77 * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 5.0);
    amount = fresnel * (1.0 - foamMask) * reflectionWeight;
    projected = mirrored + reflectedLight.directSpecular;
  }
`;function De(l,n,o,t){const e=l.onBeforeCompile,a=l.customProgramCacheKey(),r=l.userData.scenic.kind,s=r==="water"&&o==="cliff",f=r==="water"&&o==="savanna",i=r==="water"&&!s,m=t==="winter"?"vec3(0.104,0.063,0.029)":t==="autumn"?"vec3(0.032,0.083,0.074)":"vec3(0.025,0.107,0.095)",u=s?"(0.43 + 0.32 * smoothstep(135.0, 495.0, radius)) * (1.0 - foamMask)":r==="leaf"?"0.82":"1.0";l.customProgramCacheKey=()=>a+"-project5-"+t+"-"+o+"-"+r+"-"+u,l.onBeforeCompile=(c,d)=>{if(e.call(l,c,d),Object.assign(c.uniforms,n),o==="alps"&&t==="winter"&&["wood","stone","leaf","rock","scan"].includes(r)&&(c.fragmentShader=c.fragmentShader.replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        vec3 snowP = cameraPosition - vViewPosition * mat3(viewMatrix) - scenicOrigin;
        vec3 slopeN = normalize(cross(dFdx(snowP),dFdy(snowP)));
        float scallop = sin(dot(snowP,vec3(4.13,2.8,6.4))) + 0.55*cos(snowP.x*15.0+snowP.y*13.0);
        float cap = ${r==="leaf"?`smoothstep(0.23,0.92,0.32 + 0.35*scallop + 0.37*abs(slopeN.y)
          + 0.26*sin(snowP.y*8.0+snowP.z)) * 0.92`:"smoothstep(0.41,0.78,slopeN.y+0.12*scallop)"};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75,0.81,0.86)*(0.93+0.052*scallop), cap);
        roughnessFactor = mix(roughnessFactor,0.86,cap);`)),["ground","flag","stone","tile","wood","rock","scan","soil"].includes(r)&&!l.userData.foliage){const h=r==="flag";c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec3 wp = cameraPosition - vViewPosition * mat3(viewMatrix);
        float puddle = 0.5 + 0.23*sin(wp.x*0.87+wp.z*1.32) + 0.2*sin(wp.z*2.1+sin(wp.x*3.7));
        float wetFilm = rainAmount * (0.75 + 0.25 * puddle);
        diffuseColor.rgb *= 1.0 - wetFilm * ${h?"0.36":"0.235"};
        roughnessFactor = mix(roughnessFactor, ${h?"0.095":"0.38"},wetFilm);`)}r==="window"&&(c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(2.65,1.19,0.34) * eveningAmount;`)),f&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight,vec3(0.22,0.31,0.26));
#include <opaque_fragment>`)),c.fragmentShader=Le+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye = cameraPosition - scenicOrigin;
      vec3 toSurface = eye - vViewPosition * mat3(viewMatrix);
      float radius = length(toSurface);
      float presence = scenicStrength * (1.0 - smoothstep(52.0, 145.0, length(eye)));
      float amount = 0.0;
      vec3 projected = vec3(0.0);
      float foreground = 0.0;
      if (presence > 0.0${i?" || scenicPhoto > 0.5":""}) {
        ${i?f?ke.replace("projected = mirrored + reflectedLight.directSpecular;",`
            // 浅水被泥沙染色，高亮天空只保留有限反射，避免整片水塘变成白色圆盘。
            float shore = smoothstep(0.0,0.9,vFoam);
            vec3 sediment = mix(${m},vec3(0.142,0.097,0.042),shore);
            projected = sediment + min(mirrored * vec3(0.31,0.43,0.39),vec3(0.37)) * (0.24 + fresnel*0.49)
              + min(reflectedLight.directSpecular,vec3(0.075));
            amount = 0.88 * reflectionWeight;`):ke:`
          if (radius > 64.0) {
            vec3 ray = normalize(toSurface - eye);
            vec4 baked = scenicSample(scenicUV(toSurface / radius), radius, ray, false, foreground);
            amount = presence * smoothstep(64.0, 108.0, radius) * baked.a * ${u};
            projected = baked.rgb${s?" + reflectedLight.directSpecular":""};
          }
        `}
      }
      if (scenicV2 < 0.5) outgoingLight = mix(outgoingLight, projected, amount);
      #include <opaque_fragment>`).replace("#include <fog_fragment>",`
      #include <fog_fragment>
      // 第二版已按离线几何的真实距离加过空气透视，不能再按代理地形的深度重复加雾。
      if (scenicV2 > 0.5) gl_FragColor.rgb = mix(gl_FragColor.rgb, projected, amount);
      // 中景随几何产生视差，最远一层按视线直接读照片。飞行俯视时保留脚下的真实网格。
      float photoMix = 0.0;
      if (scenicPhoto > 0.5 && radius > scenicCut.x) {
        vec3 viewRay = normalize(toSurface - eye);
        photoMix = smoothstep(scenicCut.x, scenicCut.y, radius)
          * smoothstep(${s?"-0.064, -0.027":"-0.19, -0.043"}, viewRay.y);
        photoMix *= 1.0 - amount * foreground;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, skyColor(viewRay), photoMix);
      }
      if (scenicDebug > 0.5) gl_FragColor.rgb = mix(mix(vec3(0.055,0.025,0.015), vec3(0.02,1.1,0.37), amount), vec3(0.08,0.27,0.85), photoMix);
    `)}}function Pt(l,n,o){const t=n.add(new ce({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = vec3(position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0) * mat3(viewMatrix);
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }`,fragmentShader:Le+`
      varying vec3 vDirection;
      void main() {
        vec3 eye = cameraPosition - scenicOrigin;
        vec3 ray = normalize(vDirection);
        float presence = scenicStrength * (1.0 - smoothstep(52.0, 145.0, length(eye)));
        vec3 c = skyColor(ray);
        float protrusion = 0.0;
        if (presence > 0.0 && ray.y > -0.07 && ray.y < 0.71) {
          float r = scenicMeters(depthAt(scenicUV(ray), true));
          vec2 uv = scenicUV(normalize(eye + ray * r));
          r = scenicMeters(depthAt(uv, true));
          float prior;
          vec4 edge = scenicSample(scenicUV(normalize(eye + ray * r)), r, ray, true, prior);
          protrusion = edge.a * mix(1.0, prior * presence, scenicPhoto);
          c = mix(c, edge.rgb, protrusion);
        }
        if (scenicDebug > 0.5) c = mix(vec3(0.085, 0.16, 0.28), vec3(0.02,1.1,0.37), protrusion);
        gl_FragColor = vec4(c, max(presence, scenicPhoto));
      }`})),e=new q(n.add(new Te(2,2)),t);return e.frustumCulled=!1,e.renderOrder=-2,e.visible=!1,l.add(e),e}function Jt(l,n,o,t){const e=new _(...pe),a=new dt(o,t),{update:r,control:s,light:f,depth:i}=St(l,n,o,a,pe,Ce[o],w=>De(w,c,o,a.state.season)),m=()=>({value:null}),u={cliff:[640,1370],alps:[255,431],savanna:[259,532]},c={scenicOrigin:{value:e},scenicColor:m(),scenicDepth:{value:i},scenicDome:m(),nextDome:m(),nextColor:m(),skyBlend:{value:0},rainAmount:{value:0},eveningAmount:{value:0},lightning:{value:0},scenicStrength:{value:0},scenicGain:{value:Ce[o]},scenicDebug:{value:0},scenicV2:{value:1},scenicPhoto:{value:0},scenicSkyGain:{value:1},scenicCut:{value:u[o]}},d=new Set,h=[];l.traverse(w=>{w instanceof q&&(w.material instanceof Z&&w.material.userData.scenic&&d.add(w.material),w.material instanceof ce&&w.material.uniforms.uBakedSky&&h.push(w))});for(const w of d)De(w,c,o,a.state.season);const x=Pt(l,n,c),p=_t(l,n,o,a.snowy);let v=0;return w=>{l.localToWorld(e.set(...pe)),r(w);const{current:y,next:g}=f,M=c;y!=null&&y.color&&(v=Math.min(1,v+w/.75)),M.scenicStrength.value=s.enabled?v*v*(3-2*v):0,M.scenicDebug.value=s.mask?1:0,M.scenicGain.value=s.gain*((y==null?void 0:y.range)??1),M.scenicSkyGain.value=(y==null?void 0:y.skyRange)??1,M.scenicPhoto.value=y?1:0,M.scenicColor.value=(y==null?void 0:y.color)??null,M.scenicDome.value=(y==null?void 0:y.dome)??null,M.nextDome.value=(g==null?void 0:g.dome)??M.scenicDome.value,M.nextColor.value=(g==null?void 0:g.color)??M.scenicColor.value,M.skyBlend.value=g?a.mix:0,M.rainAmount.value=a.wet,M.eveningAmount.value=a.dusk,M.lightning.value=a.flash,p(w,a.rain),x.visible=!!y;for(const P of h)P.visible=!y}}const re={pine_bark:[.139,.089,.054],fever_tree_bark:[.083,.089,.042],worn_rock_natural_01:[.397,.276,.145],grey_stone_path:[.117,.098,.077],clay_roof_tiles_02:[.311,.086,.027],painted_plaster_wall:[.407,.366,.351],aerial_grass_rock:[.171,.123,.028],snow_02:[.379,.379,.389],rock_01:[.184,.15,.113],weathered_brown_planks:[.121,.075,.045],withered_grass:[.426,.304,.202],red_laterite_soil_stones:[.132,.05,.028],rock_boulder_dry:[.4,.339,.272],terlenka:[.56,.428,.318]},eo={snow:2,stucco:3,tile:3.6,wood:2.4,stone:1.5,flag:3.2,canvas:.9,rock:4,soil:3},he={cliff:"worn_rock_natural_01",alps:"rock_01",savanna:"rock_boulder_dry"};function Fe(l,n){const[o,t,e]=re[l],a=.23*o+.7*t+.07*e,r=s=>n/(.87*s+.13*a);return new I(r(o),r(t),r(e))}class to{constructor(n,o){j(this,"progress",{pending:0,failed:0});j(this,"cache",new Map);j(this,"photos",new Map);this.trash=n,this.id=o}load(n,o){const t=Ve(1);t.fillStyle=o?"#8080ff":new I().fromArray(re[n]).getStyle(),t.fillRect(0,0,1,1);const e=this.trash.add(new ye(t.canvas));if(e.name=n+(o?"_nor":"_diff"),e.colorSpace=o?Be:le,e.wrapS=e.wrapT=ue,e.anisotropy=o?4:8,e.needsUpdate=!0,typeof Image<"u"){this.progress.pending++;const a=new Image;a.decoding="async",a.onload=()=>{this.progress.pending--,e.dispose(),e.image=a,e.needsUpdate=!0},a.onerror=()=>{this.progress.pending--,this.progress.failed++,console.warn("[风景] 贴图读取失败",e.name)},a.src="./scenic/tex/"+e.name+".jpg",this.trash.add({dispose(){a.onload=a.onerror=null,a.complete||a.removeAttribute("src")}})}return e}pair(n){let o=this.photos.get(n);return o||(o={color:this.load(n,!1),normal:this.load(n,!0)},this.photos.set(n,o)),o}get(n){const o=this.cache.get(n);if(o)return o;const t=this.trash.add(new Z({vertexColors:n!=="bark",roughness:.84}));if(this.cache.set(n,t),n==="gloss")return t.roughness=.26,t.metalness=.05,t;if(n==="plain")return t.userData.scenic={kind:n},t;const e={stucco:["painted_plaster_wall",.82,.56,.91],tile:["clay_roof_tiles_02",.8,1.05,.72],wood:["weathered_brown_planks",.91,.85,.79],ice:["snow_02",1,.23,.24],snow:["snow_02",1,.62,.9],stone:[he[this.id],.84,.74,.86],flag:["grey_stone_path",.69,.96,.86],canvas:["terlenka",.9,.55,.93],rock:[he[this.id],.92,.96,.86],bark:[this.id==="savanna"?"fever_tree_bark":"pine_bark",1,1.15,.94],soil:["red_laterite_soil_stones",.96,.93,.92]},[a,r,s,f]=e[n],i=this.pair(a);return t.map=i.color,t.normalMap=i.normal,t.normalScale=new ie(s,s),t.roughness=f,n!=="bark"&&t.color.copy(Fe(a,r)),t.userData.scenic={kind:n,photo:a,strength:s,mean:re[a]},t.onBeforeCompile=m=>{if(n==="flag"&&(m.vertexShader=`varying vec2 vPaving;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vPaving = uv;`),m.fragmentShader=`varying vec2 vPaving;
`+m.fragmentShader.replace("#include <map_fragment>",`
          vec2 stoneUv = vPaving + 0.13 * sin( vPaving.yx * 1.4 + 1.7 * sin(vPaving * 0.87) );
          diffuseColor *= texture2D( map, stoneUv );`).replace("#include <normal_fragment_maps>",`
          vec3 stoneN = texture2D( normalMap, stoneUv ).xyz * 2.0 - 1.0;
          normal = normalize( tbn * vec3(stoneN.xy * normalScale, stoneN.z) );`)),m.uniforms.uMean={value:new I().fromArray(re[a])},m.fragmentShader=`uniform vec3 uMean;
`+m.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 coarse = texture2D( map, vMapUv.yx * vec2(0.153, -0.153) + 0.317, 2.0 ).rgb / uMean;
        diffuseColor.rgb *= mix( vec3(1.0), clamp(coarse, 0.52, 1.55), 0.24 );
        diffuseColor.rgb = min(diffuseColor.rgb, vec3(0.96));`),n==="ice"&&(m.fragmentShader=m.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec2 p = vMapUv * 34.0;
          float ridge = p.x + p.y*0.53 + sin(p.y*1.4)*0.3 + 0.15*coarse.g;
          float edge = min(abs(fract(ridge*0.29)-0.5),abs(fract(0.17*p.y-0.1*ridge)-0.5));
          float hairline = 1.0-smoothstep(0.001,0.005+fwidth(edge),edge);
          float frost = smoothstep(1.04,1.29,coarse.g + 0.12*sin(p.y*2.7+sin(p.x)));
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(0.77,0.84,0.88),max(frost*0.87,hairline*0.36));
          roughnessFactor = mix(0.215,0.87,frost);`)),n==="rock"&&this.id!=="alps"){const u=this.id==="savanna";m.vertexShader=`varying vec3 vStrata;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStrata = position;`),m.fragmentShader=`varying vec3 vStrata;
`+m.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 bed = vStrata * vec3(0.23, ${u?"0.37":"0.83"}, 0.29);
          float warp = 0.18 * sin(bed.x + 1.4 * bed.z) + 0.075 * sin(dot(bed,vec3(4.22,1.27,3.32)));
          float plane = bed.y + 0.33 * bed.x - 0.2 * bed.z + warp;
          float joint = bed.x * 0.57 - bed.z * 0.84 + 0.089 * bed.y + 0.24 * warp;
          float gap = min(abs(fract(plane) - 0.5), abs(fract(joint) - 0.5) * 1.48);
          float aa = min(0.21, fwidth(gap));
          float fault = (1.0 - smoothstep(0.009, 0.029 + aa, gap)) / (1.0 + 27.0 * aa);
          float patina = clamp(0.64 + 0.29 * sin(dot(bed, vec3(1.1, 0.73, 1.23))) - 0.22 * coarse.r, 0.0, 1.0);
          diffuseColor.rgb *= 1.0 - fault * (0.25 + 0.71 * patina);
          diffuseColor.rgb *= mix(vec3(1.0), ${u?"vec3(0.61,0.79,0.48)":"vec3(0.92,0.83,0.69)"}, smoothstep(0.48,0.73,patina));`)}},t.customProgramCacheKey=()=>n==="flag"?"scenic-paving":n==="rock"?"scenic-rock-"+this.id:"scenic-photo",t}ground(n){const o=[],t=(r,s,f)=>o.push({photo:r,channel:s,scale:f,gain:Fe(r,.97).toArray()});t(this.id==="savanna"?"withered_grass":"aerial_grass_rock","x",n.grass),t(he[this.id],"y",n.rock),this.id==="alps"&&t("snow_02","z",n.snow),this.id==="savanna"&&t("red_laterite_soil_stones","w",n.sand);const e=o.map(r=>this.pair(r.photo)),a=this.trash.add(new Z({vertexColors:!0,roughness:.94}));return a.userData.scenic={kind:"ground",layers:o},a.onBeforeCompile=r=>{const s=`varying vec4 vSplat; varying vec3 vSoilPos; varying vec3 vSoilN;
`;let f="",i="";o.forEach(({channel:m,gain:u,scale:c},d)=>{const h="photo"+m,x="surface"+m,p="tint"+m,v="scale"+m;f+=`uniform sampler2D ${h}, ${x}; uniform vec3 ${p}; uniform float ${v};
`,r.uniforms[h]={value:e[d].color},r.uniforms[x]={value:e[d].normal},r.uniforms[p]={value:new I().fromArray(u)},r.uniforms[v]={value:c};const w=m==="y"?["zy","xz","xy"]:["xz"];for(const y of w){const g=w.length>1?" * bw."+{zy:"x",xz:"y",xy:"z"}[y]:"";i+=`{
            vec2 q = vSoilPos.${y} * ${v};
            float w = vSplat.${m}${g};
            vec3 detail = texture2D( ${h}, q ).rgb * ${p};
            vec2 mq = mat2(0.121, -0.076, 0.076, 0.121) * q;
            vec3 macro = texture2D( ${h}, mq + 0.125 * sin(mq.yx * 2.4) + 0.31 ).rgb * ${p};
            surfaceColor += w * mix(vec3(1.0), detail, texWeight) * mix(vec3(1.0), clamp(macro, 0.45, 1.75), 0.35 * texWeight);
            slope.${y} += w * ( texture2D(${x}, q).xy * 2.0 - 1.0 );
          }
`}}),r.vertexShader=`attribute vec4 splat;
`+s+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSplat = splat; vSoilPos = position; vSoilN = normal;`),r.fragmentShader=s+f+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 soilN = normalize(vSoilN);
          vec3 bw = pow(abs(soilN), vec3(4.0));
          bw /= max(dot(bw, vec3(1.0)), 0.001);
          vec3 surfaceColor = vec3(0.0);
          vec3 slope = vec3(0.0);
          // 航拍草地与山石的规则频率在远山上会叠成排线，让远处的棱线和雪线接管明暗。
          float texWeight = 1.0 - 0.9 * smoothstep(230.0, 930.0, length(vViewPosition));
          ${i}
          diffuseColor.rgb = min(diffuseColor.rgb * surfaceColor, vec3(0.97));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 0.66, vSplat.z);`).replace("#include <normal_fragment_maps>",`
          slope -= soilN * dot(slope, soilN);
          normal = normalize(mat3(viewMatrix) * (soilN + slope * (0.85 * texWeight)));`)},a.customProgramCacheKey=()=>"scenic-ground-"+this.id,a}}export{Ae as P,to as S,Gt as T,eo as U,Lt as a,Nt as b,Ft as c,$t as d,jt as e,Yt as f,Ct as g,Ht as h,qt as i,Qt as j,Ot as k,Rt as l,kt as m,Xt as n,Tt as o,Vt as p,Jt as q,Ut as r,Kt as s,Bt as t,It as u,Zt as v,Dt as w,Et as x,Wt as y};

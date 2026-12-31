import{$ as _,$t as O,A as ut,An as U,B as i,Bn as a,C as o,Ct as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,Gn as h,H as g,Hn as e,I as v,In as y,J as b,K as x,L as S,Ln as C,M as w,Mn as T,N as E,Nn as D,O as t,On as k,P as A,Pn as j,Q as M,R as N,Rn as P,S as F,Sn as ee,St as te,T as I,Tn as ne,Un as re,V as ie,Vn as ae,W as L,Wn as R,X as oe,Y as z,Z as se,_ as ce,_n as le,a as ue,an as de,at as B,bn as fe,c as pe,ct as me,d as V,dn as he,dt as ge,en as _e,et,f as tt,fn as nt,ft as rt,g as it,gn as at,gt as ot,h as st,hn as ct,ht as lt,i as n,in as dt,it as ft,j as pt,jn as mt,k as ht,kn as H,l as gt,lt as _t,mt as en,n as r,nn as tn,nt as nn,o as rn,ot as an,p as W,pn as on,pt as sn,q as cn,r as G,rn as ln,rt as K,s as q,st as J,t as Y,tn as un,tt as dn,u as fn,un as pn,ut as mn,v as X,vn as hn,vt as gn,w as _n,wn as er,x as tr,y as nr,yn as rr,z as ir,zn as ar}from"./chunks-Dqwty0xV.js";import{a as or,c as sr,i as cr,n as lr,o as ur,r as dr,s as fr,t as pr}from"./index-DIJ1CxW5.js";function mr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hr(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},gr=class extends T{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ce(5,5,5),i=new on({name:`CubemapFromEquirect`,uniforms:j(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=M),new I(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_r=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new I(1,10,null),this._boxMesh=new B(new ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ei(e,t,n){return new gr(e,{minFilter:_,generateMipmaps:t,type:m,colorSpace:dn,depthBuffer:n})}function ti(e,t,n){return new on({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ni(e){return ti(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ri(e){return ti(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ii=256,ai=256,oi=512,si=class{constructor(e){this._cubeMapGenerator=new _r(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(P(6/i),16),ii),o=Math.min(2*a,ai),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ei(a,!1,!1),n.texture.minFilter=M);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ti(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(P(n),ai),oi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ei(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new o(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new o(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new o(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new o(0xffffff)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},ci={basic:{uniforms:e([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:e([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new o(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:e([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new o(0)},specular:{value:new o(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:e([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new o(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:e([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new o(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:e([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:e([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:e([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:e([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:e([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:e([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:e([Q.common,Q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:e([Q.lights,Q.fog,{color:{value:new o(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};ci.physical={uniforms:e([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new o(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new o(0)},specularColor:{value:new o(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var li={r:0,b:0,g:0},ui=new ft,di=new K;di.set(-1,0,0,0,1,0,0,0,1);function fi(e,t,n,r,i,s){let c=new o(0),l=i===!0?0:1,u,d,f=null,p=0,m=null,h=new WeakMap,g=null;function _(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new si(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function v(t,r){t.getRGB(li,a(e)),n.buffers.color.setClear(li.r,li.g,li.b,r,s)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,v(c,l)},render:function(t){let r=!1,i=_(t);i===null?v(c,l):i&&i.isColor&&(v(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=_(n);i&&i.isCubeTexture?(d===void 0&&(d=new B(new ce(1,1,1),new on({name:`BackgroundCubeMaterial`,uniforms:j(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=i,d.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ui.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(di),d.material.toneMapped=_n.getTransfer(i.colorSpace)!==he,(f!==i||p!==i.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=i,p=i.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):i&&i.isTexture&&(u===void 0&&(u=new B(new lt(2,2),new on({name:`BackgroundMaterial`,uniforms:j(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=i,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.toneMapped=_n.getTransfer(i.colorSpace)!==he,i.matrixAutoUpdate===!0&&i.updateMatrix(),u.material.uniforms.uvTransform.value.copy(i.matrix),(f!==i||p!==i.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=i,p=i.version,m=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))},dispose:function(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function pi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gi(e){let t=this,n=null,r=0,i=!1,a=!1,o=new en,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _i=256,ea=3,ta=20,na=256,ra=16,ia=3,aa=new H,oa=new o,sa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _r(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=aa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(oa));let h=new I(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_i,P(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_i:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ei(e,!1,!1),n=Math.log2(e)-ea;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ei(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ti(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${na}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ti(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ra}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ra);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ia)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(na*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ti(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ta}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ca(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new sa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new gr(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function la(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&h(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ua(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?hn:le)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function da(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fa(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:C(`WebGLInfo: Unknown draw mode:`,r)}}}}function pa(e,t,n){let r=new WeakMap,a=new U;return{update:function(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new ht(g,m,h,d);_.type=i,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],i=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(r,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(i,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new k(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function ma(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ha={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ga(e,t,n,r,i,a){let o=new T(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nr;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new un({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new B(u,d),p=new rt(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new T(t,n,{type:m,depthBuffer:!1,stencilBuffer:!1}),c=new T(t,n,{type:m,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new A(t,n),a===!0&&(l.format=E,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},_n.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ha[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var _a=new at,eo=new A(1,1),to=new u(1),no=new ht,ro=new t,io=new c,ao=[],oo=[],so=new Float32Array(16),co=new Float32Array(9),lo=new Float32Array(4);function uo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ao[i];if(a===void 0&&(a=new Float32Array(i),ao[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function po(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mo(e,t){let n=oo[t];n===void 0&&(n=new Int32Array(t),oo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ho(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fo(n,t))return;e.uniform2fv(this.addr,t),po(n,t)}}function _o(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fo(n,t))return;e.uniform3fv(this.addr,t),po(n,t)}}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fo(n,t))return;e.uniform4fv(this.addr,t),po(n,t)}}function ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),po(n,t)}else{if(fo(n,r))return;lo.set(r),e.uniformMatrix2fv(this.addr,!1,lo),po(n,r)}}function ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),po(n,t)}else{if(fo(n,r))return;co.set(r),e.uniformMatrix3fv(this.addr,!1,co),po(n,r)}}function rs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),po(n,t)}else{if(fo(n,r))return;so.set(r),e.uniformMatrix4fv(this.addr,!1,so),po(n,r)}}function is(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fo(n,t))return;e.uniform2iv(this.addr,t),po(n,t)}}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fo(n,t))return;e.uniform3iv(this.addr,t),po(n,t)}}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fo(n,t))return;e.uniform4iv(this.addr,t),po(n,t)}}function cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fo(n,t))return;e.uniform2uiv(this.addr,t),po(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fo(n,t))return;e.uniform3uiv(this.addr,t),po(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fo(n,t))return;e.uniform4uiv(this.addr,t),po(n,t)}}function fs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fs(eo):_a,n.setTexture2D(t||a,i)}function ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ro,i)}function hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fs(to):io,n.setTextureCube(t||a,i)}function gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||no,i)}function _s(e,t){e.uniform1fv(this.addr,t)}function ec(e,t){let n=uo(t,this.size,2);e.uniform2fv(this.addr,n)}function tc(e,t){let n=uo(t,this.size,3);e.uniform3fv(this.addr,n)}function nc(e,t){let n=uo(t,this.size,4);e.uniform4fv(this.addr,n)}function rc(e,t){let n=uo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ic(e,t){let n=uo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ac(e,t){let n=uo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oc(e,t){e.uniform1iv(this.addr,t)}function sc(e,t){e.uniform2iv(this.addr,t)}function cc(e,t){e.uniform3iv(this.addr,t)}function lc(e,t){e.uniform4iv(this.addr,t)}function uc(e,t){e.uniform1uiv(this.addr,t)}function dc(e,t){e.uniform2uiv(this.addr,t)}function fc(e,t){e.uniform3uiv(this.addr,t)}function pc(e,t){e.uniform4uiv(this.addr,t)}function mc(e,t,n){let r=this.cache,i=t.length,a=mo(n,i),o;fo(r,a)||(e.uniform1iv(this.addr,a),po(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fs(eo):_a;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hc(e,t,n){let r=this.cache,i=t.length,a=mo(n,i);fo(r,a)||(e.uniform1iv(this.addr,a),po(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ro,a[e])}function gc(e,t,n){let r=this.cache,i=t.length,a=mo(n,i),o;fo(r,a)||(e.uniform1iv(this.addr,a),po(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fs(to):io;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _c(e,t,n){let r=this.cache,i=t.length,a=mo(n,i);fo(r,a)||(e.uniform1iv(this.addr,a),po(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||no,a[e])}var el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ho;case 35664:return go;case 35665:return _o;case 35666:return es;case 35674:return ts;case 35675:return ns;case 35676:return rs;case 5124:case 35670:return is;case 35667:case 35671:return as;case 35668:case 35672:return os;case 35669:case 35673:return ss;case 5125:return cs;case 36294:return ls;case 36295:return us;case 36296:return ds;case 35678:case 36198:case 36298:case 36306:case 35682:return ps;case 35679:case 36299:case 36307:return ms;case 35680:case 36300:case 36308:case 36293:return hs;case 36289:case 36303:case 36311:case 36292:return gs}}(t.type)}},tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _s;case 35664:return ec;case 35665:return tc;case 35666:return nc;case 35674:return rc;case 35675:return ic;case 35676:return ac;case 5124:case 35670:return oc;case 35667:case 35671:return sc;case 35668:case 35672:return cc;case 35669:case 35673:return lc;case 5125:return uc;case 36294:return dc;case 36295:return fc;case 36296:return pc;case 35678:case 36198:case 36298:case 36306:case 35682:return mc;case 35679:case 36299:case 36307:return hc;case 35680:case 36300:case 36308:case 36293:return gc;case 36289:case 36303:case 36311:case 36292:return _c}}(t.type)}},nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;function il(e,t){e.seq.push(t),e.map[t.id]=t}function al(e,t,n){let r=e.name,i=r.length;for(rl.lastIndex=0;;){let a=rl.exec(r),o=rl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){il(n,l===void 0?new el(s,e,t):new tl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nl(s),il(n,e)),n=e}}}var ol=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);al(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cl=37297,ll=0,ul=new K;function dl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var fl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pl=new H;function ml(e){return e!==``}function hl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _l=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(e){return e.replace(_l,tu)}function tu(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return eu(n)}var nu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(e){return e.replace(nu,iu)}function iu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function au(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ou={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},su={302:`ENVMAP_MODE_REFRACTION`},cu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ou[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:su[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cu[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ml).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ml).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ml).join(`
`)).length>0&&(g+=`
`)):(h=[au(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ml).join(`
`),g=[au(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(ul,_n.workingColorSpace,e);let t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case nn:return[t,`LinearTransferOETF`];case he:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(pl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pl.x.toFixed(4)}, ${pl.y.toFixed(4)}, ${pl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ml).join(`
`)),o=eu(o),o=hl(o,n),o=gl(o,n),s=eu(s),s=hl(s,n),s=gl(s,n),o=ru(o),s=ru(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sl(i,i.VERTEX_SHADER,v),x=sl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dl(i,b,`vertex`),n=dl(i,x,`fragment`);C(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),w=new ol(i,m),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,cl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ll++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uu=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=uu++,this.code=e,this.usedTimes=0}};function pu(e,t,n,r,i,a){let o=new se,s=new du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ci[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,z=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,B=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,V=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,et=ue&&!!i.diffuseRoughnessMap,tt=fe&&!!i.iridescenceMap,nt=fe&&!!i.iridescenceThicknessMap,rt=pe&&!!i.sheenColorMap,it=pe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=me&&!!i.transmissionMap,lt=me&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=e.toneMapping);let H=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?H.length-1:null,envMapSize:I?H[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:z,roughnessMap:se,anisotropy:ce,anisotropyMap:V,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ue,diffuseRoughnessMap:et,dispersion:de,retroreflection:B,iridescence:fe,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:pe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:me,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:V&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ci[t];n=rr.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _u(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hu),r.length>1&&r.sort(t||gu),i.length>1&&i.sort(t||gu)}}}function ed(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _u,e.set(t,[i])):n>=r.length?(i=new _u,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function td(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new o};break;case`SpotLight`:n={position:new H,direction:new H,color:new o,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new o,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new o,groundColor:new o};break;case`RectAreaLight`:n={color:new o,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var nd=0;function rd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function id(e){let t=new td,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new ft,o=new ft;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(rd);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=nd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ad(e){let t=new id(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function od(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ad(e),t.set(n,[a])):r>=i.length?(a=new ad(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ld=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ud=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],dd=new ft,fd=new H,pd=new H;function md(e,t,n){let r=new ie,a=new k,o=new k,s=new U,c=new an,l=new J,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:sd,fragmentShader:cd}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new nr;_.setAttribute(`position`,new X(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new B(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,c){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=b!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let _=p.getFrameExtents();a.multiply(_),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/_.x),a.x=o.x*_.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/_.y),a.y=o.y*_.y,p.mapSize.y=o.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new T(a.x,a.y,{format:O,type:m,minFilter:M,magFilter:M,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new A(a.x,a.y,i),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=w,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=_t,p.map.depthTexture.magFilter=_t}else d.isPointLight?(p.map=new gr(a.x),p.map.depthTexture=new u(a.x,er)):(p.map=new T(a.x,a.y),p.map.depthTexture=new A(a.x,a.y,er)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=w,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=M,p.map.depthTexture.magFilter=M):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=_t,p.map.depthTexture.magFilter=_t);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<y;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fd.setFromMatrixPosition(d.matrixWorld),e.position.copy(fd),pd.copy(e.position),pd.add(ld[t]),e.up.copy(ud[t]),e.lookAt(pd),e.updateMatrixWorld(),n.makeTranslation(-fd.x,-fd.y,-fd.z),dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),h.viewport(s)}r=p.getFrustum(t),C(n,c,i,d,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,c),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,d,p)};function x(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new T(a.x,a.y,{format:O,type:m}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hd(e,t){let n=new function(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=de[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new o(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,ee={},te=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ne=new U().fromArray(te),re=new U().fromArray(I);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),L(e.CULL_FACE),se(0);function L(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function R(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(R(e.BLEND),m=!1);else if(m===!1&&(L(e.BLEND),m=!0),t!==5){if(t!==h||u!==T){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:C(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:C(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:C(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:C(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),w=0,h=t,T=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(oe[n],oe[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),w=l),h=t,T=!1}function ce(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function le(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ue(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:ue,setScissorTest:function(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){C(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){C(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},F=null,ee={},u={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new o(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new k,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,g=new FinalizationRegistry(e=>m.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return v?new OffscreenCanvas(e,t):y(`canvas`)}function x(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=b(n,a));let o=t?b(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nn:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),g.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),g.unregister(t))}function P(e){te(e.target)}function ee(e){I(e.target)}function te(e){e.removeEventListener(`dispose`,P),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function I(t){t.removeEventListener(`dispose`,ee),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let re=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_n.getPrimaries(_n.workingColorSpace),r=o.colorSpace===``?null:_n.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=tt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=D(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,C=l.dataReady,T=A(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=O(o.format===E,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&b){k.length>0&&T++;let t=nt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let L={[dt]:e.REPEAT,[F]:e.CLAMP_TO_EDGE,[me]:e.MIRRORED_REPEAT},oe={[_t]:e.NEAREST,[ge]:e.NEAREST_MIPMAP_NEAREST,[mn]:e.NEAREST_MIPMAP_LINEAR,[M]:e.LINEAR,[et]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&h(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_t,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ge:_t),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),j(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=o.colorSpace===``?null:_n.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=tt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=D(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,C=A(o,r);if(o.isDepthTexture)h=O(o.format===E,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=ar(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=ar(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,C,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<C;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=nt(_[0]);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=nt(r);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);S(o)&&o.mipmapsAutoUpdate===!0&&w(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function B(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),B(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),B(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let V=[];function he(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):C(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),B(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(V.length=0,V.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&V.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,V))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):te(t))}m.clear(),d.clear()}}function _d(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ef=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new N(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:ef,fragmentShader:tf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends S{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new k,C=null,O=null,j=new sn;j.viewport=new U;let M=new sn;M.viewport=new U;let P=[j,M],F=new st,I=null,ne=null;function re(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}I=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new D,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new D,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new D,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?E:w,a=_.stencil?ee:er);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new T(d.textureWidth,d.textureHeight,{format:te,type:fe,depthTexture:new A(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new T(f.framebufferWidth,f.framebufferHeight,{format:te,type:fe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),F.near=M.near=j.near=t,F.far=M.far=j.far=n,(I!==F.near||ne!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,ne=F.far),F.layers.mask=e.layers.mask|6,j.layers.mask=F.layers.mask&-5,M.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;L(F,i);for(let e=0;e<a.length;e++)L(a[e],i);F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,F,i)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(F)},this.getCameraTexture=function(e){return g[e]};let oe=null,z=new mr;z.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=P[n];o===void 0&&(o=new sn,o.layers.enable(n),o.viewport=new U,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new N,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},af=new ft,of=new K;of.set(-1,0,0,0,1,0,0,0,1);function sf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(af.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(of),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,a(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cf(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uf=null,df=class{constructor(e={}){let{canvas:t=p(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:h=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:b=fe}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,w=new Set([s,_e,ln]),E=new Set([fe,er,l,ee,ne,d]),D=new Uint32Array(4),k=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,N=null,P=[],te=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,oe=!1,z=null,se=null,ce=null,le=null;this._outputColorSpace=pn;let ue=0,de=0,B=null,pe=-1,me=null,V=new U,he=new U,ge=null,et=new o(0),tt=0,nt=t.width,rt=t.height,it=1,at=null,ot=null,st=new U(0,0,nt,rt),ct=new U(0,0,nt,rt),lt=!1,dt=new ie,pt=new g,ht=!1,gt=!1,_t=new ft,en=new H,tn=new U,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return B===null?it:1}let W=n;function on(e,n){return t.getContext(e,n)}let sn,cn,G,K,q,J,Y,un,dn,fn,mn,X,hn,gn,tr,nr,rr,ir,ar,or,sr,cr,lr;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fr,!1),t.addEventListener(`webglcontextrestored`,pr,!1),t.addEventListener(`webglcontextcreationerror`,Z,!1),W===null){let t=`webgl2`;if((W=on(t,e))===null)throw on(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ur()}catch(e){throw t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,Z,!1),C(`WebGLRenderer: `+e.message),e}function ur(){sn=new la(W),sn.init(),sr=new _d(W,sn),cn=new hi(W,sn,e,sr),G=new hd(W,sn),cn.reversedDepthBuffer&&y&&G.buffers.depth.setReversed(!0),se=W.createFramebuffer(),ce=W.createFramebuffer(),le=W.createFramebuffer(),K=new fa(W),q=new mu,J=new gd(W,sn,G,q,cn,sr,K),Y=new ca(L),un=new hr(W),cr=new pi(W,un),dn=new ua(W,un,K,cr),fn=new ma(W,dn,un,cr,K),ir=new pa(W,cn,J),tr=new gi(q),mn=new pu(L,Y,sn,cn,cr,tr),X=new sf(L,q),hn=new ed,gn=new od(sn),rr=new fi(L,Y,G,fn,x,u),nr=new md(L,fn,cn),lr=new cf(W,K,cn,G),ar=new mi(W,sn,K),or=new da(W,sn,K),K.programs=mn.programs,L.capabilities=cn,L.extensions=sn,L.properties=q,L.renderLists=hn,L.shadowMap=nr,L.state=G,L.info=K}S!==1009&&(I=new ga(S,t.width,t.height,c,r,i));let dr=new rf(L,W);function fr(e){e.preventDefault(),ae(`WebGLRenderer: Context Lost.`),oe=!0}function pr(){ae(`WebGLRenderer: Context Restored.`),oe=!1;let e=K.autoReset,t=nr.enabled,n=nr.autoUpdate,r=nr.needsUpdate,i=nr.type;ur(),K.autoReset=e,nr.enabled=t,nr.autoUpdate=n,nr.needsUpdate=r,nr.type=i}function Z(e){C(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gr(e){let t=e.target;t.removeEventListener(`dispose`,gr),function(e){(function(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){mn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mn.releaseShaderCache(e)})(e),q.remove(e)}(t)}function _r(e,t,n,r){z!==null&&e.isNodeMaterial&&z.setObject(r,e),ht===!0&&tr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,li(e,t,r),e.side=0,e.needsUpdate=!0,li(e,t,r),e.side=2):li(e,t,r)}this.xr=dr,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=sn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=sn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(e){e!==void 0&&e!==it&&(it=e,this.setSize(nt,rt,!1))},this.getSize=function(e){return e.set(nt,rt)},this.setSize=function(e,n,r=!0){dr.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(nt=e,rt=n,t.width=Math.floor(e*it),t.height=Math.floor(n*it),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(nt*it,rt*it).floor()},this.setDrawingBufferSize=function(e,n,r){nt=e,rt=n,it=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)C(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(V)},this.getViewport=function(e){return e.copy(st)},this.setViewport=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),G.viewport(V.copy(st).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(ct)},this.setScissor=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),G.scissor(he.copy(ct).multiplyScalar(an()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(e){G.setScissorTest(lt=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){ot=e},this.getClearColor=function(e){return e.copy(rr.getClearColor())},this.setClearColor=function(){rr.setClearColor(...arguments)},this.getClearAlpha=function(){return rr.getClearAlpha()},this.setClearAlpha=function(){rr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=w.has(t)}if(e){let e=B.texture.type,t=E.has(e),n=rr.getClearColor(),r=rr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,W.clearBufferuiv(W.COLOR,0,D)):(k[0]=i,k[1]=a,k[2]=o,k[3]=r,W.clearBufferiv(W.COLOR,0,k))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),z=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,Z,!1),I!==null&&I.dispose(),rr.dispose(),hn.dispose(),gn.dispose(),J.dispose(),q.dispose(),Y.dispose(),fn.dispose(),dn.dispose(),cr.dispose(),lr.dispose(),mn.dispose(),dr.dispose(),dr.removeEventListener(`sessionstart`,ti),dr.removeEventListener(`sessionend`,ni),ri.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=nn),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?L.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:_n.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Y.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(g=L.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=q.get(r),b=N.state.lights;if(ht===!0&&(gt===!0||e!==me)){let t=e===me&&r.id===pe;tr.setState(r,e,t)}let x=!1,S=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==tr.numPlanes||y.numIntersection!==tr.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===ci(N.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=r.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?function(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=li(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):li(r,t,i),z&&r.isNodeMaterial&&z.onUpdateProgram(r,C,y));let w=!1,T=!1,E=!1,D=C.getUniforms(),k=y.uniforms;if(G.useProgram(C.program)&&(E=T=w=!0),r.id!==pe&&(pe=r.id,T=!0),w||me!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(W,`projectionMatrix`,e.projectionMatrix),D.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(W,en.setFromMatrixPosition(e.matrixWorld)),cn.logarithmicDepthBuffer&&D.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,E=T=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&D.setValue(W,`sunShadowMap`,b.state.sunShadowMap,J),b.state.directionalShadowMap.length>0&&D.setValue(W,`directionalShadowMap`,b.state.directionalShadowMap,J),b.state.spotShadowMap.length>0&&D.setValue(W,`spotShadowMap`,b.state.spotShadowMap,J),b.state.pointShadowMap.length>0&&D.setValue(W,`pointShadowMap`,b.state.pointShadowMap,J)),i.isSkinnedMesh){D.setOptional(W,i,`bindMatrix`),D.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(W,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(D.setOptional(W,i,`batchingTexture`),D.setValue(W,`batchingTexture`,i._matricesTexture,J),D.setOptional(W,i,`batchingIdTexture`),D.setValue(W,`batchingIdTexture`,i._indirectTexture,J),D.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(W,`batchingColorTexture`,i._colorsTexture,J));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&ir.update(i,n,C),(T||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,D.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(uf===null&&(uf=new ut(lf,16,16,O,m),uf.name=`DFG_LUT`,uf.minFilter=M,uf.magFilter=M,uf.wrapS=F,uf.wrapT=F,uf.generateMipmaps=!1,uf.needsUpdate=!0),uf)),T){if(D.setValue(W,`toneMappingExposure`,L.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,E),a&&r.fog===!0&&X.refreshFogUniforms(k,a),X.refreshMaterialUniforms(k,r,it,rt,N.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=A,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ol.upload(W,ui(y),k,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ol.upload(W,ui(y),k,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(W,`center`,i.center),D.setValue(W,`modelViewMatrix`,i.modelViewMatrix),D.setValue(W,`normalMatrix`,i.normalMatrix),D.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lr.update(n,C),lr.bind(n,C)}}return C}(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let h=p-f;if(h<0||h===1/0)return;cr.setup(i,r,s,n,c);let g,_=ar;if(c!==null&&(g=un.get(c),(_=or).setIndex(g)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*an()),_.setMode(W.LINES)):_.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*an()),i.isLineSegments?_.setMode(W.LINES):i.isLineLoop?_.setMode(W.LINE_LOOP):_.setMode(W.LINE_STRIP)}else i.isPoints?_.setMode(W.POINTS):i.isSprite&&_.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(sn.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?un.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,h,t)}else _.render(f,h)},this.compile=function(e,t,n=null){n===null&&(n=e),z!==null&&z.renderStart(e,t,n),N=gn.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),z!==null&&z.updateLights(N.state.lightsArray),gt=this.localClippingEnabled,(ht=tr.init(this.clippingPlanes,gt))===!0&&tr.setGlobalState(this.clippingPlanes,t),z!==null&&nr.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_r(o,n,t,e),r.add(o)}else _r(i,n,t,e),r.add(i)}}),N=te.pop(),z!==null&&z.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}sn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ei=null;function ti(){ri.stop()}function ni(){ri.start()}let ri=new mr;function ii(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:dt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=fn.update(e),a=e.material;a.visible&&j.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:dt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=fn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,tn.z,s,t)}}else a.visible&&j.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ii(i[e],t,n,r)}function ai(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),ht===!0&&tr.setGlobalState(L.clippingPlanes,n),r&&G.viewport(V.copy(r)),i.length>0&&si(i,t,n),a.length>0&&si(a,t,n),o.length>0&&si(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function oi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=sn.has(`EXT_color_buffer_half_float`)||sn.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new T(1,1,{generateMipmaps:!0,type:e?m:fe,minFilter:_,samples:Math.max(4,cn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||V;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),c=L.getActiveCubeFace(),l=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(et),(tt=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),rn&&rr.render(n);let u=L.toneMapping;L.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),ht===!0&&tr.setGlobalState(L.clippingPlanes,r),si(e,n,r),J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a),sn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Q(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a))}L.setRenderTarget(s,c,l),L.setClearColor(et,tt),d!==void 0&&(r.viewport=d),L.toneMapping=u}function si(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Q(o,t,n,s,l,c)}}function Q(e,t,n,r,i,a){z!==null&&i.isNodeMaterial&&z.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function ci(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function li(e,t,n){t.isScene!==!0&&(t=nn);let r=q.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=mn.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=mn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Y.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return di(e,s),d}else s.uniforms=mn.getUniforms(e),z!==null&&e.isNodeMaterial&&z.build(e,n,s),e.onBeforeCompile(s,L),d=mn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tr.uniform),di(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ci(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ui(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ol.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function di(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _i(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=cn.textureFormatReadable(e.format),t.__typeReadable=cn.textureTypeReadable(e.type)),t}ri.setAnimationLoop(function(e){ei&&ei(e)}),typeof self<`u`&&ri.setContext(self),this.setAnimationLoop=function(e){ei=e,dr.setAnimationLoop(e),e===null?ri.stop():ri.start()},dr.addEventListener(`sessionstart`,ti),dr.addEventListener(`sessionend`,ni),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){C(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;z!==null&&z.renderStart(e,t);let n=dr.enabled===!0&&dr.isPresenting===!0,r=I!==null&&(B===null||n)&&I.begin(L,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dr.enabled===!0&&dr.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dr.cameraAutoUpdate===!0&&dr.updateCamera(t),t=dr.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,B),N=gn.get(e,te.length),N.init(t),N.state.textureUnits=J.getTextureUnits(),te.push(N),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):dt.setFromProjectionMatrix(_t,mt,t.reversedDepth),gt=this.localClippingEnabled,ht=tr.init(this.clippingPlanes,gt),j=hn.get(e,P.length),j.init(),P.push(j),this.info.render.frame++,dr.enabled===!0&&dr.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&ii(e,t,-1/0,L.sortObjects)}ii(e,t,0,L.sortObjects),j.finish(),z!==null&&z.updateLights(N.state.lightsArray),L.sortObjects===!0&&j.sort(at,ot),(rn=dr.enabled===!1||dr.isPresenting===!1||dr.hasDepthSensing()===!1)&&rr.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),ht===!0&&tr.beginShadows();let i=N.state.shadowsArray;if(nr.render(i,e,t),ht===!0&&tr.endShadows(),(r&&I.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)oi(n,r,e,i[t]);rn&&rr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ai(j,e,n,n.viewport)}}else r.length>0&&oi(n,r,e,t),rn&&rr.render(e),ai(j,e,t)}B!==null&&de===0&&(J.updateMultisampleRenderTarget(B),J.updateRenderTargetMipmap(B)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),cr.resetDefaultState(),pe=-1,me=null,te.pop(),te.length>0?(N=te[te.length-1],J.setTextureUnits(N.state.textureUnits),ht===!0&&tr.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,P.pop(),j=P.length>0?P[P.length-1]:null,z!==null&&z.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),V.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,G.viewport(V),G.scissor(he),G.setScissorTest(ge),pe=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,V.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else V.copy(st).multiplyScalar(it).round(),he.copy(ct).multiplyScalar(it).round(),ge=lt;if(n!==0&&(r=se),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(V),G.scissor(he),G.setScissorTest(ge),i){let r=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=q.get(e.textures[r]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=_i(o);if(u.__formatReadable===!1){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,sr.convert(c),sr.convert(l),a)}finally{G.bindFramebuffer(W.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let f=_i(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,sr.convert(u),sr.convert(d),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),G.bindFramebuffer(W.READ_FRAMEBUFFER,o);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await re(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(p),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),G.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sr.convert(t.format),_=sr.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,ce),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){ue=0,de=0,B=null,G.reset(),cr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},ff={wr:[.022,-.04,.076]};function pf(e,t){let n=Math.abs(t),r=Math.sign(t);if(n<=.6)return t;let i=n-.6,a=e*r<0,o=i*2+(a?.64:-.64),s=Math.min(1,i/.95),c=s*s*(3-2*s),l=.16+.49*Math.cos(o);return r*((.6+.24*Math.tanh(i/.24))*(1-c)+l*c)}var mf={instr:[0,0,1240,400],radio:[1250,0,1850,180],varme:[1250,190,1850,400],gran:[1860,0,2048,300],skiltF:[0,410,640,550],skiltB:[650,410,1290,550],brytere:[1300,410,1860,500],votter:[0,560,460,1020],emblem:[1870,310,2040,480],ur:[470,560,730,820],brikke:[740,560,960,690],bakmerke:[1e3,830,1512,922],modell:[1e3,720,1512,812],volvo:[1520,720,2020,900]},hf={turtall:{x:-.5,y:.945,a0:-128,a1:128},fart:{x:-.256,y:.945,a0:-128,a1:128},bensin:{x:-.378,y:.972,a0:-58,a1:58},temp:{x:-.378,y:.918,a0:-58,a1:58}},gf=e=>(e-90)*Math.PI/180;function _f(e,t){let n=e.getContext(`2d`);for(let e of[`skiltF`,`skiltB`]){let[r,i,a,o]=mf[e],s=a-r,c=o-i;n.save(),n.translate(r,i),n.fillStyle=`#f4f4f1`,n.beginPath(),n.roundRect(0,0,s,c,14),n.fill(),n.strokeStyle=`#1a1a1a`,n.lineWidth=5,n.beginPath(),n.roundRect(6,6,s-12,c-12,11),n.stroke(),n.fillStyle=`#1f3f94`,n.beginPath(),n.roundRect(9,9,56,c-18,[9,0,0,9]),n.fill(),n.fillStyle=`#c4122f`,n.fillRect(17,24,40,29),n.fillStyle=`#fff`,n.fillRect(28,24,9,29),n.fillRect(17,34,40,9),n.fillStyle=`#16254f`,n.fillRect(30.3,24,4.4,29),n.fillRect(17,36.3,40,4.4),n.font=`700 40px "Barlow Condensed"`,n.fillStyle=`#fff`,n.fillText(`N`,37,c-36),n.fillStyle=`#141414`;let l=t.toUpperCase().slice(0,8);n.font=`700 116px "Overpass"`;let u=Math.min(1,(s-110)/n.measureText(l).width);n.translate(65+(s-65)/2,c/2+10),n.scale(u,1),n.fillText(l,0,0),n.restore()}}var ep=Y+n+`
in vec3 position; in vec4 nrm, amb; in vec2 uv; in uvec4 m; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform mat4 uLoc; uniform mat3 uRot;
out vec3 vP, vL, vN, vO; out vec2 vUv; out float vAo; out vec3 vAmb; flat out vec3 vRom; flat out uvec2 vM;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vL=(uLoc*vec4(position,1.)).xyz; vec3 n=normalize(mat3(modelMatrix)*nrm.xyz); vN=n; vUv=uv; vAo=nrm.w; vM=m.xy; vAmb=vRom=vec3(0.);
#if INNE
  { float l=length(amb.xyz)*2.; vAmb=irradiance(uRot*(l>1e-4?amb.xyz*2./l:vec3(0.,1.,0.)))*l+uSH[0]*.282095*max(amb.w*2.-l,0.); vRom=irradiance(vec3(0.,1.,0.))*uAmb*.035+uSunCol*uShadowOn*sat(uSunDir.y)*.0045; }
#endif
  gl_Position=projectionMatrix*viewMatrix*w; }`,tp=Y+`#if INNE
float win(vec3 p, vec3 d){
  const float XS=.665, Y1=1.375, Y0=.985; float best=1e3, v=0.; vec3 e; 
  if(d.y>1e-4){ float t=(Y1-p.y)/d.y; if(t>0.&&t<best){ best=t; v=0.; } }
  if(d.y<-1e-4){ float t=(Y0-.03-p.y)/d.y; if(t>=0.&&t<best){ best=t; v=0.; } if(p.y<Y0-.03) return 0.; }
  if(abs(d.x)>1e-4){ float s=sign(d.x), t=(s*XS-p.x)/d.x; if(t>-.02&&t<best){ e=p+d*max(t,0.); best=max(t,0.); v=smoothstep(Y0-.02,Y0+.03,e.y)*smoothstep(1.35,1.30,e.y)*(smoothstep(.86+(e.y-1.)*.75,.92+(e.y-1.)*.75,e.z)*smoothstep(1.58,1.54,e.z)+smoothstep(1.65,1.69,e.z)*smoothstep(2.36,2.32,e.z)); } }
  { float n=.756*d.y-.654*d.z; float t=-((p.y-1.)*.756-(p.z-.533)*.654)/n; if(n>1e-4&&t>-.02&&t<best){ e=p+d*max(t,0.); best=max(t,0.); v=smoothstep(.985,1.02,e.y)*smoothstep(1.40,1.365,e.y)*smoothstep(.70-(e.y-1.)*.27,.655-(e.y-1.)*.27,abs(e.x)); } }
  { float n=.756*d.y+.62*d.z; float t=-((p.y-1.03)*.756+(p.z-2.92)*.62)/n; if(n>1e-4&&t>0.&&t<best){ e=p+d*t; v=smoothstep(1.02,1.07,e.y)*smoothstep(1.39,1.35,e.y)*smoothstep(.64,.58,abs(e.x)); } }
  return v; }
#endif
`+n.replace(`smoothstep(-.5,1.2,y))*1.35;`,`smoothstep(-.5,1.2,y))*1.35*lampVis(L);`).replace(`/** Gatelys`,`float lampVis(vec3 L);
/** Gatelys`)+r+`#if DEL>0
uniform sampler2DArray tH, tN, tS, tT; uniform vec4 uLs[6]; uniform sampler2D uSky; uniform vec4 uSkyP; // int(uO.z) er alltid 0: løkkene skal ikke rulles ut, for da får ikke skyggeleggeren plass
vec3 skySharp0(vec3 d){ if(uSkyP.w>.5) return envSpec(d,.05); float el=asin(clamp(d.y,0.,1.)), e2=uSkyP.z<1.01?sat(el/(PI*.5)):pow(sat(el/(PI*.5)),1./uSkyP.z); vec3 q=rotY(d), t=textureLod(uSky,vec2(atan(q.z,q.x)/(2.*PI),1.-clamp(e2,.004,.996)),0.).rgb; t=t*t; vec3 c=min(uSkyP.x*t/max(1.-t,.004)*uSkyP.y,vec3(9.)); return mix(c,skyHz(d)*uFog2.w,exp(-el*(uFog.x>.0008?9.:26.))); }
vec3 skySharp(vec3 d){ return uTnK.w<.999?skySharp0(d)*uTnK.w+uTnK.rgb*.12:skySharp0(d); }
vec4 omland(vec3 P, vec3 R, int n, float t0, float gr, float jit){
  float t=t0*(1.+jit*(gr-1.)), pt=0., g=0.; vec3 p=P; bool hit=false; float nz=.5;
  for(int i=int(uO.z);i<n;i++){ p=P+R*t; if(R.y>0.&&p.y>P.y+36.) break; int l=t<70.?1:t<260.?2:3; vec3 u=vec3(p.xz*uLs[l].x+uLs[l].yz,float(l)); g=textureLod(tH,u,0.).r; float sd=l<3?textureLod(tN,u,0.).z*12.:9., c=textureLod(tT,vec3(p.xz*uLs[3].x+uLs[3].yz,0.),0.).r*51.*smoothstep(3.,8.,sd); vec4 z4=textureLod(uNoise,p.xz/32.,0.); nz=z4.x; float top=g+(c>2.5?c*(.42+.95*z4.y):0.);
    if(p.y<top){ if(p.y>g+.8){ hit=true; break; } float a=pt,b=t; for(int k=int(uO.z);k<4;k++){ float m=(a+b)*.5; vec3 q=P+R*m; u=vec3(q.xz*uLs[l].x+uLs[l].yz,float(l)); g=textureLod(tH,u,0.).r; if(q.y<g) b=m; else a=m; } t=b; p=P+R*t; hit=true; break; } pt=t; t*=gr; }
  if(!hit) return vec4(0.); vec3 A; vec3 N=vec3(0.,1.,0.); float sun=max(uSunDir.y,0.);
  if(p.y>g+.8){
#if SEASON==0
    A=mix(vec3(.030,.040,.028),vec3(.50,.52,.55),smoothstep(.45,.8,nz)*.6);
#elif SEASON==1
    A=mix(vec3(.05,.07,.025),vec3(.14,.17,.05),nz);
#else
    A=mix(vec3(.030,.045,.014),vec3(.085,.115,.030),nz);
#endif
    N=normalize(vec3(-R.x,.7,-R.z)); sun=sat(dot(N,uSunDir))*.6;
  } else { int l=t<70.?1:t<260.?2:3; vec3 u=vec3(p.xz*uLs[l].x+uLs[l].yz,float(l)); float sd=textureLod(tN,u,0.).z*12.; vec4 S=textureLod(tS,u,0.); if(l>2) sd=3.; float rd=smoothstep(.35,.0,sd);
#if SEASON==0
    A=mix(vec3(.74,.76,.80),vec3(.46,.46,.47)*(.75+.5*nz),rd);
#else
    A=mix(mix(vec3(.112,.117,.040),SEASON==1?vec3(.13,.10,.065):vec3(.19,.17,.055),S.r),vec3(.045,.045,.028),S.g*.8); A=mix(A,vec3(.155,.15,.145),max(rd,S.b*.8)); A*=.8+.4*nz;
#endif
  }
#if SEASON!=0
  A*=BAR;
#endif
  vec3 dif=uSunCol*sun;
#if DEL==3
  dif*=sunShadow(p,N,jit);
#if KUNSTLYS
  Surf s; vec3 sp=vec3(0.); s.P=p; s.N=N; s.V=-R; s.alb=A; s.rough=.9; s.f0=vec3(.02); s.ao=1.; s.trans=0.; s.wrap=.3; lampLight(s,dif,sp); vec3 k=p-uTailP.xyz; dif+=uTailCol*uTailP.w*sat(-R.y*2.+.3)/(dot(k,k)+1.2);
#endif
#endif
  vec3 c=A*(dif/PI+irradiance(N)*uAmb); vec3 o=mix(c,skyHz(R)*uFog2.w,1.-exp(-uFog.x*t)); return vec4(o,1.); }
#if DEL==3
/** Tunnelveggene sett i speilet. a = 0 når strålen slipper ut gjennom åpningen. */
vec4 tunnelRom(vec3 P, vec3 R){
  float L=uTnB.x, hw=uTnB.y, H=uTnB.z; if(uTnK.w>.999||L<=0.) return vec4(0.); vec2 q=P.xz-uTnA.xy; float s0=dot(q,uTnA.zw), u=s0/L, d0=q.y*uTnA.z-q.x*uTnA.w-u*(1.-u)*(uTnB.w+u*(uTnD.z+u*uTnD.w)), y0=P.y-mix(uTnC.x,uTnC.y,sat(u)), rs=dot(R.xz,uTnA.zw), rd=R.z*uTnA.z-R.x*uTnA.w;
  float tw; if(uTnD.y>.5){ vec2 o=vec2(d0/hw,y0/H), r=vec2(rd/hw,R.y/H); float A=dot(r,r), B=dot(o,r), C=dot(o,o)-1.; tw=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-6); } else tw=min((hw-sign(rd)*d0)/max(abs(rd),1e-4),R.y>0.?(H-y0)/max(R.y,1e-4):1e5);
  float tf=R.y<0.?y0/max(-R.y,1e-4):1e5, t=min(tw,tf), s1=s0+rs*t; if(s1<uTnC.z||s1>L-uTnC.w) return vec4(0.); float d1=d0+rd*t, y1=y0+R.y*t; Surf s; s.P=P+R*t; s.V=-R; s.ao=1.; bool gulv=tf<tw; s.N=gulv?vec3(0.,1.,0.):normalize(vec3(uTnA.w*sign(d1),-.35,-uTnA.z*sign(d1))); s.alb=gulv?vec3(.08):vec3(.17,.16,.15); vec3 dif=vec3(0.), amb=irradiance(s.N)*uAmb; tunnel(s,dif,amb);
  vec3 c=s.alb*(dif/PI+amb); if(uTnD.x>0.&&!gulv&&y1>4.) c+=vec3(1.,.74,.42)*uTnD.x*4.*smoothstep(.3,.1,abs(abs(d1)-3.))*step(fract(s1/2.4),.6); return vec4(c,1.); }
#endif
vec3 refl(vec3 P, vec3 R, float jit){ if(R.y<.62){ vec4 h=omland(P,R,11,2.6,1.36,jit); if(h.a>.5) return h.rgb*uTnK.w; } return skySharp(vec3(R.x,max(R.y,0.),R.z)); }
#endif
`+G+`
uniform mat3 uRot; uniform vec3 uEye; uniform float uSnowCar, uTaa, uFly; uniform vec3 uPaint, uFlake, uDash, uGlow; uniform vec4 uLamps; // bremselys, ryggelys, fjernlys, nærlys
uniform sampler2D tAtlas, tLyk; in vec3 vP, vL, vN, vO; in vec2 vUv; in float vAo; in vec3 vAmb; flat in vec3 vRom; flat in uvec2 vM;
uniform vec4 uSpin; // hjulenes vinkelhastighet, rad/s
#if KUNSTLYS
float lampVis(vec3 L){
#if INNE
  return win(vL+vec3(0.,.01,0.), transpose(uRot)*L)*.85;
#else
  return 1.;
#endif
}
#endif
#if DEL==3
void main(){ // speil: strålen fra øyet bøyes av mot veien bak
  float jit=KORN; vec3 c=vec3(0.);
#if INNE
  vec3 p0=vec3(0.,1.322,1.085), to=vec3(0.,-.045,1.); float kr=.35;
#else
  vec3 p0=vec3(sign(vL.x)*.826,1.018,.905), to=vec3(vL.x<0.?-.13:.22,-.035,1.); float kr=1.;
#endif
  vec3 n=normalize(normalize(uEye-p0)+normalize(to)); n=normalize(n+(vL-p0)*vec3(.7,.7,0.)*kr); vec3 r=normalize(reflect(normalize(vL-uEye),n)), Rw=uRot*r;
#if INNE
  float v=win(vL+r*.03,r), fram=2.7;
#else
  float v=1., fram=.4; if(abs(vL.x+r.x*1.2)<.775) { c=uPaint*irradiance(vec3(0.,.4,0.))*uAmb*1.2; v=0.; }
#endif
  if(v>.01){ vec4 h=tunnelRom(vP,Rw); if(h.a<.5) h=omland(vP+Rw*fram,Rw,30,1.,1.18,jit); c=h.a>.5?h.rgb:skySharp(vec3(Rw.x,max(Rw.y,0.),Rw.z)); }
#if INNE
  vec3 q=vL+r*1.9; float seat=smoothstep(.02,-.02,length(max(abs(vec2(abs(q.x)-.38,q.y-1.10))-vec2(.10,.05),0.))-.035); v*=1.-seat*.98; c=mix(irradiance(vec3(0.,1.,0.))*uAmb*.018,c*.80,v);
#else
  c*=.82;
#endif
  oC=vec4(c,1.-max(uTaa,uFly)); }
#elif DEL==2
void main(){
  vec3 V=normalize(uCam-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N;
  float jit=KORN, F=.042+.958*pow(1.-sat(dot(N,V)),5.);
  float back=smoothstep(1.52,1.70,vL.z), a=mix(.42+.22*back,1.,F);
  vec3 c=refl(vP,reflect(-V,N),jit)*F*vec3(.83,.98,1.), s=uSunCol*sunShadow(vP,N,jit)*specBRDF(N,V,uSunDir,.15,vec3(.05));
  if(vL.z>2.40&&abs(vL.x)<.59){
    float line=(vL.y-1.04)*27.;
    float wire=max(0.,1.-abs(fract(line)-.5)/max(fwidth(line),.03));
    a+=.20*wire*(1.-a); c*=1.-.12*wire;
  }
#if SEASON==0
  vec4 nz=texture(uNoise,vec2(vL.x+vL.z,vL.y)*5.);
  float edge=1.-smoothstep(.01,.08,min(vL.y-.985,1.385-vL.y));
  float ru=smoothstep(.45,.9,nz.w*.7+nz.x*.5)*(.015+.20*edge)*uSnowCar;
  c=c*(1.-ru)+vec3(.55,.60,.68)*irradiance(N)*uAmb*ru; a+=(1.-a)*ru;
#endif
  oC=vec4(c+s,a); }
#else
const vec3 COL[12]=vec3[12](vec3(.018,.019,.021),vec3(.030,.031,.034),vec3(.10,.10,.105),vec3(.32,.26,.18),vec3(.035,.048,.085),vec3(.30,.018,.014),vec3(.75,.75,.72),vec3(.065,.034,.017),vec3(.95,.22,.02),vec3(.008,.008,.009),vec3(.36,.35,.33),vec3(.018,.028,.060));
/** Korn i flaten. Siden teksturen leses fra, velges i delens egne akser, så den ikke strekkes når bilen eller rattet dreier. */
vec3 bump(vec3 N, vec3 p, float k){ vec3 a=abs(cross(dFdx(p),dFdy(p))); vec4 t=texture(uNoise,a.y>max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy); vec3 T=normalize(abs(N.y)>.9?vec3(1,0,0):cross(vec3(0,1,0),N)), B=cross(N,T); return normalize(N+(T*(t.z-.5)+B*(t.w-.5))*k); }
void main(){
  int mt=int(vM.x), ti=int(vM.y); vec3 V=normalize(uCam-vP), N=normalize(vN); if(dot(N,V)<0.&&!gl_FrontFacing) N=-N; float jit=KORN; vec3 tint=COL[min(ti,11)];
  Surf S; S.P=vP; S.V=V; S.N=N; S.ao=vAo; S.trans=0.; S.wrap=0.; S.alb=tint; S.rough=.5; S.f0=vec3(.04); vec3 em=vec3(0.); vec4 nz=texture(uNoise,vL.xy*3.1+vL.zz*2.3); vec4 bp=vec4(0.); /* ujevnheter: sted og styrke */
#if DEL==1
  float coat=1.;
  if(mt==0){ S.alb=uPaint; S.rough=.32; S.f0=uFlake; }
  else if(mt==3){ S.alb=vec3(.02); S.f0=vec3(.62,.63,.65); S.rough=.13; }
  else {
    vec3 c=texture(tLyk,vUv).rgb; S.alb=c*.75; S.rough=.24; coat=.64; S.f0=vec3(.036);
    vec2 p=vec2(abs(vL.x),vL.y);
    if(mt==5&&ti==2){
      S.alb=vec3(.19,.003,.002);
      em=vec3(6.,.066,.021)*uLamps.x;
    } else if(mt==5){
      // Hvert kammer i baklykta har sin egen pære. Ryggelyset sitter øverst i midten.
      float top=smoothstep(.671,.687,p.y), outer=smoothstep(.61,.64,p.x);
      float white=top*(1.-outer)*smoothstep(.417,.443,p.x);
      float red=smoothstep(.01,.14,c.r-c.g*1.8)*(1.-white)*(1.-top*outer);
      vec2 bulb=(p-vec2(.666,.633))*vec2(11.,20.);
      float brake=outer*(1.-top)*uLamps.x*(.55+1.45*exp(-dot(bulb,bulb)));
      em=vec3(1.,.018,.006)*red*(.18+1.7*c.r)*(.40*uLamps.w+5.*brake)
        +vec3(1.,.92,.78)*white*c*uLamps.y*5.;
    } else {
      vec2 bulb=(p-vec2(.505,.686))*vec2(7.,13.);
      float light=exp(-dot(bulb,bulb)), lens=1.-smoothstep(.64,.665,p.x);
      em=vec3(1.,.84,.58)*lens*(.12+c.b)*(.32+4.*light)*(uLamps.w+1.25*uLamps.z);
    }
  }
#else
  vec4 A=vec4(1.); if(mt==9||mt==10||mt==17||mt==20||mt==23) A=texture(tAtlas,vUv);
  if(mt==1){ S.rough=.46; bp=vec4(vL*24.,.08); }
#if INNE
  else if(mt==0){ S.alb=uPaint; S.rough=.42; S.f0=uFlake; }
  else if(mt==3){ S.alb=vec3(.02); S.f0=vec3(.62,.63,.65); S.rough=.13; }
#endif
  else if(mt==6){ // dekk og skvettlapper
    S.alb=vec3(.014,.015,.016); S.rough=.78; S.f0=vec3(.026);
    if(ti==0){
      float r=length(vO.yz), a=atan(vO.y,vO.z);
      float speed=abs(uSpin[(vL.z>1.3?2:0)+(vL.x>0.?1:0)]);
      if(r>.302){
        float grooves=smoothstep(.002,.006,abs(abs(vO.x)-.034));
        float blocks=smoothstep(.10,.20,abs(fract(a*(88./(2.*PI))+abs(vO.x)*9.)-.5));
        // Når et mønster har passert på én eksponering, vises middelverdien.
        float tread=grooves*mix(blocks,.70,smoothstep(1.,12.,speed));
        S.alb*=.30+.70*tread; S.ao*=.5+.5*tread;
      } else {
        float ring=abs(abs(r-.267)-.024);
        S.alb*=1.+.6*(1.-smoothstep(.0006,.0028,ring)); S.rough=.63;
      }
    }
  }
  else if(mt==7){ S.alb=vec3(.33,.34,.35); S.f0=vec3(.12); S.rough=.42; }
  else if(mt==8){ S.alb=vec3(.14,.15,.16); S.f0=vec3(.58,.61,.64); S.rough=.26; bp=vec4(vO*40.,.03); }
  else if(mt==9){ if(A.a<.5) discard; S.alb=A.rgb*.8; S.rough=ti==1?.32:.45; if(ti==1) em=A.rgb*uLamps.w*.10*step(0.,vO.z-2.); }
  else if(mt==10){ vec3 c=A.rgb; S.alb=c*.62; S.rough=.16; float l=lum(c); em=c*(ti==1?vec3(1.):uDash)*uGlow.x*(ti==2?.35:1.)*smoothstep(.12,.5,l); if(ti==1&&c.g>c.r*1.5) em+=c*vec3(.35,1.,.5)*(.25+uGlow.x*1.2); S.f0=vec3(.05); }
  else if(mt==11){ S.rough=.62; bp=vec4(vL*26.,.20); S.alb=tint*(.85+.3*nz.x); S.f0=vec3(.035); }
  else if(mt==12){ vec2 q=vec2(vL.x+vL.y,vL.z-vL.y)*420.; float w=.5+.25*(sin(q.x)+sin(q.y)); S.alb=tint*(.55+.8*w)*(.8+.4*nz.y); S.rough=.95; S.wrap=.15; S.f0=vec3(.02); if(abs(fract((vL.x+.02)*22.)-.5)<.06&&ti==4) S.alb*=.45; }
  else if(mt==13){ S.rough=ti==7?.60:.44; bp=vec4(vO*28.,ti==7?.16:.12); S.alb=tint*(.8+.4*nz.x); }
  else if(mt==14){ S.rough=1.; S.alb=tint*(.6+.8*texture(uNoise,vL.xz*24.).z); S.f0=vec3(.01); }
  else if(mt==15){ S.rough=.92; S.alb=tint*(.92+.12*texture(uNoise,vL.xz*30.+vL.yy*vec2(27.,-19.)).y); S.f0=vec3(.02); S.wrap=.2; }
  else if(mt==17){ vec3 c=ti==6?vec3(.8):A.rgb; S.alb=c*c*.92; S.rough=.96; S.f0=vec3(.015); S.wrap=.3; S.trans=.15; bp=vec4(vO*38.,.55); }
  else if(mt==18){ S.alb=ti==6?vec3(.7):vec3(.95,.20,.02); em=S.alb*uGlow.x*(ti==6?.35:1.5)+S.alb*.02; S.rough=.4; }
  else if(mt==19){ S.alb=vec3(.004); S.rough=.9; S.f0=vec3(.01); }
  else if(mt==20){ if(A.a<.5) discard; S.alb=A.rgb*.85; S.rough=.6; S.trans=.3; S.wrap=.3; }
  else if(mt==21){ float r=sin(vO.z*150.); S.alb=tint*(.75+.4*nz.x)*(.86+.14*r); S.rough=.62; bp=vec4(vO*17.,.30); S.wrap=.2; S.f0=vec3(.03); }
  else if(mt==22){ S.alb=vec3(.012); S.rough=.35; S.N=normalize(N+vec3(sin(atan(vO.x,vO.y)*30.)*.08)); }
  else if(mt==23){ S.alb=vec3(.88,.53,.32)*pow(lum(A.rgb),1.26); S.rough=.54; bp=vec4(vO*34.,.14); }
  if(bp.w>0.) S.N=bump(N,bp.xyz,bp.w);
#if !INNE
  if((mt==6&&ti==0)||mt==7||(mt==8&&vL.z<3.)){
    S.ao*=1.-.70*smoothstep(.36,.63,vL.y);
    if(mt!=6){
      // Demp flimring i eikene ved hjulspinn, også når bilen står stille.
      float speed=abs(uSpin[(vL.z>1.3?2:0)+(vL.x>0.?1:0)]);
      float blur=smoothstep(8.,90.,speed)*smoothstep(.045,.12,length(vO.yz));
      S.rough=mix(S.rough,.58,blur);
      S.ao=mix(S.ao,.56,.40*blur);
    }
  }
#endif
#endif
#if INNE
  mat3 inn=transpose(uRot); float w=dot(N,uSunDir)>-.3||S.trans>0.?win(vL+inn*N*.01,inn*uSunDir):0., sh=w>.003?w*sunShadow(vP+uSunDir*1.9,uSunDir,jit)*.90:0.;
  vec3 dif=uSunCol*sh*sat((dot(S.N,uSunDir)+S.wrap)/(1.+S.wrap)), spc=uSunCol*sh*specBRDF(S.N,V,uSunDir,S.rough,S.f0);
#if KUNSTLYS
  lampLight(S,dif,spc);
#endif
  vec3 g=vL-vec3(-.36,.95,.99), dash=uDash*uGlow.x*(.0022/(dot(g,g)+.012))*sat(dot(inn*S.N,-normalize(g))*.6+.4), R=reflect(-V,S.N); float ru=smoothstep(.16,.5,S.rough), rv=.34; if(ru<1.) rv=mix(win(vL,inn*R),rv,ru); /* matte flater ser hele kupeen på en gang, ikke omrisset av hver rute */ vec3 es=envSpec(R,max(S.rough,.12))*envBRDF(S.f0,S.rough,sat(dot(S.N,V)))*mix(.06,1.,rv)*S.ao*uTnK.w;
  oC=vec4(S.alb*(dif/PI+((vAmb*mix(4.6,1.5,sat(uGlow.x*2.-.25))+vRom)*uTnK.w+uTnK.rgb*.15+uGlow.z*vec3(1.,.93,.8))*S.ao+dash)+spc+es+S.alb*uSunCol*sh*S.trans*.15+em,1.-max(uTaa,uFly));
#else
#if SEASON==0
  if(mt<6||(mt==6&&ti==9)){ // veisalt bak hjulbuene og skitten snø langs kanalene
    vec2 q=vec2(vL.z+.85*vL.x,vL.y); vec4 grit=texture(uNoise,q*vec2(6.,16.));
    float z=vL.z-step(2.4,vL.z)*2.642;
    float spray=smoothstep(.18,.39,z)*(1.-smoothstep(.40,1.25,z));
    float line=.33+.18*spray+.11*smoothstep(3.45,3.8,vL.z)+.13*(nz.w-.5);
    float k=(1.-smoothstep(line-.22,line+.26,vL.y))*(.09+.25*grit.y+.17*nz.z)*uSnowCar;
#if DEL==1
    if(mt>3) k*=.15; coat*=1.-k;
#endif
    S.alb=mix(S.alb,vec3(.36,.35,.33),k); S.rough=mix(S.rough,.9,k); }
#endif
  float sh=sunShadow(vP+N*.02,N,jit); vec3 c;
#if DEL==1
  vec3 R=reflect(-V,N), rf=refl(vP+N*.04,R,jit); if(mt==3) c=rf*S.f0*mix(.35,1.,vAo)+uSunCol*sh*specBRDF(N,V,uSunDir,.14,S.f0);
  else {
    c=shade(S,sh,jit);
    vec3 f=envBRDF(vec3(.048),.11,sat(dot(N,V)));
    float so=mix(1.,smoothstep(-.35,.25,R.y),.55);
    // Bredere glans der normalene varierer mye innenfor en piksel.
    float rough=clamp(.12+.8*length(fwidth(N)),.12,.34);
    c=c*(1.-f.x*.8)+(rf*f*so*S.ao+uSunCol*sh*specBRDF(N,V,uSunDir,rough,vec3(.04)))*coat;
  }
#else
  c=shade(S,sh,jit);
#endif
  oC=vec4(fog(c+em,vP),1.-max(uTaa,uFly));
#endif
}
#endif`,np=(e,t)=>e===16?3:t?0:e===2?2:+(e===0||e>2&&e<6);function rp(e,t,n,r,i){let a=i===2;return V(ep,tp,{...e,...t},{def:{SEASON:n,INNE:+r,DEL:i,NAER:1},side:a?0:2,...a?{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}:{}})}var ip=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function ap(e,t,n,r,i,a){let o=1e3,s=0;if(i>1e-4){let e=(1.375-t)/i;e>0&&e<o&&(o=e)}if(i<-1e-4){let e=(.955-t)/i;if(e>=0&&e<o&&(o=e),t<.955)return 0}if(Math.abs(r)>1e-4){let c=(Math.sign(r)*.665-e)/r;if(c>-.02&&c<o){o=Math.max(c,0);let e=t+i*o,r=n+a*o;s=ip(.965,1.015,e)*ip(1.35,1.3,e)*(ip(.86+(e-1)*.75,.92+(e-1)*.75,r)*ip(1.58,1.54,r)+ip(1.65,1.69,r)*ip(2.36,2.32,r))}}{let c=.756*i-.654*a,l=-((t-1)*.756-(n-.533)*.654)/c;if(c>1e-4&&l>-.02&&l<o){o=Math.max(l,0);let n=Math.abs(e+r*o),a=t+i*o;s=ip(.985,1.02,a)*ip(1.4,1.365,a)*ip(.7-(a-1)*.27,.655-(a-1)*.27,n)}}{let c=.756*i+.62*a,l=-((t-1.03)*.756+(n-2.92)*.62)/c;if(c>1e-4&&l>0&&l<o){let n=Math.abs(e+r*l),a=t+i*l;s=ip(1.02,1.07,a)*ip(1.39,1.35,a)*ip(.64,.58,n)}}return s}var op=[[-.18,14,.42],[0,14,.42],[.18,14,.42],[.5,6,.32],[.76,6,.32]].flatMap(([e,t,n],r)=>Array.from({length:t},(i,a)=>{let o=(a+r*.37)*2*Math.PI/t+.26;return[Math.sin(o)*Math.cos(e),Math.sin(e),-Math.cos(o)*Math.cos(e),n/t]})),sp=(e=0,t=0,n=0)=>new H(e,t,n),cp=()=>new ft;async function lp(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await t.arrayBuffer(),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a=i.n,o=4+r,s=e=>{let t=n.slice(o,o+e);return o+=e,t},c=W(new nr);c.setAttribute(`position`,new X(new Float32Array(s(a*12)),3)),c.setAttribute(`nrm`,new X(new Int8Array(s(a*4)),4,!0)),c.setAttribute(`uv`,new X(new Float32Array(s(a*8)),2));let l=new X(new Uint8Array(s(a*4)),4);return l.gpuType=z,c.setAttribute(`m`,l),c.setIndex(new X(new Uint32Array(s(i.ni*4)),1)),{geo:c,parts:i.parts,J:i}}function up(e,t,n){let r=e.geo.userData.flater??=new Map,i=`${t[0]}|${+n}`,a=r.get(i);if(a)return a;let o=e.geo.index.array,s=e.geo.getAttribute(`m`).array,c=[[],[],[],[]],l=[];for(let e=t[1];e<t[1]+t[2];e+=3)c[np(s[o[e]*4],n)].push(o[e],o[e+1],o[e+2]);let u=t[1];return c.forEach((e,t)=>{e.length&&(o.set(e,u),l.push([t,u,e.length]),u+=e.length)}),e.geo.index.needsUpdate=!0,r.set(i,l),l}var dp=sp(-.36,.905,1.115),fp=sp(0,.438,.899).normalize(),pp=-Math.asin(fp.y),mp=sp(0,.481,-.416).normalize(),hp=[sp(-.45,.985,.575),sp(.1,.985,.515)],gp=sp(.012,1.288,1.094),_p=sp(...ff.wr),em=Y+`in vec3 position; in vec4 nrm; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP, vL, vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=position; vN=mat3(modelMatrix)*nrm.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,tm=Y+n+r+G+`
in vec3 vP, vL, vN; uniform vec4 uWipe; uniform vec4 uWet; // viskervinkel 0/1, forrige; mengde snø, regn, is, fart
uniform sampler2D tDots;
void main(){ vec3 V=normalize(uCam-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 d=-V; float a=0.; vec3 c=vec3(0.);
  if(vL.z>1.3||abs(vL.x)>.735){ oC=vec4(0.); return; } bool fr=vL.z<1.03&&abs(vL.x)<.72&&vL.y<1.42&&(vL.y-1.)*1.156>(vL.z-.76);
  vec4 n=texture(uNoise,vL.xy*2.1), n2=texture(uNoise,vL.xy*vec2(9.,7.)); float sun=dot(d,uSunDir);
  float dust=(.35+.9*n.x*n2.y)*.016; vec3 sc=uSunCol*(pow(sat(sun),6.)*.10+pow(sat(sun),60.)*.55)*uShadowOn; c+=sc*dust*3.; a+=dust*.35;
  if(fr){ vec2 q=vec2(vL.x,length(vec2(vL.y-1.,vL.z-.533))); float e=min(min(q.y-.015,.60-q.y),(.70-q.y*.17)-abs(q.x)); vec2 w0=q-vec2(-.45,.02), w1=q-vec2(.10,-.005); float r0=length(w0), r1=length(w1), a0=atan(w0.y,w0.x), a1=atan(w1.y,w1.x); 
    float in0=smoothstep(.045,.06,r0)*smoothstep(.54,.53,r0)*step(0.,a0)*smoothstep(1.95,1.9,a0), in1=smoothstep(.045,.06,r1)*smoothstep(.54,.53,r1)*step(0.,a1)*smoothstep(1.95,1.9,a1); float swept=max(in0,in1);
    float ice=uWet.z*sat(smoothstep(.10,-.01,e+(n.y-.5)*.11)*1.2*(1.-swept*.92)+(1.-swept)*(.10+.35*smoothstep(.45,.8,n.z*.6+n2.x*.4))); float fern=.55+.9*n2.w*n2.z; ice*=fern;
    vec3 amb=irradiance(N)*uAmb*.9+irradiance(-N)*uAmb*.5; vec3 ic=vec3(.80,.86,.95)*(amb+uSunCol*uShadowOn*.10); vec3 dl=vec3(0.),ds=vec3(0.); Surf S; S.P=vP; S.N=N; S.V=V; S.alb=vec3(1.); S.rough=.5; S.f0=vec3(.04); S.ao=1.; S.trans=0.; S.wrap=.8;
#if KUNSTLYS
    lampLight(S,dl,ds);
#endif
    ic+=dl*.16; ice=sat(ice)*.80; c=mix(c,ic,ice); a=a+(1.-a)*ice;
    // fnugg eller dråper: hver celle har egen fødselstid; viskeren nullstiller det den har passert
    float am=max(uWet.x,uWet.y); if(am>.01){ for(int k=0;k<2;k++){ vec2 g=q*(k==0?46.:78.)+float(k)*7.3; vec2 i=floor(g); vec3 h=hash3(i+float(k)*19.); vec2 o=fract(g)-.5-(h.xy-.5)*.6; float life=fract(uTime*(.05+.08*h.z)+h.x); float inw=0.; vec2 pc=(i+.5+(h.xy-.5)*.6-float(k)*7.3)/(k==0?46.:78.); vec2 p0=pc-vec2(-.45,.02), p1=pc-vec2(.10,-.005); float A0=atan(p0.y,p0.x), A1=atan(p1.y,p1.x); bool z0=length(p0)<.535&&length(p0)>.05&&A0>0.&&A0<1.9, z1=length(p1)<.535&&length(p1)>.05&&A1>0.&&A1<1.9;
        float since=1e3; if(z0) since=min(since,uWipe.y<A0? uWipe.z+(A0-0.)*.0 : uWipe.z); if(z1) since=min(since,uWipe.z); float t=life/(.05+.08*h.z); if((z0||z1)&&t>since) continue; if(h.y>am*(z0||z1?1.:1.25)) continue;
        float rr=(uWet.y>uWet.x?.16+.16*h.z:.20+.16*h.x)*smoothstep(0.,.02,life)*smoothstep(1.,.75,life); float dd=length(o*vec2(1.,uWet.y>uWet.x?.8:1.)); float m=smoothstep(rr,rr*.55,dd); if(m<=0.) continue; if(uWet.x>=uWet.y){ vec3 sn=(amb*1.1+dl*.25+uSunCol*uShadowOn*.12); m*=.72*(.6+.6*n2.x); c=mix(c,sn,m); a=a+(1.-a)*m; } else { vec3 nn=normalize(N+(uYaw.w*0.+vec3(o.x,o.y,0.))*2.6); c=mix(c,envSpec(refract(d,nn,.75),.2)*.9+ds*.3,m*.75); a=a+(1.-a)*m*.75; } } }
  }
  oC=vec4(c,a); }`,nm=class{root=new L;rute=new L;e;T={};drop=0;C;id=``;spec;season=0;ready=!1;all=[];glass;shadow=[];files=new Map;inside=!0;wheel=0;wipe=0;wipers=0;since=0;gx=0;gz=0;vx=0;vz=0;hv=0;hh=0;night=0;lights={low:0,high:0,brake:0,rev:0};world=cp();inv=cp();constructor(e){this.e=e,this.C={uRot:{value:new K},uSnowCar:{value:.8},uTaa:{value:0},uPaint:{value:new o(.13,.007,.008)},uFlake:{value:new H(.05,.05,.05)},uDash:{value:new o(.62,1,.7)},uGlow:{value:new H(0,0,0)},uLamps:{value:new U},uSpin:{value:new U},tAtlas:{value:null},tLyk:{value:null},uEye:{value:sp(-.36,1.205,1.55)},uWipe:{value:new U},uWet:{value:new U},tDots:{value:null}},this.root.matrixAutoUpdate=this.rute.matrixAutoUpdate=!1,e.rute.add(this.rute)}file(e){let t=this.files.get(e);return t||(t=lp(`car/${e}.bin`),this.files.set(e,t)),t}async load(e,t,n){let r=t===0?`vott`:`hanske`,i=e.model,[a,o,s,c,l,u,d]=await Promise.all([this.file(i),this.file(`${i}_hjul`),this.file(`${i}_inne`),this.file(`${r}_v`),this.file(`${r}_h`),this.C.tLyk.value?null:gt(`car/lykter.avif`),t===0?void 0:gt(`car/hanske.avif`)]);for(let e of[this.root,this.rute])for(let t of[...e.children])e.remove(t);for(let e of this.shadow)this.e.shadowRoot.remove(e);for(let e of this.all)for(let t of e.nett)t.material.dispose();this.all=[],this.shadow=[],this.spec=e,this.id=i,this.season=t,this.drop=e.turbo?.0377:0;let f=this.C,p=e.turbo!==null;u&&(f.tLyk.value=tt(u,{srgb:!0,repeat:!0,aniso:4})),f.tAtlas.value?.dispose();let m=p?260:220;f.tAtlas.value=tt(function(e){let t=document.createElement(`canvas`);t.width=2048,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#0a0a0a`,n.fillRect(0,0,2048,1024),n.textAlign=`center`,n.textBaseline=`middle`;let r=(e,t)=>{let[r,i,a,o]=mf[e];n.save(),n.beginPath(),n.rect(r,i,a-r,o-i),n.clip(),n.translate(r,i),t(a-r,o-i),n.restore()},i=(e,t,r,i,a=`#e9ece6`,o=600,s=`Barlow Condensed`)=>{n.font=`${o} ${i}px "${s}"`,n.fillStyle=a,n.fillText(e,t,r)};r(`instr`,(t,r)=>{let a=t/.414,o=e=>(e+.585)*a,s=e=>(1.01-e)*r/.13,c=n.createLinearGradient(0,0,0,r);c.addColorStop(0,`#0c0d0d`),c.addColorStop(1,`#101111`),n.fillStyle=c,n.fillRect(0,0,t,r);let l=(e,t,r,a,o,s,c,l,u=9e9,d=1)=>{n.save(),n.translate(e,t),n.beginPath(),n.arc(0,0,r*1.05,0,7),n.fillStyle=`#070808`,n.fill(),n.lineWidth=2.5,n.strokeStyle=`#2b2e2e`,n.stroke();for(let e=0;e<=a*o;e++){let t=e/(a*o),f=gf(s+(c-s)*t),p=e%o===0,m=r*.97,h=r*(p?.83:.9);n.beginPath(),n.moveTo(Math.cos(f)*h,Math.sin(f)*h),n.lineTo(Math.cos(f)*m,Math.sin(f)*m),n.lineWidth=(p?5:2.4)*d,n.strokeStyle=e/o>=u?`#ff3b1e`:`#eef1ea`,n.stroke(),p&&i(l(e/o),Math.cos(f)*r*.67,Math.sin(f)*r*.67,r*.185,e/o>=u?`#ff5638`:`#eef1ea`,600)}n.restore()},u=hf.fart,d=hf.turtall,f=.056*a,p=Math.round(e.fart/20);l(o(u.x),s(u.y),f,p,4,u.a0,u.a1,e=>String(e*20)),i(`km/h`,o(u.x),s(u.y)-f*.34,24,`#c9cec4`,500),l(o(d.x),s(d.y),f,e.turtall,5,d.a0,d.a1,e=>String(e),e.rodt);{let t=[o(d.x),s(d.y)];n.beginPath(),n.arc(t[0],t[1],f*.985,gf(d.a0+(d.a1-d.a0)*e.rodt/e.turtall),gf(d.a1)),n.lineWidth=9,n.strokeStyle=`#e2331b`,n.stroke(),i(`x 1000`,t[0],t[1]-f*.3,20,`#c9cec4`,500),i(`r/min`,t[0],t[1]+f*.36,22,`#c9cec4`,500)}n.fillStyle=`#050505`,n.fillRect(o(u.x)-74,s(u.y)+f*.3,148,34),n.strokeStyle=`#333`,n.lineWidth=2,n.strokeRect(o(u.x)-74,s(u.y)+f*.3,148,34),i(`24 187`,o(u.x)-14,s(u.y)+f*.3+18,32,`#f2f2ee`,600),n.fillStyle=`#f2f2ee`,n.fillRect(o(u.x)+44,s(u.y)+f*.3+2,28,30),i(`6`,o(u.x)+58,s(u.y)+f*.3+18,32,`#111`,600);for(let[e,t,r]of[[`bensin`,[`T`,`½`,`F`],0],[`temp`,[`C`,``,`H`],1]]){let c=hf[e],l=o(c.x),u=s(c.y)+26,d=.0265*a;n.save(),n.beginPath(),n.arc(l,u,d*.98,gf(c.a0),gf(c.a1)),n.lineWidth=3,n.strokeStyle=`#eef1ea`,n.stroke();for(let e=0;e<=4;e++){let a=gf(c.a0+(c.a1-c.a0)*e/4),o=Math.cos(a),s=Math.sin(a),f=r?e===4:e===0;n.beginPath(),n.moveTo(l+o*d*(e%2?.88:.78),u+s*d*(e%2?.88:.78)),n.lineTo(l+o*d,u+s*d),n.lineWidth=f?8:4,n.strokeStyle=f?`#ff3b1e`:`#eef1ea`,n.stroke(),e%2==0&&i(t[e/2],l+o*d*.56,u+s*d*.56,24,f?`#ff5638`:`#eef1ea`)}n.strokeStyle=`#c9cec4`,n.lineWidth=2.6,n.beginPath(),r?(n.moveTo(l-3,u-14),n.lineTo(l-3,u+8),n.moveTo(l-14,u+14),n.lineTo(l+14,u+14),n.moveTo(l-3,u-9),n.lineTo(l+6,u-9),n.moveTo(l-3,u-2),n.lineTo(l+6,u-2)):(n.rect(l-10,u-10,13,22),n.moveTo(l+3,u-4),n.lineTo(l+9,u),n.lineTo(l+9,u+9)),n.stroke(),n.restore()}[[`#1c3a1e`,`◄`],[`#3a1410`,`P`],[`#3a1410`,`OLJE`],[`#3a1410`,`BATT`],[`#14264a`,`FJERN`],[`#1c3a1e`,`►`]].forEach(([e,a],o)=>{let s=t*.5+(o-2.5)*46;n.fillStyle=e,n.beginPath(),n.roundRect(s-19,r-33,38,22,4),n.fill(),i(a,s,r-21,a.length>2?13:17,`rgba(255,255,255,.30)`,600)})}),r(`radio`,(e,t)=>{n.fillStyle=`#101112`,n.fillRect(0,0,e,t),n.strokeStyle=`#2c2e30`,n.lineWidth=4,n.strokeRect(3,3,e-6,t-6),n.fillStyle=`#060807`,n.fillRect(150,18,e-300,58),n.fillStyle=`#0c1a12`,n.fillRect(154,22,e-308,50),i(`NRK P1  ØSTFOLD`,e/2-34,48,34,`#7dffb0`,600),i(`ST`,e-176,48,24,`#7dffb0`,500),n.fillStyle=`#030303`,n.fillRect(150,88,e-300,40),n.strokeStyle=`#303234`,n.lineWidth=2,n.strokeRect(150,88,e-300,40),i(`AUTO REVERSE   STEREO CASSETTE`,e/2,108,18,`#7d8286`,500);for(let e=0;e<6;e++){let t=162+e*47;n.fillStyle=`#1d1f21`,n.beginPath(),n.roundRect(t,138,40,28,4),n.fill(),i(String(e+1),t+20,153,20,`#e8ebe6`)}for(let[t,n]of[[70,`VOL`],[e-70,`TUNE`]])i(n,t,160,18,`#a9aeb0`,500)}),r(`varme`,(e,t)=>{n.fillStyle=`#0d0e0f`,n.fillRect(0,0,e,t);let r=[118,300,482],a=t*.5,o=(e,t,r,i,o,s)=>{n.beginPath(),n.arc(e,a,t,gf(r),gf(i)),n.strokeStyle=o,n.lineWidth=s,n.stroke()};for(let e=0;e<24;e++){let t=e/24;o(r[0],76,-130+260*t,-130+260*(t+.045),`rgb(${40+215*t|0},${70-20*t|0},${220-200*t|0})`,9)}for(let e=0;e<=4;e++){let t=gf(-110+55*e);i(String(e),r[1]+Math.cos(t)*82,a+Math.sin(t)*82,30,`#eef1ea`)}n.strokeStyle=`#eef1ea`,n.lineWidth=3.4;for(let e=0;e<5;e++){let t=gf(-110+55*e),i=r[2]+Math.cos(t)*82,o=a+Math.sin(t)*78;n.beginPath(),n.arc(i,o-5,5,0,7),n.moveTo(i,o),n.lineTo(i,o+9),n.lineTo(i+8,o+9),e%2&&(n.moveTo(i-16,o-4),n.lineTo(i-8,o-4)),e>1&&(n.moveTo(i-14,o+12),n.lineTo(i-5,o+12)),n.stroke()}n.strokeStyle=`#2a2c2e`,n.lineWidth=4,n.strokeRect(3,3,e-6,t-6)}),r(`brytere`,(e,t)=>{n.fillStyle=`#0b0c0d`,n.fillRect(0,0,e,t);let r=e/5;for(let e=0;e<5;e++){let i=e*r+6,a=n.createLinearGradient(0,8,0,t-8);if(a.addColorStop(0,`#222527`),a.addColorStop(.48,`#17191a`),a.addColorStop(.52,`#0f1011`),a.addColorStop(1,`#191b1c`),n.fillStyle=a,n.beginPath(),n.roundRect(i,8,r-12,t-16,6),n.fill(),n.save(),n.translate(i+r/2-6,t*.36),n.lineWidth=3.2,n.strokeStyle=e===2?`#ff4a30`:`#eef1ea`,n.beginPath(),e===2)n.moveTo(0,-15),n.lineTo(17,13),n.lineTo(-17,13),n.closePath(),n.moveTo(0,-5),n.lineTo(8,8),n.lineTo(-8,8),n.closePath();else if(e===0||e===1){n.rect(-17,-11,34,22);for(let e of[-8,0,8])n.moveTo(e,8),n.quadraticCurveTo(e+5,2,e,-2),n.quadraticCurveTo(e-5,-5,e,-9)}else if(e===3){n.arc(-3,0,10,Math.PI/2,-Math.PI/2),n.closePath();for(let e of[-7,0,7])n.moveTo(4,e),n.lineTo(18,e+2)}else n.moveTo(-14,8),n.lineTo(-10,-8),n.lineTo(8,-8),n.lineTo(14,8),n.closePath(),n.moveTo(-6,0),n.lineTo(8,0);n.stroke(),n.restore(),n.fillStyle=e===2?`#5a1c14`:`#3a3d20`,n.fillRect(i+r/2-14,t-26,16,5)}});{let[e,t,r,i]=mf.gran;n.clearRect(e,t,r-e,i-t)}r(`gran`,(e,t)=>{let r=[[.5,.015],[.6,.13],[.565,.15],[.72,.31],[.66,.325],[.84,.5],[.76,.515],[.95,.72],[.6,.745],[.6,.8],[.92,.8],[.92,.985]],a=[...r,...r.map(([e,t])=>[1-e,t]).reverse()];n.beginPath(),a.forEach(([r,i],a)=>a?n.lineTo(r*e,i*t):n.moveTo(r*e,i*t)),n.closePath(),n.fillStyle=`#ffffff`,n.fill(),n.save(),n.translate(e/2,t*.5),n.scale(.94,.965),n.translate(-e/2,-t*.5),n.beginPath(),a.forEach(([r,i],a)=>a?n.lineTo(r*e,i*t):n.moveTo(r*e,i*t)),n.closePath();let o=n.createLinearGradient(0,0,0,t);o.addColorStop(0,`#0f7a3c`),o.addColorStop(1,`#0a5a2c`),n.fillStyle=o,n.fill(),n.restore(),n.fillStyle=`#f6d22e`,n.fillRect(e*.19,t*.515,e*.62,t*.105),i(`EIDSBERG`,e/2,t*.57,33,`#0b4a26`,700),i(`GRAN`,e/2,t*.43,38,`#ffffff`,700),i(`frisk skoglukt`,e/2,t*.895,24,`#ffffff`,500)}),_f(t,e.skilt);for(let t of[`modell`,`bakmerke`])r(t,(r,i)=>{n.fillStyle=`#101215`,n.fillRect(0,0,r,i);let a=n.createLinearGradient(0,0,0,i);for(let[e,t]of[[0,`#969ba5`],[.4,`#fff`],[.49,`#b5becb`],[.51,`#888d96`],[1,`#ebecee`]])a.addColorStop(e,t);n.translate(r/2,i*.56),n.transform(1,0,e.sport?-.16:0,1,0,0),n.font=`bold 91px sans-serif`,n.fillStyle=a,n.fillText(t===`bakmerke`?`V O L V O`:e.sport?`240 TURBO`:`240 GL`,0,0,r-28)});return r(`volvo`,(e,t)=>{n.fillStyle=`#1d2024`,n.fillRect(0,0,e,t),n.strokeStyle=`#55585b`,n.lineWidth=6,n.strokeRect(4,4,e-8,t-8),n.font=`bold 118px serif`,n.fillStyle=`#c8cccd`,n.fillText(`VOLVO`,e/2,t*.55,e-42)}),r(`emblem`,(e,t)=>{n.clearRect(0,0,e,t),n.beginPath(),n.arc(e/2,t/2,e*.46,0,7),n.fillStyle=`#1b1d1f`,n.fill(),n.lineWidth=7,n.strokeStyle=`#b9bec2`,n.stroke(),n.fillStyle=`#c9ced2`;for(let[r,i]of[[.24,.1],[.36,.15],[.49,.2]])n.beginPath(),n.moveTo(e/2,t*(r-.07)),n.lineTo(e*(.5+i),t*(r+.13)),n.lineTo(e*(.5-i),t*(r+.13)),n.closePath(),n.fill();n.fillRect(e*.465,t*.6,e*.07,t*.13),i(`EIDSBERG`,e/2,t*.82,20,`#c9ced2`,600)}),n.save(),n.translate(1870,482),n.fillStyle=`#0d0e0e`,n.fillRect(0,0,170,172),n.translate(85,86),n.scale(.4,1.65),i(e.merke,0,0,92,`#cfd4d6`,600),n.restore(),r(`brikke`,(e,t)=>{n.fillStyle=`#d9dcdd`,n.fillRect(0,0,e,t),n.fillStyle=`#17407c`,n.fillRect(0,t*.62,e,t*.38),i(`BOMBRIKKE`,e/2,t*.32,44,`#17407c`,700),i(`Trafikant Øst`,e/2,t*.81,26,`#ffffff`,500)}),e.hanske?r(`votter`,(t,r)=>n.drawImage(e.hanske,0,0,t,r)):r(`votter`,(e,t)=>{let r=e/64,i=t/60,a=(e,t)=>{let n=Math.abs(e),r=Math.abs(t);if(n>6||r>6||n+r<1)return!1;let i=Math.max(n,r),a=Math.min(n,r);return i<=6&&a>=1&&(a<=i-1&&a<=3&&i+a<=8&&i-a<=5&&a>=i-5||n===r&&n>1&&n<=4)},o=(e,t)=>{let n=59-t;if(n<17)return n%6<2||n>13&&(e+n)%2==0;if(n<20)return n===18;if(n>54)return(e+t)%4<2;let r=e%16,i=(n-20)%16;return a(r-7.5>0?r-7:r-8,i-7.5>0?i-7:i-8)||(r===0||r===15)&&i%4<2||i===15&&r%4<2};for(let e=0;e<60;e++)for(let t=0;t<64;t++){let a=o(t,e),s=(Math.sin(t*12.9+e*78.2)*43758.5%1+1)%1,c=t*r,l=e*i,u=a?[22+s*10,22+s*9,26+s*10]:[214+s*22,208+s*20,192+s*20];n.fillStyle=`rgb(${u.map(e=>e*.72|0).join()})`,n.fillRect(c,l,r+1,i+1),n.strokeStyle=`rgb(${u.map(e=>e|0).join()})`,n.lineWidth=r*.42,n.lineCap=`round`,n.beginPath(),n.moveTo(c+r*.18,l+i*.08),n.lineTo(c+r*.5,l+i*.92),n.lineTo(c+r*.82,l+i*.08),n.stroke()}}),t}({hanske:d,fart:m,turtall:p?8:7,rodt:p?7:6,skilt:n,merke:e.navn,sport:p}),{srgb:!0,aniso:8}),d?.close(),this.top=m,this.rev=p?8e3:7e3,f.uFlake.value.set(p?.022:.013,p?.035:.012,p?.068:.012),f.uPaint.value.setRGB(...p?[.012,.047,.196]:[.242,.009,.012],dn),f.uDash.value.setRGB(...p?[1,.56,.22]:[.66,1,.72],dn);let h=(e,t,n)=>{let r=W(new nr);for(let t of[`position`,`nrm`,`uv`,`m`,`amb`])e.geo.getAttribute(t)&&r.setAttribute(t,e.geo.getAttribute(t));return r.setIndex(e.geo.index),r.setDrawRange(t,n),r},g=V(`precision highp float; in vec3 position; uniform mat4 modelViewMatrix, projectionMatrix; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`precision highp float; layout(location=0) out vec4 o; void main(){ o=vec4(1.); }`,{},{side:2}),_=(e,n,r,i=n)=>{let a=e.parts.find(e=>e[0]===n);if(!a)return;r&&this.lys(e,a,i);let o=cp(),s={nett:[],part:i,inne:r,loc:o,fly:{value:0},for:new Float32Array(16)};this.all.push(s);for(let[n,c,l]of up(e,a,r)){let a=new B(h(e,c,l),rp({...this.e.G,...this.T},{...f,uLoc:{value:o},uFly:s.fly},t,r,n));a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.matrix=o,a.renderOrder=n===2?4:/^(hv|hh|av|ah)$/.test(i)?-9:i===`ratt`?-8:r?-7:-5,this.root.add(a),s.nett.push(a)}if(i===`kropp`||i.startsWith(`hjul`)){let t=new B(h(e,a[1],a[2]),g);t.matrixAutoUpdate=!1,t.frustumCulled=!1,t.src=s,this.shadow.push(t),this.e.shadowRoot.add(t)}};_(a,`kropp`,!1);for(let e=0;e<4;e++)_(o,`hjul`,!1,`hjul${e}`);_(a,`glass`,!1,`glassUte`);for(let[e]of s.parts)e.startsWith(`viser`)||_(s,e,e!==`visker0`&&e!==`visker1`);for(let e of[`turtall`,`fart`])_(s,`viser_stor`,!0,`n_${e}`);for(let e of[`bensin`,`temp`])_(s,`viser_liten`,!0,`n_${e}`);_(c,`hand`,!0,`hv`),_(c,`arm`,!0,`av`),_(l,`hand`,!0,`hh`),_(l,`arm`,!0,`ah`);{let e=a.parts.find(e=>e[0]===`glass`),t=W(new nr);t.setAttribute(`position`,a.geo.getAttribute(`position`)),t.setAttribute(`nrm`,a.geo.getAttribute(`nrm`)),t.setIndex(a.geo.index),t.setDrawRange(e[1],e[2]),this.glass=new B(t,V(em,tm,{...this.e.G,...f},{transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:204,blendDst:205})),this.glass.frustumCulled=!1,this.glass.renderOrder=50,this.glass.matrixAutoUpdate=!1,this.rute.add(this.glass)}this.hv=this.hh=0,this.show(this.inside),this.ready=!0}lys(e,t,n){let r=e.geo,i=r.getAttribute(`position`).array,a=`${t[0]}`,o=r.userData.lys??=new Set;if(o.has(a))return;o.add(a);let s=r.getAttribute(`amb`);s||(s=new X(new Int16Array(i.length/3*4),4,!0),r.setAttribute(`amb`,s));let c=n[1]===`h`?1:-1,l=n===`hh`||n===`hv`?this.hand(c,0):n===`ah`||n===`av`?this.arm(this.hand(c,0),c):cp();(function(e,t,n,r,i,a,o){let s=new Uint8Array(e.length/3);for(let c=r;c<r+i;c++){let r=n[c];if(s[r])continue;s[r]=1;let i=e[r*3],l=e[r*3+1],u=e[r*3+2],d=t[r*4],f=t[r*4+1],p=t[r*4+2],m=o[0]*d+o[4]*f+o[8]*p,h=o[1]*d+o[5]*f+o[9]*p,g=o[2]*d+o[6]*f+o[10]*p,_=1/(Math.hypot(m,h,g)||1);m*=_,h*=_,g*=_;let v=o[0]*i+o[4]*l+o[8]*u+o[12]+m*.012,y=o[1]*i+o[5]*l+o[9]*u+o[13]+h*.012,b=o[2]*i+o[6]*l+o[10]*u+o[14]+g*.012,x=0,S=0,C=0,w=0;for(let[e,t,n,r]of op){let i=(m*e+h*t+g*n)*.8+.2;if(i<=0)continue;let a=ap(v,y,b,e,t,n)*i*r;x+=a,S+=a*e,C+=a*t,w+=a*n}let T=e=>Math.round(Math.max(-1,Math.min(1,e/2))*32767);a[r*4]=T(S),a[r*4+1]=T(C),a[r*4+2]=T(w),a[r*4+3]=T(x)}})(i,r.getAttribute(`nrm`).array,r.index.array,t[1],t[2],s.array,l.elements),s.needsUpdate=!0}skilt(e){let t=this.C.tAtlas.value;_f(t.image,e),t.needsUpdate=!0}top=220;rev=7e3;show(e){this.inside=e,(e?this.e.scene:this.e.cockpit).remove(this.root),(e?this.e.cockpit:this.e.scene).add(this.root),this.e.cockpit.visible=e,this.C.uTaa.value=+!e;for(let t of this.all)for(let n of t.nett)t.part===`glassUte`&&(n.visible=!e),/^(hv|av|hh|ah|gran)$/.test(t.part)&&(n.visible=e);this.glass&&(this.glass.visible=e)}seasonal(e,t,n){this.C.uWet.value.set(t.snow,t.rain,t.ice,0),this.night=n,this.C.uSnowCar.value=e===0?.85:0}matrix(e,t){let n=e.lag,r=e.R,i=this.spec,a=i.wb*(1-i.front),o=sp(r[0]*e.wx+r[3]*e.wy+r[6]*e.wz,r[1]*e.wx+r[4]*e.wy+r[7]*e.wz,r[2]*e.wx+r[5]*e.wy+r[8]*e.wz),s=o.length()*n,c=new ot(e.q[0],e.q[1],e.q[2],e.q[3]);return s>1e-6&&c.premultiply(new ot().setFromAxisAngle(o.normalize(),s)),t.compose(sp(e.x+e.vx*n-this.e.ox,e.y+e.vy*n,e.z+e.vz*n-this.e.oz),c,sp(1,1,1)),t.multiply(cp().makeTranslation(0,-i.h-this.drop,-a))}hand(e,t){let n=this.spec.turbo?.176:.193,r=e*1.09+t,i=(this.season===0?-.17:-.52)*e+.62*t;return cp().makeTranslation(dp.x,dp.y,dp.z).multiply(cp().makeRotationX(pp)).multiply(cp().makeRotationZ(e*Math.PI/2-r)).multiply(cp().makeTranslation(e*n,0,0)).multiply(cp().makeRotationY(i))}arm(e,t){let n=sp(_p.x*t,_p.y,_p.z).applyMatrix4(e),r=sp(dp.x+t*.2,1.035,1.59).sub(n),i=r.length(),a=r.normalize(),o=(i*i+.09-.1024)/(2*i),s=Math.sqrt(Math.max(0,.09-o*o)),c=sp(t*.32,-1,0).projectOnPlane(a).normalize(),l=a.multiplyScalar(o).addScaledVector(c,s).normalize(),u=sp(0,1,0).cross(l).normalize(),d=l.clone().cross(u);return cp().makeBasis(u,d,l).setPosition(n)}update(e,t){let n=this.spec,r=this.matrix(e,this.world),i=n.wb*(1-n.front);for(let e of[this.root,this.rute])e.matrix.copy(r),e.matrixWorldNeedsUpdate=!0;this.e.car.copy(r),this.C.uRot.value.setFromMatrix4(r),this.inv.copy(r).invert(),this.e.G.uCarI.value.makeTranslation(0,-this.drop,0).multiply(this.inv);{let e=sp(0,.3,1.4).applyMatrix4(r);this.e.G.uCarC.value.set(e.x,e.y,e.z,1)}let a=(e,t,n)=>cp().makeTranslation(e,t,n),o=(e,t,n,r)=>r.makeTranslation(e.x,e.y,e.z).multiply(cp().makeRotationAxis(t,n)).multiply(a(-e.x,-e.y,-e.z));this.wheel=e.steer*8.6;let s=(e,t)=>Math.max(-t,Math.min(t,e)),c=7.5*t;this.hv+=s(pf(-1,this.wheel)-this.hv,c),this.hh+=s(pf(1,this.wheel)-this.hh,c);let l=this.hand(1,this.hh),u=this.hand(-1,this.hv);{let n=e.ax*-1/.1,r=e.az/.1;for(let e=0;e<2;e++){let e=Math.min(.02,t/2);this.vx+=(n*.8-98.1*Math.sin(this.gx)-1.5*this.vx)*e,this.vz+=(r*.8-98.1*Math.sin(this.gz)-1.7*this.vz)*e,this.gx=s(this.gx+this.vx*e,1.15),this.gz=s(this.gz+this.vz*e,1)}}{let e=this.wipers===2?.85:1.45;(this.wipers||this.wipe>0)&&(this.wipe+=t/e,this.wipe>=1&&(this.wipe=this.wipers?this.wipe%1:0));let n=(1-Math.cos(this.wipe*Math.PI*2))/2*1.86;this.wipe>.45&&this.wipe<.55&&(this.since=0),this.since+=t,this.C.uWipe.value.set(n,n,this.wipers||this.wipe>0?Math.min(e,this.since):this.since,0),this.wa=n}let d=Math.abs((e.W[2].w+e.W[3].w+e.W[0].w+e.W[1].w)/4*n.r*3.6),f=(e,t,n)=>{let r=hf[e],i=r.y-(n?0:.0087),o=(r.a0+(r.a1-r.a0)*Math.max(0,Math.min(1,t)))*Math.PI/180;return a(r.x,i,(e=>.957-(1.02-e)*.1-.042)(i)+.0035).multiply(cp().makeRotationX(-.1)).multiply(cp().makeRotationZ(-o))};this.kmt+=(d-this.kmt)*Math.min(1,t*12),this.rpm+=(e.rpm-this.rpm)*Math.min(1,t*22);for(let r of this.all)switch(r.part){case`hjul0`:case`hjul1`:case`hjul2`:case`hjul3`:{let t=+r.part[4],o=e.W[t],s=t&1;r.loc.copy(a(o.lx,n.r+o.x+this.drop,o.lz+i)).multiply(cp().makeRotationY(-o.st+(s?Math.PI:0))).multiply(cp().makeRotationX(s?o.a+o.w*e.lag:-o.a-o.w*e.lag));break}case`ratt`:o(dp,fp,-this.wheel,r.loc);break;case`hh`:r.loc.copy(l);break;case`hv`:r.loc.copy(u);break;case`ah`:r.loc.copy(this.arm(l,1));break;case`av`:r.loc.copy(this.arm(u,-1));break;case`gran`:r.loc.copy(a(gp.x,gp.y,gp.z)).multiply(cp().makeRotationZ(-this.gx*-1)).multiply(cp().makeRotationX(-this.gz)).multiply(cp().makeRotationY(.25+this.gx*.8)).multiply(a(-gp.x,-gp.y,-gp.z));break;case`visker0`:o(hp[0],mp,-this.wa-.02,r.loc);break;case`visker1`:o(hp[1],mp,-this.wa-.02,r.loc);break;case`girspak`:{let n=[[0,0],[-.1,-.1],[-.1,.12],[0,-.1],[0,.12],[.1,-.1]][Math.max(0,e.gear<0?0:e.gear)]??[.1,.12];this.sx+=(n[0]-this.sx)*Math.min(1,t*14),this.sz+=(n[1]-this.sz)*Math.min(1,t*14),r.loc.copy(a(.005,.515,1.215)).multiply(cp().makeRotationZ(-this.sx*1.4)).multiply(cp().makeRotationX(this.sz*1.4)).multiply(a(-.005,-.515,-1.215));break}case`brekk`:this.hb+=(e.in.hand-this.hb)*Math.min(1,t*16),r.loc.copy(a(-.075,.515,1.62)).multiply(cp().makeRotationX(this.hb*.42)).multiply(a(.075,-.515,-1.62));break;case`n_fart`:r.loc.copy(f(`fart`,this.kmt/this.top,!0));break;case`n_turtall`:r.loc.copy(f(`turtall`,this.rpm/this.rev,!0));break;case`n_bensin`:r.loc.copy(f(`bensin`,.72,!1));break;case`n_temp`:r.loc.copy(f(`temp`,.48,!1))}for(let e of this.all){let t=0,n=e.loc.elements;for(let r=0;r<16;r++)t=Math.max(t,Math.abs(n[r]-e.for[r])),e.for[r]=n[r];e.fly.value=Math.min(1,t*600);for(let t of e.nett)t.matrixWorldNeedsUpdate=!0}for(let e of this.shadow)e.matrix.multiplyMatrices(r,e.src.loc),e.matrixWorldNeedsUpdate=!0;this.C.uSpin.value.set(e.W[0].w,e.W[1].w,e.W[2].w,e.W[3].w);let p=this.e.G,m=this.lights;m.brake=+(e.brakeOn>.05&&e.gear>=0),m.rev=+(e.gear<0),this.C.uLamps.value.set(m.brake,m.rev,m.high,m.low),this.C.uGlow.value.set(m.low*(.1+.5*this.night),0,0);let h=[sp(-.55,.7,-.8).applyMatrix4(r),sp(.55,.7,-.8).applyMatrix4(r)],g=sp(0,-.012,-1).transformDirection(r);for(let e=0;e<2;e++)p.uHeadP.value[e].set(h[e].x,h[e].y,h[e].z,m.high),p.uHeadD.value[e].copy(g);p.uHeadUp.value.set(0,1,0).transformDirection(r);let _=this.night>.1?m.low*3:0;p.uHeadCol.value.setRGB(_,_*.9,_*.74,dn),p.uHeadShOn.value=+(m.low>.5&&this.night>.4),this.e.headOn=_>0;let v=sp(0,.72,3.85).applyMatrix4(r);p.uTailP.value.set(v.x,v.y,v.z,m.low>.5||m.brake?(.2+m.brake*.75)*(this.night>.1?1:.22):0)}wa=0;kmt=0;rpm=800;sx=0;sz=0;hb=0;eye(e,t,n){return sp(e,t,n).applyMatrix4(this.world)}},rm=1/120,im=9.81,am=215e3,om=1.05,sm=[.16,.48,.84],cm=.8,lm=e=>e<0?0:e>1?1:e,um=(e,t,n)=>e<t?t:e>n?n:e,dm=(e,t,n)=>e+(t-e)*n,fm=(e,t,n)=>{let r=lm((n-e)/(t-e));return r*r*(3-2*r)},pm=class{x=0;hv=0;w=0;a=0;st=0;kx=0;ky=0;Fz=0;Fx=0;Fy=0;s=0;vs=0;load=0;h=new or;gx=0;gy=0;gz=0;lx=0;lz=0;cx=0;cy=0;cz=0;air=!1;abs=1},mm=class{s;g;trunks=null;W=[new pm,new pm,new pm,new pm];in={steer:0,gas:0,brake:0,hand:0};setup=`drift`;auto=!0;assist=.85;help=.3;tyre=1;abs=!0;slide=.5;x=0;y=0;z=0;vx=0;vy=0;vz=0;q=[0,0,0,1];wx=0;wy=0;wz=0;R=new Float64Array(9);eng=90;gear=1;shift=0;next=1;cl=0;boost=0;cut=!1;thr=0;steer=0;since=1;hold=0;wf=0;gasOn=0;brakeOn=0;stall=0;bangs=[];time=0;sprakk=0;trygg=[0,0,0];neste=0;nede=0;acc=0;ex=0;ey=0;ez=0;tx=0;ty=0;tz=0;ms=1;xs=[0,0];r0=[0,0];kz=[[0,0],[0,0]];soft=new Map;v=0;vf=0;vr=0;beta=0;ax=0;ay=0;az=0;wall=0;drift=0;head=0;path=0;yawAccel=0;ease=1;fot=1;tak=1e9;ped=0;fri=1;fritt=0;lavfart=0;burnout=!1;frispinn=0;ventPåBremseslipp=!1;constructor(e,t){this.g=t,this.set(e)}set(e){this.s=e,this.ms=e.mass-144;let t=e.wb*(1-e.front),n=e.wb*e.front;[[-e.tf/2,-t],[e.tf/2,-t],[-e.tr/2,n],[e.tr/2,n]].forEach(([e,t],n)=>{this.W[n].lx=e,this.W[n].lz=t});for(let t of[0,1]){let n=this.ms*im*(t?1-e.front:e.front)/2;this.xs[t]=n/e.k[t],this.r0[t]=e.r+(n+36*im)/am;let r=2*Math.sqrt(e.k[t]*n/im);this.kz[t]=[r*e.z[0],r*e.z[1]]}this.eng=e.idle*Math.PI/30}get rpm(){return this.eng*30/Math.PI}get heading(){let e=this.R;return Math.atan2(-e[6],e[8])}get upright(){return this.R[4]}place(e,t,n,r){let i=this.s;this.trygg=[e,t,n,r],this.neste=this.time+1,this.nede=0,this.vx=this.vy=this.vz=this.wx=this.wy=this.wz=0,this.x=e,this.z=t;let a=this.W[0].h.road,o=this.g.f.height(e,t);r===void 0?this.g.road(e,t,o,a):(this.g.road(e,t,r,a),o=this.g.height(e,t,r+.5,a));let s=[Math.sin(n),-Math.cos(n)],c=i.wb/2,l=(n,r)=>{let i=e+n,s=t+r;return this.g.road(i,s,o,a),this.g.height(i,s,o+.5,a)},u=Math.atan2(l(s[0]*c,s[1]*c)-l(-s[0]*c,-s[1]*c),i.wb),d=Math.atan2(l(-s[1]*.7,s[0]*.7)-l(s[1]*.7,-s[0]*.7),1.4),f=-n/2,p=u/2,m=d/2,h=[0,Math.sin(f),0,Math.cos(f)],g=[Math.sin(p),0,0,Math.cos(p)],_=[0,0,Math.sin(m),Math.cos(m)],v=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]];this.q=v(v(h,g),_),this.frame(),this.x=e+this.R[3]*i.h,this.y=o+this.R[4]*i.h+.01,this.z=t+this.R[5]*i.h,this.head=n,this.path=this.drift=this.beta=this.yawAccel=0,this.ease=1,this.burnout=!1,this.frispinn=0,this.ventPåBremseslipp=!1;for(let e of this.W)e.x=e.hv=e.w=e.kx=e.ky=e.Fx=e.Fy=e.s=e.vs=0;this.steer=0,this.gear=this.next=1,this.shift=0,this.eng=i.idle*Math.PI/30,this.boost=0,this.cl=0,this.acc=0,this.bangs.length=0,this.wf=0,this.hold=0}launch(e){let t=this.R;this.vx=-t[6]*e,this.vy=-t[7]*e,this.vz=-t[8]*e;for(let t of this.W)t.w=e/this.s.r;this.wf=e/this.s.r;let n=1;for(;n<this.s.gears.length&&this.ratio(n)*this.wf*30/Math.PI>this.s.red*.7;)n++;this.gear=this.next=n,this.eng=Math.max(this.eng,this.ratio(n)*this.wf),this.cl=1}ratio(e){return(e>0?this.s.gears[e-1]:e<0?-this.s.rev:0)*this.s.final}frame(){let[e,t,n,r]=this.q,i=this.R;i[0]=1-2*(t*t+n*n),i[1]=2*(e*t+r*n),i[2]=2*(e*n-r*t),i[3]=2*(e*t-r*n),i[4]=1-2*(e*e+n*n),i[5]=2*(t*n+r*e),i[6]=2*(e*n+r*t),i[7]=2*(t*n-r*e),i[8]=1-2*(e*e+t*t)}advance(e){for(this.acc+=Math.min(e,.12);this.acc>=rm;)this.tick(),this.acc-=rm}get lag(){return this.acc}tick(){let{W:e,R:t,g:n,s:r}=this,i=this.vx,a=this.vy,o=this.vz;this.time+=rm,this.frame();let s=0;for(let i=0;i<4;i++){let a=e[i],o=-r.h;a.gx=this.x+t[0]*a.lx+t[3]*o+t[6]*a.lz;let c=this.y+t[1]*a.lx+t[4]*o+t[7]*a.lz;a.gz=this.z+t[2]*a.lx+t[5]*o+t[8]*a.lz,n.road(a.gx,a.gz,c,a.h.road),n.sample(a.gx,a.gz,c,a.h),a.gy=a.h.y+(a.h.rough?a.h.rough*(hm(a.gx*2.3,a.gz*2.3)+hm(a.gx*.7+9,a.gz*.7)):0),a.gy-c>1.2&&(s++,a.gy=c-1,a.h.nx=a.h.nz=0,a.h.ny=1)}this.measure(),this.controls(rm),this.outer(),this.collide();for(let e=0;e<5;e++)this.sub(rm/5);let c=1/rm,l=(this.vx-i)*c,u=(this.vy-a)*c,d=(this.vz-o)*c;this.ax+=(l*t[0]+u*t[1]+d*t[2]-this.ax)*.25,this.ay+=(l*t[3]+u*t[4]+d*t[5]-this.ay)*.25,this.az+=(-(l*t[6]+u*t[7]+d*t[8])-this.az)*.25,this.nede=s>2?this.nede+rm:0;let f=!isFinite(this.x+this.y+this.z+this.vx+this.wy+this.q[3]);f||this.nede>.3?(f&&this.sprakk++,this.place(...this.trygg)):this.time>this.neste&&this.upright>.9&&!s&&!e[0].air&&!e[3].air&&(this.neste=this.time+1,this.trygg=[this.x,this.z,this.heading,this.y-r.h])}measure(){let e=this.R;this.vf=-(this.vx*e[6]+this.vy*e[7]+this.vz*e[8]),this.vr=this.vx*e[0]+this.vy*e[1]+this.vz*e[2],this.v=Math.hypot(this.vx,this.vy,this.vz),this.beta=this.v>1.5?Math.atan2(this.vr,Math.abs(this.vf)):0}controls(e){let{s:t,W:n,in:r}=this,i=t.wb*(1-t.front),a=t.gears.length,o=r.gas,s=r.brake,c=Math.abs(this.vf)<.7,l=o>.72&&s>.62&&r.hand<.1&&this.v<2;this.auto&&l&&this.gear<0&&this.vf>-.7&&(this.gear=this.next=1),this.burnout=this.gear===1&&!this.shift&&(l||this.burnout&&o>.4&&s>.08&&r.hand<.1&&this.v<8),this.frispinn=this.burnout&&n[2].vs+n[3].vs>8?1.35:o<.4||r.hand>.1||this.gear!==1||this.v>9?0:Math.max(0,this.frispinn-e);let u=this.burnout||this.frispinn>0;this.burnout?this.ventPåBremseslipp=!0:s<.08&&(this.ventPåBremseslipp=!1),this.auto&&(this.gear>=0&&!this.ventPåBremseslipp&&s>.3&&o<.05&&c&&!this.shift?(this.hold+=e,this.hold>.22&&(this.gear=this.next=-1,this.hold=0)):this.gear<0&&o>.05&&this.vf>-.7?this.gear=this.next=1:this.gear>=0&&(this.hold=0),this.gear<0&&([o,s]=[s,o]));let d=this.setup===`grep`,f=Math.abs(r.steer),p=fm(.12,.65,f),m=fm(.67,.98,o);this.lavfart=t.turbo&&this.assist>.2&&this.gear>0&&!this.burnout?1-fm(8.5,14,this.v):0;let h=d?0:Math.max(r.hand,fm(.55,.96,f)*m*(1-this.lavfart)),g=Math.abs(this.ratio(this.gear)),_=Math.abs(n[2].w+n[3].w)/2,v=Math.max(Math.abs(n[2].w),Math.abs(n[3].w))*t.r-Math.abs(this.vf);if(this.fritt=h,this.fri=dm((.6+.068*this.v)*(1-.72*p),5+.34*this.v,h),this.fot=1-lm(this.assist*1.18)*(Math.abs(this.gear)===1?lm((_*g*30/Math.PI-1800)/800):1)*(1-um(1-(v-this.fri)*.55,.1,1)),this.tak=1e9,this.assist>.2&&g&&!u){let e=0;for(let r=2;r<4;r++){let i=n[r],a=i.h.mu*i.load*this.tyre*t.grip[1];e+=Math.sqrt(Math.max(0,a*a-i.Fy*i.Fy))}let r=.1*p*(1-h)*fm(8,14,this.v);this.tak=e*(1-r)*t.r/g}this.ped=o,this.gasOn=u?o:o*this.ease*this.fot,this.brakeOn=s;let y=fm(.12,.48,Math.abs(this.beta)),b=this.assist+y*um(.85-this.assist,0,.7*this.assist),x=(n[0].h.mu+n[1].h.mu)/2*this.tyre*im,S=(n[0].h.ap+n[1].h.ap)/2,C=fm(1.5,6,this.vf),w=Math.max(5,Math.abs(this.vf)),T=-this.wy,E=Math.atan2(this.vr+i*T,Math.max(1,Math.abs(this.vf))),D=b*C;{let t=this.v<.1?this.heading:Math.atan2(this.vx,-this.vz),n=t-this.head;n-=Math.round(n/(2*Math.PI))*2*Math.PI,this.head=t,this.path+=((this.v>2?um(n/e,-4,4):0)-this.path)*Math.min(1,e*14)}this.drift=this.v>1.5?-Math.atan2(this.vr-t.wb*t.front*T,Math.abs(this.vf)):0;let O=(this.slide+(t.turbo?.12:0))*(1-.42*fm(18,32,this.v)),k=dm(.1,O,h),A=this.drift,j=Math.max(0,r.steer)*k+.05,M=Math.min(0,r.steer)*k-.05,N=this.path+1.8*(j-A),P=this.path+1.8*(M-A),F=T>N?N-T:T<P?P-T:0;this.ease=1-D*lm((Math.abs(A)-Math.max(j,-M)-.08)/.35)*.75;let ee=t.wb*x/(w*w),te=S*(.48+.36*f*f)+.35*ee,I=dm(1.3*S+(1-b)*.3+ee,te,lm(b*1.8)*(1-h)),ne=dm(t.lock,Math.min(t.lock,I),C),re=A*r.steer>0?1-D*lm((Math.abs(A)/Math.max(.05,r.steer>0?j:-M)-.55)/.55):1,ie=E*Math.min(1,D*1.18)+r.steer*ne*re+D*um(F*.5,-.7,.7),ae=Math.min(t.lock*.48,Math.atan(.5*x*t.wb/Math.max(1,this.v*this.v))+.025),L=um(dm(ie,r.steer*ae,this.lavfart),-t.lock,t.lock);if(this.assist===0){let e=1/(1+(this.v/5.4)**2),n=dm(.045,.41,f**5*(1+3.5*f**3*(1-f)));L=r.steer*dm(n,t.lock,e)}this.steer+=um((L-this.steer)*24,-4.8,4.8)*e;let R=Math.tan(this.steer)/t.wb;n[0].st=Math.atan(R*t.wb/(1+R*t.tf*.3)),n[1].st=Math.atan(R*t.wb/(1-R*t.tf*.3));let oe=Math.max(p,h),z=r.steer*dm(.02,O,h),se=this.path+um(3*(z+this.beta),-1.6,1.6)-T;this.yawAccel=Math.max(oe,fm(.08,.4,Math.abs(this.beta)))*fm(4,9,this.vf)*um(se*7,-2.7,2.7),this.since+=e;let ce=(n[2].w+n[3].w)/2;this.wf+=(ce-this.wf)*Math.min(1,e*9);let le=Math.abs(this.wf)*30/Math.PI;if(this.shift>0)this.shift-=e,this.shift<.11&&this.gear!==this.next&&(this.gear=this.next),this.shift<=0&&(this.shift=0,this.since=0);else if(this.auto&&!u&&this.gear>0&&this.since>.35){let e=dm(2500,t.red*.955,o**1.15),n=dm(1450,t.red*.6,o**1.3),i=this.gear,c=Math.abs(this.beta)>.16&&this.v>5,l=this.v/t.r*30/Math.PI*this.ratio(i+1);i<a&&le*this.ratio(i)>(c?t.red*.965:e)&&l>(c||this.fot<.9?950:o>.3?1500:1100)&&r.hand<.3&&this.since>(c?.7:.35)?this.go(i+1):i>1&&le*this.ratio(i-1)<(s>.3?t.red*.52:n)&&this.go(i-1)}}go(e){this.next=e,this.shift=e>this.gear?.24:.2}up(){return this.shift||this.gear>=this.s.gears.length?!1:(this.go(this.gear+1),!0)}down(){if(this.shift||this.gear<=-1)return!1;let e=this.gear-1;return e>0&&Math.abs(this.wf)*this.ratio(e)*30/Math.PI>this.s.red*1.06||e<0&&this.vf>2?!1:(this.go(e),!0)}outer(){let{R:e,s:t,W:n}=this;this.ex=-t.drag*this.v*this.vx,this.ey=-t.drag*this.v*this.vy,this.ez=-t.drag*this.v*this.vz,this.tx=this.ty=this.tz=0;for(let e of n){let n=e.h;if(n.deep<.03||e.air)continue;let r=Math.hypot(this.vx,this.vz),i=(n.kind===dr.VANN?5200:420*n.deep+5200*n.bank)*(.35+r/13)*Math.min(1,r),a=Math.min(6500,i)/Math.max(.5,r),o=e.gx-this.x,s=-t.h*.6,c=e.gz-this.z,l=-this.vx*a,u=-this.vz*a;if(n.bank>.02){let e=-(this.vx*n.bx+this.vz*n.bz),t=7500*n.bank*(1+.35*Math.max(0,e));l+=n.bx*t,u+=n.bz*t}this.push(o,s,c,l,0,u)}if(this.help>0&&this.v>4){let r=Math.min(1,n[0].h.mu)*im,i=r/Math.max(6,this.v)*1.5+.25,a=this.wy-um(this.wy,-i,i),o=lm((n[0].Fz+n[1].Fz+n[2].Fz+n[3].Fz)/(t.mass*im*.75)),s=a*5200*Math.min(1,r/5+.3),c=fm(.08,.35,Math.abs(this.beta))*(1-this.fritt),l=dm(this.help,Math.min(.3,this.help*2.5),c),u=-o*l*(s+this.yawAccel*t.I[1]/.3);this.tx+=e[3]*u,this.ty+=e[4]*u,this.tz+=e[5]*u}let[r,i,a,o,s]=t.box,c=e[4]<.8;for(let l=0;l<(c?8:4);l++){let c=(l&1?r:-r)*(l>3?.72:.95),u=l&2?a*(l>3?.45:.94):-i*(l>3?.25:.94),d=(l>3?s:o)-t.h,f=e[0]*c+e[3]*d+e[6]*u,p=e[1]*c+e[4]*d+e[7]*u,m=e[2]*c+e[5]*d+e[8]*u,h=this.x+f,g=this.z+m,_=this.y+p,v=this.g.height(h,g,_+.4,n[l&2?2:0].h.road),y=Math.min(.4,v-_);if(y<=0||v-_>1.5)continue;let b=e[0]*this.wx+e[3]*this.wy+e[6]*this.wz,x=e[1]*this.wx+e[4]*this.wy+e[7]*this.wz,S=e[2]*this.wx+e[5]*this.wy+e[8]*this.wz,C=this.vx+x*m-S*p,w=this.vy+S*f-b*m,T=this.vz+b*p-x*f,[E,D,O]=this.g.normal(h,g),k=C*E+w*D+T*O,A=Math.max(0,52e3*y*D-5200*k),j=C-k*E,M=w-k*D,N=T-k*O,P=-(this.g.winter?.22:.42)*A/Math.max(.8,Math.hypot(j,M,N));this.push(f,p,m,E*A+j*P,D*A+M*P,O*A+N*P),k<-1.2&&A>9e3&&this.bang(`bunn`,A/60,h,v,g,0,0)}}push(e,t,n,r,i,a){this.ex+=r,this.ey+=i,this.ez+=a,this.tx+=t*a-n*i,this.ty+=n*r-e*a,this.tz+=e*i-t*r}bang(e,t,n,r,i,a,o){this.bangs.length<12&&this.bangs.push({kind:e,j:t,x:n,y:r,z:i,nx:a,nz:o})}hitAt(e,t,n,r,i,a,o,s=-.06){let{R:c,s:l}=this,u=e-this.x,d=s,f=t-this.z,p=l.mass,m=l.I;this.x+=n*i*.85,this.z+=r*i*.85;let h=c[0]*this.wx+c[3]*this.wy+c[6]*this.wz,g=c[1]*this.wx+c[4]*this.wy+c[7]*this.wz,_=c[2]*this.wx+c[5]*this.wy+c[8]*this.wz,v=this.vx+g*f-_*d,y=this.vz+h*d-g*u,b=v*n+y*r;if(b>=0)return 0;let x=(e,t)=>{let n=d*t,r=f*e-u*t,i=-d*e,a=(n*c[0]+r*c[1]+i*c[2])/m[0],o=(n*c[3]+r*c[4]+i*c[5])/m[1],s=(n*c[6]+r*c[7]+i*c[8])/m[2],l=c[0]*a+c[3]*o+c[6]*s,h=c[1]*a+c[4]*o+c[7]*s,g=c[2]*a+c[5]*o+c[8]*s;return 1/p+(h*f-g*d)*e+(l*d-h*u)*t},S=-(1+a)*b/x(n,r),C=-r,w=um(-(v*C+y*n)/x(C,n),-o*S,o*S),T=n*S+C*w,E=r*S+n*w;return this.kick(u,d,f,T,0,E),S}dig(e,t,n,r,i,a,o,s){let{R:c,s:l}=this,u=l.I;this.x+=r*o*.5,this.y+=i*o*.5,this.z+=a*o*.5;let d=c[0]*this.wx+c[3]*this.wy+c[6]*this.wz,f=c[1]*this.wx+c[4]*this.wy+c[7]*this.wz,p=c[2]*this.wx+c[5]*this.wy+c[8]*this.wz,m=this.vx+f*n-p*t,h=this.vy+p*e-d*n,g=this.vz+d*t-f*e,_=m*r+h*i+g*a;if(_>=0)return 0;let v=(r,i,a)=>{let o=t*a-n*i,s=n*r-e*a,d=e*i-t*r;return 1/l.mass+(o*c[0]+s*c[1]+d*c[2])**2/u[0]+(o*c[3]+s*c[4]+d*c[5])**2/u[1]+(o*c[6]+s*c[7]+d*c[8])**2/u[2]},y=-_/v(r,i,a),b=m-_*r,x=h-_*i,S=g-_*a,C=Math.hypot(b,x,S)||1;b/=C,x/=C,S/=C;let w=Math.min(s*y,C/v(b,x,S));return this.kick(e,t,n,r*y-b*w,i*y-x*w,a*y-S*w),y}kick(e,t,n,r,i,a){let{R:o,s}=this,c=t*a-n*i,l=n*r-e*a,u=e*i-t*r;this.vx+=r/s.mass,this.vy+=i/s.mass,this.vz+=a/s.mass,this.wx+=(c*o[0]+l*o[1]+u*o[2])/s.I[0],this.wy+=(c*o[3]+l*o[4]+u*o[5])/s.I[1],this.wz+=(c*o[6]+l*o[7]+u*o[8])/s.I[2]}collide(){let{R:e,s:t}=this,[n,r,i,a,o]=t.box,s=-e[6],c=-e[8],l=Math.hypot(s,c)||1;s/=l,c/=l;let u=-c,d=s,f=this.y-t.h+a,p=this.y-t.h+o;if(this.wall=Math.max(0,this.wall-rm*3),this.v<.02&&!this.bangs.length&&Math.abs(this.wy)<.01)return;let m=(e,t,a,o,l,p,m=!1)=>{let h=e-this.x,g=t-this.z,_=h*u+g*d,v=h*s+g*c;if(Math.abs(_)>n+a||v>r+a||v<-i-a)return;let y=um(_,-n,n),b=um(v,-i,r),x=y-_,S=b-v,C=Math.hypot(x,S),w;if(C>1e-4){if(C>=a)return;w=a-C,x/=C,S/=C}else{let e=n-Math.abs(_),t=v>0?r-v:i+v;e<t?(x=_>0?-1:1,S=0,w=e+a):(x=0,S=v>0?-1:1,w=t+a)}let T=u*x+s*S,E=d*x+c*S,D=this.x+u*y+s*b,O=this.z+d*y+c*b;if(m){let n=Math.round(e*10)*1e6+Math.round(t*10);if(this.soft.has(n))return;this.soft.set(n,this.time),this.soft.size>40&&this.soft.clear();let r=Math.hypot(this.vx,this.vz);this.kick(D-this.x,0,O-this.z,T*Math.min(420,r*90),0,E*Math.min(420,r*90)),this.bang(`skilt`,r*60,e,f+.5,t,T,E);return}let k=this.hitAt(D,O,T,E,w,l,p);k>60&&(this.bang(o,k,D,f+.4,O,T,E),this.wall=1)};for(let o=0;o<6;o++){let s=o<4?(o&1?n:-n)*.92:0,c=(o<4?o&2:o&1)?i:-r,l=a+.26-t.h,u=e[0]*s+e[3]*l+e[6]*c,d=e[1]*s+e[4]*l+e[7]*c,f=e[2]*s+e[5]*l+e[8]*c,p=this.x+u,m=this.y+d,h=this.z+f,g=this.g.height(p,h,m+.3,this.W[c>0?2:0].h.road)-m;if(g<=0)continue;let _=this.g.normal(p,h);if(_[1]>.92)continue;let v=this.dig(u,d,f,_[0],_[1],_[2],Math.min(.3,g*_[1]),this.g.winter?.45:.65);v>500&&(this.bang(`bunn`,v,p,m,h,_[0],_[2]),this.wall=1)}this.trunks?.(this.x,this.z,4,(e,t,n,r,i)=>{r<.02||n+i<f||n>p||m(e,t,r<.05?.03:r,r<.05?`skilt`:`tre`,.12,.45,r<.05)}),this.g.posts(this.x,this.z,(e,t,n,r)=>{r<p&&r+5>f&&m(e,t,Math.max(.03,n),n<.075?`skilt`:`stolpe`,.12,.4,n<.075)}),this.g.walls(this.x,this.z,this.W[0].h.road,e=>{if(e.y>p||e.y+e.h<f)return;let t=e.x1-e.x0,a=e.z1-e.z0,o=Math.hypot(t,a);if(o<.05)return;let l=t/o,h=a/o,g=-h,_=(this.x-e.x0)*g+(this.z-e.z0)*l,v=_<0?-1:1;if(Math.abs(_)>3.6)return;let y=e.hard>.5?.18:.02,b=e.hard>.5?.28:.6,x=0,S=0,C=0;for(let t=0;t<8;t++){let a=t&1?n:-n,f=t<4?t&2?r:-i:t&2?r*.45:-i*.45,p=this.x+u*a+s*f,m=this.z+d*a+c*f,_=(p-e.x0)*l+(m-e.z0)*h;if(_<-.02||_>o+.02)continue;let y=e.r-((p-e.x0)*g+(m-e.z0)*l)*v;y>x&&y<1.6&&(x=y,S=p,C=m)}if(x>0){let t=this.hitAt(S,C,g*v,l*v,x,y,b);t>40&&(this.bang(`rekkverk`,t*(.3+.7*e.hard),S,e.y+.55,C,g*v,l*v),this.wall=1)}m(e.x0,e.z0,e.r,`rekkverk`,y,b),m(e.x1,e.z1,e.r,`rekkverk`,y,b)}),this.g.boxes(this.x,this.z,(e,t,a)=>{if(e.y0>p||e.y1<f)return;let o=e.x+t,l=e.z+a,h=-e.uz,g=e.ux,_=Math.hypot(e.hu,e.hv)+3;if(Math.abs(o-this.x)>_||Math.abs(l-this.z)>_)return;let v=0,y=0,b=0,x=0,S=0;for(let t=0;t<8;t++){let a=t&1?n:-n,f=t<4?t&2?r:-i:t&2?r*.45:-i*.45,p=this.x+u*a+s*f,m=this.z+d*a+c*f,_=(p-o)*e.ux+(m-l)*e.uz,C=(p-o)*h+(m-l)*g,w=e.hu-Math.abs(_),T=e.hv-Math.abs(C);if(w<=0||T<=0)continue;let E=Math.min(w,T);if(E>v){if(v=E,y=p,b=m,w<T){let t=_<0?-1:1;x=e.ux*t,S=e.uz*t}else{let e=C<0?-1:1;x=h*e,S=g*e}}}if(v>0){let e=this.hitAt(y,b,x,S,Math.min(v,.5),.12,.35);e>60&&(this.bang(`hus`,e,y,f+.5,b,x,S),this.wall=1)}for(let t of[-1,1])for(let n of[-1,1])m(o+e.ux*e.hu*t+h*e.hv*n,l+e.uz*e.hu*t+g*e.hv*n,.02,`hus`,.12,.35)})}sub(e){let{s:t,W:n}=this;this.frame();let r=this.R;this.in;let i=this.ex,a=0,o=this.ez,s=this.ey,c=this.tx,l=this.ty,u=this.tz,d=r[0]*this.wx+r[3]*this.wy+r[6]*this.wz,f=r[1]*this.wx+r[4]*this.wy+r[7]*this.wz,p=r[2]*this.wx+r[5]*this.wy+r[8]*this.wz,m=[0,0,0,0],h=(n[0].Fy+n[1].Fy)*t.rc[0]/t.tf,g=(n[2].Fy+n[3].Fy)*t.rc[1]/t.tr,_=t.arb[0]*(n[0].x-n[1].x),v=t.arb[1]*(n[2].x-n[3].x),y=0;for(let b=0;b<4;b++){let x=n[b],S=b>>1,C=x.h,w=t.r-t.h+x.x,T=r[0]*x.lx+r[3]*w+r[6]*x.lz,E=r[1]*x.lx+r[4]*w+r[7]*x.lz,D=r[2]*x.lx+r[5]*w+r[8]*x.lz,O=this.vx+f*D-p*E,k=this.vy+p*T-d*D,A=this.vz+d*E-f*T,j=O*r[3]+k*r[4]+A*r[5],M=x.hv-j,N=C.nx,P=C.ny,F=C.nz,ee=N*r[3]+P*r[4]+F*r[5],te=Math.max(this.r0[S]-.25,(this.x+T-x.gx)*N+(this.y+E-x.gy)*P+(this.z+D-x.gz)*F),I=this.r0[S]-te,ne=t.k[S]*(x.x+this.xs[S])+M*(M>0?this.kz[S][0]:this.kz[S][1])+(S?v:_)*(b&1?-1:1);x.x>t.bump?ne+=14e4*(x.x-t.bump)+2500*Math.max(0,M):x.x<-t.droop&&(ne+=9e4*(x.x+t.droop)+1500*Math.min(0,M));let re=(O+r[3]*M)*N+(k+r[4]*M)*P+(A+r[5]*M)*F,ie=I>0&&ee>.1?Math.max(0,am*I-420*re):0,ae=(S?g:h)*(b&1?1:-1),L=((ie*ee-ne+ae)/36-im*r[4])*e;if(b<2)x.hv+=L;else if(b===2)y=L;else{let e=(y+L)*.5,t=(y-L)*.5/cm;n[2].hv+=e+t,n[3].hv+=e-t}x.x+=M*e,x.air=ie<=0,x.Fz=ie,x.load+=(ie-x.load)*.08,s+=0,i+=r[3]*ne*(t.mass/this.ms),o+=r[5]*ne*(t.mass/this.ms),a+=r[4]*ne*(t.mass/this.ms);{let e=r[3]*ne,t=r[4]*ne,n=r[5]*ne;c+=E*n-D*t,l+=D*e-T*n,u+=T*t-E*e}let R=Math.cos(x.st),oe=Math.sin(x.st),z=-r[6]*R+r[0]*oe,se=-r[7]*R+r[1]*oe,ce=-r[8]*R+r[2]*oe,le=z*N+se*P+ce*F;z-=N*le,se-=P*le,ce-=F*le;let ue=1/(Math.hypot(z,se,ce)||1);z*=ue,se*=ue,ce*=ue;let de=se*F-ce*P,B=ce*N-z*F,fe=z*P-se*N,pe=T-N*te,me=E-P*te,V=D-F*te,he=this.vx+f*V-p*me,ge=this.vy+p*pe-d*V,_e=this.vz+d*me-f*pe,et=he*z+ge*se+_e*ce,tt=he*de+ge*B+_e*fe,nt=x.w*t.r,rt=nt-et,it=Math.max(Math.abs(et),Math.abs(nt));x.cx=this.x+pe,x.cy=this.y+me,x.cz=this.z+V;let at=(x.kx+e/.14*rt)/(1+e/.14*it),ot=(x.ky-e/.32*tt)/(1+e/.32*it);{let e=Math.hypot(at,ot);e>1.1&&(at*=1.1/e,ot*=1.1/e)}x.kx=at,x.ky=ot;let st=.06/(1+it*it*.6),ct=at+st*rt,lt=ot-st*tt,ut=C.kind===dr.ASFALT?1.28:C.kind===dr.PAKKET?1.2:1,dt=ct/C.kp,ft=lt/C.ap*ut,pt=Math.hypot(dt,ft),mt=Math.hypot(ct,lt);if(x.s=pt,x.vs=Math.hypot(rt,tt),ie>0&&pt>1e-6){let e=fm(1,3.5,pt),n=pt<1?pt*(3-3*pt+pt*pt):C.fall+(1-C.fall)/(1+((pt-1)/2.4)**2);dt=dm(dt/pt,ct/mt,e),ft=dm(ft/pt,lt/mt,e);let r=Math.hypot(dt,ft)||1,i=um(1-.09*(ie/3500-1),.62,1.2),a=C.mu*this.tyre*t.grip[S]*i*ie*n/r;x.Fx=a*dt,x.Fy=a*ft}else x.Fx=x.Fy=0;if(ie>0){let e=x.Fx*z,n=x.Fx*se,s=x.Fx*ce,d=x.Fy*de,f=x.Fy*B,p=x.Fy*fe,m=t.rc[S],h=pe+r[3]*m,g=me+r[4]*m,_=V+r[5]*m,v=ie*(N-r[3]*ee),y=ie*(P-r[4]*ee),b=ie*(F-r[5]*ee);i+=e+d+v,a+=n+f+y,o+=s+p+b,c+=me*s-V*n+g*p-_*f+E*b-D*y,l+=V*e-pe*s+_*d-h*p+D*v-T*b,u+=pe*n-me*e+h*f-g*d+T*y-E*v}m[b]=-x.Fx*t.r}this.drive(e,m);let b=1/t.mass;this.vx+=i*b*e,this.vy+=((a+s)*b-im)*e,this.vz+=o*b*e,this.x+=this.vx*e,this.y+=this.vy*e,this.z+=this.vz*e;let[x,S,C]=t.I,w=c*r[0]+l*r[1]+u*r[2],T=c*r[3]+l*r[4]+u*r[5],E=c*r[6]+l*r[7]+u*r[8],D=this.wx,O=this.wy,k=this.wz;this.wx+=(w-(C-S)*O*k)/x*e,this.wy+=(T-(x-C)*k*D)/S*e,this.wz+=(E-(S-x)*D*O)/C*e;{let t=this.q,[n,r,i,a]=t,o=e*.5,s=this.wx*o,c=this.wy*o,l=this.wz*o;t[0]=n+a*s+r*l-i*c,t[1]=r+a*c+i*s-n*l,t[2]=i+a*l+n*c-r*s,t[3]=a-n*s-r*c-i*l;let u=1/Math.hypot(t[0],t[1],t[2],t[3]);for(let e=0;e<4;e++)t[e]*=u}}torque(e){let t=this.s.tq,n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let[r,i]=[t[n],t[n+1]];return r[1]+(i[1]-r[1])*um((e-r[0])/(i[0]-r[0]),0,1)}full(e){let t=this.s.turbo;return this.torque(e)+(t?t[0]*this.shape(e):0)}shape(e){return 1-.12*lm((e-5600)/1500)}drive(e,t){let{s:n,W:r}=this,i=this.rpm,a=this.shift>0,o=this.in.hand,s=this.ratio(this.gear),c=r[2],l=r[3],u=(c.w+l.w)/2,d=s*u*30/Math.PI,f=!!n.turbo&&this.assist===0&&s>0&&!this.burnout,p=this.lavfart>0||f,m=n.idle+this.ped*(f?1150:n.turbo&&!p?2300:1300),h=!a&&o<=.25&&Math.abs(this.gear)===1&&d<2600,g=this.gasOn;a&&(g=this.next<this.gear?.55:0),h&&i-d>150&&(g*=um(1-(i-m-650)/800,.12,1)),this.thr+=(g-this.thr)*Math.min(1,e*28),i>n.red?this.cut=!0:i<n.red-170&&(this.cut=!1);let _=n.turbo;if(_){let t=(f?(sm[this.gear-1]??1)*this.thr**2:this.thr)*lm((i-_[1])/(_[2]-_[1]))*(this.cut?.6:1);this.boost+=(t-this.boost)*Math.min(1,e/(t>this.boost?_[3]:.16))}let v=this.assist*lm((Math.max(c.s,l.s)-.5)*1.4)*+(this.gasOn<.15),y=-(13+.0072*i)*(1-.85*v),b=this.torque(i)+(_?_[0]*this.boost*this.shape(i):0),x=this.cut?y:y+this.thr*(b-y),S=this.lavfart*(1-this.fritt),C=this.tak;if(S>0){let e=u*n.r-this.vf,t=Math.max(0,e-Math.max(.45,.08*this.v));C*=Math.max(.35,.98-.4*t);let r=i-Math.max(m,d);if(r>0&&!a&&o<=.25){let e=C-Math.min(65,r*.13);x=dm(x,Math.min(x,e),S)}}!h&&x>this.tak&&(x=dm(x,this.tak,lm(this.assist*1.8)*(1-this.fritt))),i<n.idle+60&&(x+=um((n.idle+60-i)*.42,0,75));let w=1;if(!s||a||o>.25)w=0;else if(d<1500){let e=m;p?e-=150:this.assist>.2&&(e=n.idle+300+this.ped*(_?1500:450));let t=p?this.vf*s*30/(n.r*Math.PI):d;w=this.thr>.04?lm((i-e)/900+t/1500*.8):+(d>n.idle*.9)}this.cl+=um(w-this.cl,-45*e,14*e);let T=this.cl*1.9*(_?_[0]+210:230);if(S>0)T=dm(T,Math.min(T,C),S);else if(h&&this.assist>.2){let e=Math.abs(u)*n.r-Math.abs(this.vf),t=this.tak*dm(um(1.05-.4*(e-this.fri),.2,1.05),2.4,this.fritt);t<T&&(T=dm(t,T,lm((d-1800)/800)))}let E=n.je,D=this.eng+x*e/E,O=c.w+t[2]*e/om,k=l.w+t[3]*e/om,A=s*(O+k)/2,j=T>.5?um((D-A)/(e/E+e*s*s/(2*om)+1/260),-T,T):0;this.eng=Math.max(20,D-j*e/E);let M=j*s;O+=M/2*e/om,k+=M/2*e/om;let N=j<0?n.lsd[2]:n.lsd[1],P=(n.lsd[0]+N*Math.abs(M)/2)*(this.setup===`grep`?.5:1),F=um((O-k)*om/(2*e)*.8,-P,P);O-=F*e/om,k+=F*e/om,c.w=O,l.w=k,r[0].w+=t[0]*e/om,r[1].w+=t[1]*e/om;for(let t of r)t.abs=!this.abs||Math.abs(this.vf)<2.5?1:um(t.abs+(t.s>1.05&&t.kx<-.02?-22:7)*e,.06,1);let ee=this.brakeOn,te=this.v<.4&&this.gasOn<.04&&ee<.05&&this.shift===0?260:0;for(let t=0;t<4;t++){let i=r[t],a=((this.burnout&&t>1?0:ee)*n.brake[t>>1]*i.abs+(t>1?o*n.hand+te:0)+i.h.roll*i.Fz*n.r)*e/om;i.w=Math.abs(i.w)<=a?0:i.w-Math.sign(i.w)*a,i.a=(i.a+i.w*e)%(Math.PI*2e3)}}};function hm(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=(e,t)=>{let n=Math.imul(e,73856093)^Math.imul(t,19349663);return(((n=Math.imul(n^n>>>15,739982445))^n>>>13)&65535)/32768-1},s=i*i*(3-2*i),c=a*a*(3-2*a);return(o(n,r)*(1-s)+o(n+1,r)*s)*(1-c)+(o(n,r+1)*(1-s)+o(n+1,r+1)*s)*c}var gm=`precision highp float; precision highp int; precision highp sampler2DArray;
#define sat(x) clamp(x,0.,1.)
in vec2 vUv; layout(location=0) out vec4 oC; float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,_m=gm+`
uniform sampler2D tCol, tDepth, tHist; uniform vec4 uIn; uniform vec2 uJit, uOut; uniform mat4 uRe, uReCar, uReW; uniform float uReset, uAlpha;
vec3 yc(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)), dot(c,vec3(.5,0.,-.5)), dot(c,vec3(-.25,.5,-.25))); }
vec3 rgb(vec3 c){ float t=c.x-c.z; return vec3(t+c.y, c.x+c.z, t-c.y); }
vec3 tm(vec3 c){ return c/(1.+lum(c)); } vec3 itm(vec3 c){ return c/max(1.-lum(c),.002); }
vec4 hist(vec2 uv){ vec2 p=uv*uOut, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2, a=(c-1.)/uOut, b=(c+w2/w12)/uOut, d=(c+2.)/uOut;
  vec4 s=texture(tHist,vec2(b.x,b.y))*w12.x*w12.y+texture(tHist,vec2(b.x,a.y))*w12.x*w0.y+texture(tHist,vec2(a.x,b.y))*w0.x*w12.y+texture(tHist,vec2(d.x,b.y))*w3.x*w12.y+texture(tHist,vec2(b.x,d.y))*w12.x*w3.y; float w=w12.x*w12.y+w12.x*w0.y+w0.x*w12.y+w3.x*w12.y+w12.x*w3.y; return max(s/w,vec4(0.)); }
void main(){
  vec2 p=vUv*uIn.xy+uJit; ivec2 c=ivec2(floor(p)), mx=ivec2(uIn.xy)-1; vec3 m1=vec3(0.),m2=vec3(0.),col=vec3(0.); float ws=0., wm=0., dn=9.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec2 q=clamp(c+ivec2(x,y),ivec2(0),mx); vec3 s=yc(tm(max(texelFetch(tCol,q,0).rgb,vec3(0.)))); vec2 d=vec2(c+ivec2(x,y))+.5-p; float w=exp(-2.4*dot(d,d)); col+=s*w; ws+=w; wm=max(wm,w); m1+=s; m2+=s*s; if(x==0||y==0) dn=min(dn,texelFetch(tDepth,q,0).r); }
  col/=ws; m1/=9.; vec3 sg=sqrt(max(m2/9.-m1*m1,vec3(0.))); bool car=dn<.1; float al=texelFetch(tCol,clamp(c,ivec2(0),mx),0).a; bool mv=!car&&al<.5; vec4 n=vec4(vUv*2.-1.,(car?dn/.1:(dn-.1)/.9)*2.-1.,1.); vec4 h=(car?uReCar:mv?uReW:uRe)*n; vec2 pu=h.xy/h.w*.5+.5;
  float a=uAlpha; if(uReset>.5||any(lessThan(pu,vec2(0.)))||any(greaterThan(pu,vec2(1.)))||h.w<=0.){ oC=vec4(itm(max(rgb(col),vec3(0.))),mv?0.:1.); return; }
  vec3 hc=yc(tm(hist(pu).rgb)); float v=length((pu-vUv)*uOut); float g=mix(1.35,.95,sat(v*.08)); vec3 e=sg*g+.0006, dv=hc-m1, au=abs(dv/e); float mu=max(au.x,max(au.y,au.z)); if(mu>1.) hc=m1+dv/mu;
  a*=car?.6:1.; /* bilen står stille mot kameraet: speilinger kan jevnes ut lenger */ a=mix(a*.55,a,sat(wm*1.1)); a=mix(a,.16,sat((v-6.)*.03)); if(car) a=mix(a,.5,1.-al); /* visker, ratt og hender i bevegelse skal ikke etterlate skygger */ vec3 o=mix(hc,col,a); oC=vec4(itm(max(rgb(o),vec3(0.))),mv?0.:1.);
}`,eh=gm+`uniform sampler2D tCol; uniform vec2 uPx; uniform float uFirst; vec3 s(vec2 o){ vec3 c=texture(tCol,vUv+o*uPx).rgb; return uFirst>.5? c/(1.+lum(c)*.02):c; }
void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)); vec3 d=s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)); oC=vec4(max(a*.125+b*.0625+d*.03125+s(vec2(0))*.125,vec3(0.)),1.); }`,th=gm+`uniform sampler2D tCol; uniform vec2 uPx; uniform float uW; vec3 s(vec2 o){ return texture(tCol,vUv+o*uPx).rgb; } void main(){ vec3 c=s(vec2(0))*4.+(s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.+s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); oC=vec4(c/16.*uW,1.); }`,nh=gm+`uniform sampler2D tCol, tPrev; uniform float uDt, uReset; void main(){ float s=0., w=0.; for(int y=0;y<9;y++) for(int x=0;x<16;x++){ vec2 u=(vec2(x,y)+.5)/vec2(16.,9.); float k=exp(-dot((u-vec2(.5,.52))*vec2(1.5,2.1),(u-vec2(.5,.52))*vec2(1.5,2.1))); s+=log(max(lum(textureLod(tCol,u,0.).rgb),1e-5))*k; w+=k; } float l=exp(s/w), p=texelFetch(tPrev,ivec2(0),0).r; oC=vec4(uReset>.5?l:mix(p,l,1.-exp(-uDt*(l>p?2.6:1.1))),0.,0.,1.); }`,rh=gm+`
uniform sampler2D tCol, tBloom, tExp, tDepth; uniform float uCon, uKey, uExp, uAuto, uBloom, uGrain, uTime, uVig, uSharp, uSat, uWarm, uMB, uNight, uFade; uniform vec2 uKam; uniform vec2 uOut; uniform vec4 uIn; uniform mat4 uRe; uniform vec2 uCA;
vec3 agx(vec3 v){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=A*v; v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; return v; }
vec3 agxEotf(vec3 v){ const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return max(B*v,vec3(0.)); }
/** Slik et vanlig kamera ser det: rett fram til lyse vegger, så en myk skulder opp mot hvitt. */
vec3 kamera(vec3 c){ c=mix(c,.62+.38*(1.-exp((.62-c)/.38)),step(vec3(.62),c)); return mix(1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031308))); }
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 S(vec2 u){ return texture(tCol,u).rgb; }
void main(){ vec2 px=1./uOut, u=vUv; vec3 c=S(u);
  // lett skarphet etter oppskalering
  vec3 a=S(u+vec2(0,-px.y)),b=S(u+vec2(0,px.y)),d=S(u+vec2(-px.x,0)),e=S(u+vec2(px.x,0)); vec3 mn=min(c,min(min(a,b),min(d,e))),mxx=max(c,max(max(a,b),max(d,e))); vec3 sh=c+(c*4.-a-b-d-e)*uSharp*.25; c=clamp(sh,mn*.92,mxx*1.08);
  if(uMB>0.&&texture(tCol,u).a>.5){ float z=texture(tDepth,u*uIn.zw).r; if(z>=.1){ vec4 q=uRe*vec4(u*2.-1.,(z-.1)/.9*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*uMB; float l=length(v*uOut); if(l>1.5){ v*=min(1.,48./l); float j=h(gl_FragCoord.xy+uTime*61.)-.5; vec3 m=c; float w=1.; for(int i=1;i<6;i++){ vec2 t=u-v*((float(i)+j)/5.-.5); float zz=texture(tDepth,t*uIn.zw).r; if(zz>=.1&&texture(tCol,t).a>.5){ m+=S(t); w+=1.; } } c=m/w; } } }
  if(uCA.x>0.){ vec2 r=(u-.5); float k=dot(r,r)*uCA.x; c.r=S(u+r*k).r; c.b=S(u-r*k).b; }
  vec3 bl=texture(tBloom,u).rgb; c=mix(c,bl,uBloom); float E=uExp*mix(1., clamp(uKey/max(texelFetch(tExp,ivec2(0),0).r*uExp,1e-4),.42,2.6), uAuto); c*=E;
  c=mix(vec3(lum(c)),c,uSat); c*=mix(vec3(1.),vec3(1.05,1.,.93),uWarm); vec2 vq=(u-.5)*vec2(1.,.85); c*=1.-uVig*smoothstep(.16,.62,dot(vq,vq)*2.);
  vec3 k=kamera(max(c,0.)*uKam.y); c=agx(c); c=clamp(c,0.,1.); c=pow(c,vec3(1.+.12*uCon)); c=mix(c,c*c*(3.-2.*c),.42*uCon); c=mix(vec3(lum(c)),c,1.27); c=agxEotf(c); c=mix(c,k,uKam.x); float g=(h(gl_FragCoord.xy+fract(uTime)*917.)+h(gl_FragCoord.yx*1.3+fract(uTime*1.7)*713.)-1.); c+=g*uGrain*(.35+.65*(1.-lum(c))); oC=vec4(max(c,0.)*uFade,1.); }`,ih=(e,t,n=m,r=M)=>new T(Math.max(1,e|0),Math.max(1,t|0),{type:n,format:te,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1}),ah=class{hist=[];down=[];up=[];ex=[ih(1,1,i,_t),ih(1,1,i,_t)];f=0;reset=3;taa=new q(V(rn,_m,{tCol:{value:null},tDepth:{value:null},tHist:{value:null},uIn:{value:new U},uJit:{value:new k},uOut:{value:new k},uRe:{value:new ft},uReCar:{value:new ft},uReW:{value:new ft},uReset:{value:0},uAlpha:{value:.1}},{depthTest:!1,depthWrite:!1}));dq=new q(V(rn,eh,{tCol:{value:null},uPx:{value:new k},uFirst:{value:0}},{depthTest:!1,depthWrite:!1}));uq=new q(V(rn,th,{tCol:{value:null},uPx:{value:new k},uW:{value:1}},{depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100}));eq=new q(V(rn,nh,{tCol:{value:null},tPrev:{value:null},uDt:{value:.016},uReset:{value:1}},{depthTest:!1,depthWrite:!1}));final=new q(V(rn,rh,{tCol:{value:null},tBloom:{value:null},tExp:{value:null},tDepth:{value:null},uExp:{value:1},uKey:{value:.2},uAuto:{value:.45},uBloom:{value:.045},uGrain:{value:.012},uTime:{value:0},uVig:{value:.2},uSharp:{value:.55},uSat:{value:1},uCon:{value:1},uWarm:{value:0},uMB:{value:0},uNight:{value:0},uFade:{value:1},uKam:{value:new k(0,1)},uOut:{value:new k},uIn:{value:new U},uRe:{value:new ft},uCA:{value:new k}},{depthTest:!1,depthWrite:!1}));W=1;H=1;get u(){return this.final.mat.uniforms}resize(e,t){this.W=e,this.H=t;for(let e of[...this.hist,...this.down,...this.up])e.dispose();this.hist=[ih(e,t),ih(e,t)],this.down=[],this.up=[];let n=e>>1,r=t>>1;for(let e=0;e<6;e++)this.down.push(ih(n,r)),n>>=1,r>>=1;this.reset=3}invalidate(){this.reset=2}render(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.taa.mat.uniforms,p=this.hist[this.f&1],m=this.hist[this.f+1&1];this.f++,f.tCol.value=t,f.tDepth.value=n,f.tHist.value=m.texture,f.uIn.value.set(r,i,r/a,i/o),f.uJit.value.copy(s),f.uOut.value.set(this.W,this.H),f.uRe.value.copy(c),f.uReCar.value.copy(l),f.uReW.value.copy(u),f.uReset.value=+(this.reset>0),this.taa.render(e,p);let h=p.texture,g=this.W,_=this.H;this.down.forEach((t,n)=>{let r=this.dq.mat.uniforms;r.tCol.value=h,r.uPx.value.set(1/g,1/_),r.uFirst.value=+!n,this.dq.render(e,t),h=t.texture,g=t.width,_=t.height});let v=this.eq.mat.uniforms,y=this.ex[this.f&1],b=this.ex[this.f+1&1];v.tCol.value=this.down[4].texture,v.tPrev.value=b.texture,v.uDt.value=d,v.uReset.value=+(this.reset>0),this.eq.render(e,y);for(let t=this.down.length-1;t>0;t--){let n=this.uq.mat.uniforms;n.tCol.value=this.down[t].texture,n.uPx.value.set(1/this.down[t].width,1/this.down[t].height),n.uW.value=1,this.uq.render(e,this.down[t-1])}let x=this.u;x.tCol.value=p.texture,x.tBloom.value=this.down[0].texture,x.tExp.value=y.texture,x.tDepth.value=n,x.uOut.value.set(this.W,this.H),x.uIn.value.copy(f.uIn.value),x.uRe.value.copy(c),this.final.render(e,null),this.reset>0&&this.reset--}},oh=[{navn:`Lav`,px:62e4,ut:11e5,min:.42,shadow:1024,tre:1536,casc:[16,60,170],r0:62,trees:.55,grass:0,head:512,mb:0,aniso:4},{navn:`Middels`,px:12e5,ut:17e5,min:.5,shadow:1536,tre:2048,casc:[18,75,240],r0:84,trees:.8,grass:.6,head:768,mb:.22,aniso:8},{navn:`Høy`,px:15e5,ut:26e5,min:.58,shadow:2048,tre:2560,casc:[20,90,320],r0:100,trees:1,grass:1,head:1024,mb:.32,aniso:8},{navn:`Ultra`,px:38e5,ut:84e5,min:.8,shadow:3072,tre:4096,casc:[24,110,420],r0:140,trees:1.5,grass:1.5,head:2048,mb:.38,aniso:16}],sh=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},ch=()=>new ft,lh=class{r;scene=new nt;cockpit=new nt;shadow=new nt;head=new nt;blend=new nt;rute=new nt;shadowRoot=new L;cam=new sn(62,16/9,.35,26e3);inCam=new sn(62,16/9,.03,14);G;post=new ah;q=oh[1];ox=0;oz=0;frame=0;scale=1;ms=16;main;sh;hd;W=1;H=1;fw=1;fh=1;inW=1;inH=1;jit=new k;prev=ch();prevIn=ch();carPrev=ch();car=ch();sc=[0,1,2].map(()=>new rt);hc=new sn(74,2.1,.25,90);headOn=!1;auto=!0;qx;qs=[];gpu=0;onShadow=null;shadowDirty=3;lastSun=new H;constructor(e){this.r=new df({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});let t=this.r;t.autoClear=!1,t.outputColorSpace=pn,t.toneMapping=0,t.info.autoReset=!1,t.setPixelRatio(1);let n=t.getContext();n.getExtension(`EXT_color_buffer_float`),n.getExtension(`OES_texture_float_linear`),this.qx=n.getExtension(`EXT_disjoint_timer_query_webgl2`);for(let e of[this.scene,this.cockpit,this.rute,this.shadow,this.head,this.blend])e.matrixWorldAutoUpdate=!0;let r=(e=0,t=0,n=0,r=0)=>({value:new U(e,t,n,r)});this.G={uCam:{value:new H},uTime:{value:0},uSunDir:{value:new H(0,1,0)},uSunCol:{value:new o(1,1,1)},uSH:{value:Array.from({length:9},()=>new H)},uYaw:r(1,0,0,0),uGround:{value:new H},uAmb:{value:1},uFog:r(),uFog2:r(1,1,1,1),uSunGlow:{value:new o},uHz:{value:null},uEnv:{value:null},uNoise:{value:null},uO:r(),uRes:{value:new k},uMip:{value:0},uShadow:{value:null},uLB:{value:new K},uKs:{value:[0,1,2,3].map(()=>new U)},uKo:{value:[0,1,2,3].map(()=>new U(-1,-1,2,0))},uSplit:r(20,80,250,0),uShadowOn:{value:0},uShTexel:r(),uShA:r(),uShT:r(),uShU:r(),uLampMap:{value:null},uLampRect:r(),uLampOn:{value:0},uHeadP:{value:[new U,new U]},uHeadD:{value:[new H(0,0,1),new H(0,0,1)]},uHeadUp:{value:new H(0,1,0)},uHeadCol:{value:new o(0,0,0)},uHeadM:{value:ch()},uHeadSh:{value:null},uHeadShOn:{value:0},uTailP:r(),uTailCol:{value:new o(1,.03,.01)},uSnow:{value:0},uSea:r(),uCarI:{value:ch()},uCarC:r(),uTnA:r(),uTnB:r(),uTnC:r(),uTnD:r(),uTnK:r(0,0,0,1)},this.shadow.add(this.shadowRoot),this.quality(1)}quality(e){this.q=oh[e];let t=this.q.shadow,n=this.q.tre,r=Math.max(t*3,n*2),i=t+n,a=(e,t)=>{let n=new A(e,t,er);return n.format=w,n.compareFunction=515,n.minFilter=n.magFilter=M,n};this.sh?.dispose(),this.hd?.dispose(),this.sh=new T(r,i,{depthTexture:a(r,i),format:tn,type:fe}),this.hd=new T(this.q.head*2,this.q.head,{depthTexture:a(this.q.head*2,this.q.head),format:tn,type:fe});for(let e of[this.sh,this.hd])this.r.initRenderTarget(e),this.r.setRenderTarget(e),this.r.clear(!0,!0,!1);this.r.setRenderTarget(null),this.G.uShadow.value=this.sh.depthTexture,this.G.uShA.value.set(t/r,t/i,1.05/r,1.05/i),this.tk.ok=!1,this.tk.del=-1,this.G.uHeadSh.value=this.hd.depthTexture,this.shadowDirty=3,this.fw>1&&this.resize(this.fw,this.fh)}resize(e,t){this.fw=e,this.fh=t;{let n=Math.min(1,Math.sqrt(this.q.ut/(e*t)));e=Math.round(e*n),t=Math.round(t*n)}this.W=e,this.H=t,this.r.setSize(e,t,!1);let n=Math.min(1,Math.sqrt(this.q.px/(e*t)));this.scale=n,this.main?.dispose();let r=Math.ceil(e*n),a=Math.ceil(t*n);this.maxS=n;let o=new A(r,a,i);o.format=w,this.main=new T(r,a,{type:m,format:te,minFilter:_t,magFilter:_t,depthTexture:o,generateMipmaps:!1}),this.post.resize(e,t);for(let n of[this.cam,this.inCam])n.aspect=e/t,n.updateProjectionMatrix()}maxS=1;get full(){return this.scale>=this.maxS*.995}setOrigin(e,t){let n=Math.round(e/1024)*1024,r=Math.round(t/1024)*1024;if(n===this.ox&&r===this.oz)return!1;let i=ch().makeTranslation(n-this.ox,0,r-this.oz);return this.prev.multiply(i),this.prevIn.multiply(i),this.carPrev.premultiply(ch().makeTranslation(this.ox-n,0,this.oz-r)),this.ox=n,this.oz=r,this.G.uO.value.x=n,this.G.uO.value.y=r,this.shadowDirty=3,this.tk.M.multiply(i),this.tk.ok&&this.plass(3,this.tk.M),this.tk.del=-1,!0}mip=.2;maal=14.2;tak=1e9;adapt(){if(!this.auto)return;let e=Math.min(this.maxS,Math.sqrt(this.tak/(this.W*this.H)));if(!this.gpu){this.scale=e;return}let t=this.gpu/this.maal,n=Math.min(e,this.maxS*this.q.min/.8),r=this.scale;t>1.06?r*=.975:t<.97&&(r*=t<.86?1.008:1.0015),this.scale=Math.max(n,Math.min(e,r))}plass(e,t){let n=t.elements,r=[0,1,2].map(e=>Math.hypot(n[e],n[4+e],n[8+e]));this.G.uKs.value[e].set(r[0],r[1],r[2],0),this.G.uKo.value[e].set(n[12],n[13],n[14],0),this.G.uLB.value.set(n[0]/r[0],n[4]/r[0],n[8]/r[0],n[1]/r[1],n[5]/r[1],n[9]/r[1],n[2]/r[2],n[6]/r[2],n[10]/r[2])}cascade(e){let t=this.q,n=this.sc[e],r=this.G.uSunDir.value,i=t.casc[e],a=e===0?i*.62:i*.78,o=new H(0,0,-1).applyQuaternion(this.cam.quaternion);o.y*=.3,o.normalize();let s=this.cam.position.clone().addScaledVector(o,e===0?i*.45:i*.5),c=2*a/t.shadow,l=Math.abs(r.y)>.95?new H(0,0,1):new H(0,1,0);n.up.copy(l),n.position.copy(r),n.lookAt(0,0,0),n.updateMatrixWorld();let u=n.matrixWorld.clone().invert(),d=s.applyMatrix4(u);d.x=Math.round(d.x/c)*c,d.y=Math.round(d.y/c)*c,d.applyMatrix4(n.matrixWorld),n.position.copy(d).addScaledVector(r,420),n.left=-a,n.right=a,n.top=a,n.bottom=-a,n.near=1,n.far=420+Math.max(160,a*1.5),n.updateProjectionMatrix(),n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),this.plass(e,ch().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse)),e===0&&(this.G.uShTexel.value.z=c),e===1&&(this.G.uShTexel.value.w=c);let f=t.shadow,p=this.r;this.onShadow?.(e,n),this.sh.viewport.set(e*f,0,f,f),this.sh.scissor.set(e*f,0,f,f),this.sh.scissorTest=!0,p.setRenderTarget(this.sh),p.clear(!1,!0,!1),p.render(this.shadow,n)}tk={ok:!1,side:0,del:-1,x:0,z:0,nx:0,nz:0,R:1,b:1,t:1,M:ch(),ny:ch(),cam:new rt};treDirty=!0;tre={x:0,z:0,R:0};trekart(){let e=this.tk,{q:t,G:n,r}=this,i=t.tre,a=t.shadow,o=n.uSunDir.value,s=e.cam,c=t.casc[1]*.4,l=new H(0,0,-1).applyQuaternion(this.cam.quaternion),u=this.cam.position.x+this.ox+l.x*c,d=this.cam.position.z+this.oz+l.z*c,f=e.ok?Math.hypot(u-e.x,d-e.z):1e9,p=f>14;if(e.del<0?f>5||this.treDirty:p&&Math.hypot(u-e.nx,d-e.nz)>5){let n=e.R=t.casc[1]*.93+6,r=Math.sqrt(Math.max(0,1-o.y*o.y)),a=e.b=Math.min(n,n*o.y+16*r),c=e.t=Math.min(n,n*o.y+30*r),l=2*n/i,f=(a+c)/i;this.treDirty=!1,e.nx=u,e.nz=d,e.del=0,s.up.set(0,Math.abs(o.y)>.95?0:1,+(Math.abs(o.y)>.95)),s.position.copy(o),s.lookAt(0,0,0),s.updateMatrixWorld();let p=new H(u-this.ox,this.cam.position.y,d-this.oz).applyMatrix4(s.matrixWorld.clone().invert());p.x=Math.round(p.x/l)*l,p.y=Math.round(p.y/f)*f,s.position.copy(p.applyMatrix4(s.matrixWorld)).addScaledVector(o,420),s.left=-n,s.right=n,s.top=c,s.bottom=-a,s.near=1,s.far=420+Math.max(160,n*1.5),s.updateProjectionMatrix(),s.updateMatrixWorld(),s.matrixWorldInverse.copy(s.matrixWorld).invert(),e.ny.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.tre.x=u,this.tre.z=d,this.tre.R=n+Math.min(200,28*r/Math.max(.12,o.y))}if(e.del<0)return;let m=1-e.side,h=i/4;this.shadowRoot.visible=!1;do s.left=-e.R+e.del*2*e.R/4,s.right=s.left+2*e.R/4,s.updateProjectionMatrix(),this.onShadow?.(4,s),this.sh.viewport.set(m*i+e.del*h,a,h,i),this.sh.scissor.copy(this.sh.viewport),this.sh.scissorTest=!0,r.setRenderTarget(this.sh),r.clear(!1,!0,!1),r.render(this.shadow,s),e.del++;while(p&&e.del<4);if(this.shadowRoot.visible=!0,e.del===4){let t=this.sh.width,r=this.sh.height,s=Math.max(.055,Math.min(.17,.037/Math.max(.05,o.y)));e.del=-1,e.ok=!0,e.side=m,e.x=e.nx,e.z=e.nz,e.M.copy(e.ny),this.plass(3,e.M),n.uShT.value.set(i/t,i/r,m*i/t,a/r),n.uShU.value.set(2*e.R/i,.8*s/(2*e.R)*i/t,.8*s/(e.b+e.t)*i/r,0)}}kx=[0,1,2].map(()=>({x:1e9,z:0,n:0}));gammel(e,t,n){let r=this.kx[e],i=this.q.casc[e]*.5,a=new H(0,0,-1).applyQuaternion(this.cam.quaternion),o=this.cam.position.x+this.ox+a.x*i,s=this.cam.position.z+this.oz+a.z*i;return Math.hypot(o-r.x,s-r.z)<t&&++r.n<n?!1:(r.x=o,r.z=s,r.n=0,!0)}headShadow(){let e=this.G.uHeadP.value,t=this.G.uHeadD.value,n=this.hc,r=this.r;n.position.set((e[0].x+e[1].x)/2,(e[0].y+e[1].y)/2,(e[0].z+e[1].z)/2),n.up.copy(this.G.uHeadUp.value),n.lookAt(n.position.clone().add(t[0])),n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),this.G.uHeadM.value.copy(ch().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this.onShadow?.(3,n),r.setRenderTarget(this.hd),r.clear(!1,!0,!1),r.render(this.shadow,n)}render(e){let{r:t,G:n,cam:r,inCam:i}=this,a=t.getContext();if(this.frame++,t.info.reset(),this.qx)for(;this.qs.length>1&&a.getQueryParameter(this.qs[0],a.QUERY_RESULT_AVAILABLE);){let e=this.qs.shift();if(!a.getParameter(this.qx.GPU_DISJOINT_EXT)){let t=a.getQueryParameter(e,a.QUERY_RESULT)/1e6,n=this.gpu?Math.min(t,this.gpu*1.6+2):t;this.gpu=this.gpu?this.gpu*.92+n*.08:n}a.deleteQuery(e)}this.adapt();let o=null;this.qx&&this.qs.length<5&&(o=a.createQuery(),a.beginQuery(this.qx.TIME_ELAPSED_EXT,o)),this.inW=Math.max(64,Math.min(this.main.width,Math.round(this.W*this.scale))),this.inH=Math.max(36,Math.min(this.main.height,Math.round(this.H*this.scale)));let s=1+this.frame%16;this.jit.set(sh(s,2)-.5,sh(s,3)-.5);for(let e of[r,i])e.updateMatrixWorld(),e.matrixWorldInverse.copy(e.matrixWorld).invert();n.uCam.value.copy(r.position),n.uTime.value+=e,n.uO.value.w=this.frame%64,n.uRes.value.set(this.inW,this.inH);{let t=this.post.u;t.uMB.value=this.q.mb*Math.min(1,1/60/Math.max(e,.001)),t.uSharp.value=.55+.6*Math.max(0,Math.min(1,this.W/this.inW-1))}n.uMip.value=Math.max(-1.5,Math.log2(this.inW/this.W)-this.mip);let c=n.uSunDir.value;if(n.uShadowOn.value>.5){let e=this.q.casc;n.uSplit.value.set(e[0],e[1],e[2],0),this.lastSun.equals(c)||(this.lastSun.copy(c),this.shadowDirty=3,this.tk.ok=!1,this.tk.del=-1),this.shadowDirty>0?(this.cascade(2),this.cascade(1),this.cascade(0),this.shadowDirty=0):(this.cascade(0),this.gammel(1,2.5,20)?this.cascade(1):this.gammel(2,8,60)&&this.cascade(2)),this.trekart()}this.headOn&&n.uHeadCol.value.r>0&&n.uHeadShOn.value>.5&&this.headShadow();let l=this.jit.x*2/this.inW,u=this.jit.y*2/this.inH,d=r.projectionMatrix.clone(),f=i.projectionMatrix.clone();for(let e of[r,i])e.projectionMatrix.elements[8]-=l,e.projectionMatrix.elements[9]-=u,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();this.main.viewport.set(0,0,this.inW,this.inH),this.main.scissor.set(0,0,this.inW,this.inH),this.main.scissorTest=!0,t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(!0,!0,!1);let p=this.cockpit.visible;p&&(a.depthRange(0,.1),t.render(this.cockpit,i)),a.depthRange(.1,1),t.render(this.scene,r),t.render(this.blend,r),p&&(a.depthRange(0,.1),t.render(this.rute,i)),a.depthRange(0,1),r.projectionMatrix.copy(d),i.projectionMatrix.copy(f),r.projectionMatrixInverse.copy(d).invert(),i.projectionMatrixInverse.copy(f).invert();let m=ch().multiplyMatrices(d,r.matrixWorldInverse),h=ch().multiplyMatrices(f,i.matrixWorldInverse),g=this.prev.clone().multiply(m.clone().invert()),_=this.prevIn.clone().multiply(this.carPrev).multiply(this.car.clone().invert()).multiply(h.clone().invert()),v=this.prev.clone().multiply(this.carPrev).multiply(this.car.clone().invert()).multiply(m.clone().invert());this.post.u.uTime.value=n.uTime.value,this.post.render(t,this.main.texture,this.main.depthTexture,this.inW,this.inH,this.main.width,this.main.height,this.jit,g,_,v,e),this.prev.copy(m),this.prevIn.copy(h),this.carPrev.copy(this.car),o&&(a.endQuery(this.qx.TIME_ELAPSED_EXT),this.qs.push(o))}get info(){return{gpu:+this.gpu.toFixed(2),res:`${this.inW}x${this.inH}`,calls:this.r.info.render.calls,tris:this.r.info.render.triangles}}},uh=Y+`in vec3 position; uniform mat4 uIVP; out vec3 vD; void main(){ vec4 a=uIVP*vec4(position.xy,1.,1.); vD=a.xyz/a.w; gl_Position=vec4(position.xy,1.,1.); }`,dh=Y+r+G+`
in vec3 vD; uniform sampler2D uSky; uniform vec4 uSkyP; uniform vec4 uSkyQ; // P: k, styrke, elMap, natt  Q: disk, stjerner, avfarging, klarere blått
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash1(i),hash1(i+vec2(1,0)),f.x),mix(hash1(i+vec2(0,1)),hash1(i+vec2(1,1)),f.x),f.y); }
vec3 stars(vec3 d){ vec3 c=vec3(0.); vec3 a=abs(d); vec2 p=a.y>max(a.x,a.z)?d.xz/a.y:a.x>a.z?d.yz/a.x+7.:d.xy/a.z+17.; for(int k=0;k<2;k++){ float s=k==0?120.:270.; vec2 q=p*s, i=floor(q); vec3 h=hash3(i+float(k)*31.); vec2 o=fract(q)-.5-(h.xy-.5)*.7; float m=pow(h.z,k==0?170.:42.); c+=m*exp(-dot(o,o)*(k==0?95.:70.))*mix(vec3(1.,.82,.66),vec3(.72,.84,1.),fract(h.x*7.7))*(k==0?.85:.16); }
  float b=exp(-pow(dot(d,normalize(vec3(.55,.42,-.72)))*3.2,2.)); float m=n2(d.xz*5.+d.y*3.)*.6+n2(d.zx*13.-d.y*7.)*.4; c+=vec3(.30,.33,.42)*b*smoothstep(.3,.9,m)*.018; return c; }
void main(){ vec3 d=normalize(vD); float el=asin(clamp(d.y,-1.,1.)); vec3 c; vec3 hz=skyHz(vec3(d.x,max(d.y,0.),d.z));
  if(uSkyP.w>.5){ // natt: enten klart med måne og stjerner, eller lavt skydekke som tar opp lyset fra tettstedene
    float h=exp(-max(el,0.)*5.5); c=mix(mix(vec3(.0085,.0095,.0125),vec3(.026,.022,.019),h),mix(vec3(.0055,.0085,.0165),vec3(.017,.018,.024),h),uSkyQ.y)*uSkyP.y*30.; if(uSkyQ.y<.01){ oC=vec4(mix(c,hz*uFog2.w,exp(-max(el,0.)*9.)),1.); return; } c+=stars(d)*uSkyQ.y*smoothstep(-.01,.16,el); vec3 m=uSunDir; float x=dot(d,m); if(x>.99){ float r=acos(min(x,1.))/.0105; if(r<1.){ vec3 t=normalize(cross(m,vec3(0,1,0))); vec2 q=vec2(dot(d,t),dot(d,cross(t,m)))/.0105; float mm=.72+.28*n2(q*3.+4.)-.18*smoothstep(.35,.7,n2(q*1.9+9.)); c=vec3(1.,.97,.90)*mm*.95*smoothstep(1.,.93,r)+c*smoothstep(.93,1.,r); } c+=vec3(.5,.6,.8)*.018*exp(-r*.35); }
  } else {
    float e2=pow(sat(el/(PI*.5)), 1./uSkyP.z); if(uSkyP.z<1.01) e2=sat(el/(PI*.5)); vec3 q=vec3(d.x*uYaw.x+d.z*uYaw.y, d.y, -d.x*uYaw.y+d.z*uYaw.x); vec3 t=texture(uSky, vec2(atan(q.z,q.x)/(2.*PI), 1.-clamp(e2,.004,.996))).rgb; t=t*t; c=uSkyP.x*t/max(1.-t,.004)*uSkyP.y; c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),uSkyQ.z); c*=1.+vec3(-.20,.145,.06)*sat((c.b-c.r)/max(c.b,1e-4))*uSkyQ.w; // himmelbildet er litt for lilla mot veibildene
    if(uSkyQ.x>0.){ float x=dot(d,uSunDir); c+=uSunCol*(smoothstep(.99994,.99997,x)*26.*uSkyQ.x+pow(sat(x),900.)*.55+pow(sat(x),90.)*.05); }
  }
  c=mix(c,hz*uFog2.w,exp(-max(el,0.)*(uFog.x>.0008?9.:26.))*step(-1.,el)); if(el<0.) c=hz*uFog2.w; oC=vec4(max(c,vec3(0.)),1.); }`,fh=class{G;mesh;mat;data;cache=new Map;speil=new Map;env;hz;q={P:new U(.6,1,1,0),Q:new U(1,0,0,0),ivp:new ft,sky:{value:null}};uniforms={uSky:this.q.sky,uSkyP:{value:this.q.P}};constructor(e,t){this.G=t;let n=e.getContext();this.env=new pe(e,64,32,6,n.RGBA16F,n.RGBA,n.HALF_FLOAT,{d3:!0,clampT:!0}),n.texParameteri(n.TEXTURE_3D,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),t.uEnv.value=this.env.ext,this.hz=new ut(new Float32Array(256),32,2,te,i),this.hz.wrapS=dt,this.hz.minFilter=this.hz.magFilter=M,t.uHz.value=this.hz,this.mat=V(uh,dh,{...t,uIVP:{value:this.q.ivp},uSky:this.q.sky,uSkyP:{value:this.q.P},uSkyQ:{value:this.q.Q}},{depthTest:!0,depthWrite:!1,depthFunc:3});let r=new nr;r.setAttribute(`position`,new X(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new B(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=60}async set(e){let t=this.G,n=Math.PI/180,r=e.sky===`natt`,i=r?`skumring`:e.sky,[a,o,s]=await Promise.all([this.data??fetch(`sky/sky.json`).then(e=>e.json()),this.cache.get(i)??gt(`sky/${i}.avif`).then(e=>tt(e,{repeatS:!0,mip:!1})),this.speil.get(i)??fetch(`sky/${i}.bin`).then(e=>e.arrayBuffer()).then(e=>new Uint16Array(e))]);this.data=a,this.cache.set(i,o),this.q.sky.value=o,this.speil.set(i,s);let c=a[i],l=1-(e.skySat??1),u=l>0?s.slice():s;if(l>0)for(let e=0;e<u.length;e+=4){let t=[0,1,2].map(t=>pt.fromHalfFloat(u[e+t])),n=t[0]*.2126+t[1]*.7152+t[2]*.0722;for(let r=0;r<3;r++)u[e+r]=pt.toHalfFloat(t[r]+(n-t[r])*l)}for(let e=0;e<6;e++)this.env.sub(e,0,0,64,32,u.subarray(e*8192,(e+1)*8192));let d=e.az*n,f=e.el*n,p=t.uSunDir.value;p.set(Math.sin(d)*Math.cos(f),Math.sin(f),-Math.cos(d)*Math.cos(f));let m=Math.atan2(p.z,p.x),h=(c.sun?Math.atan2(c.sun[2],c.sun[0]):m+(e.yaw??0))-m;t.uYaw.value.set(Math.cos(h),-Math.sin(h),h/(2*Math.PI),0),t.uSunCol.value.setRGB(...e.sun,dn).multiplyScalar(e.sunI);let g=t.uSH.value,_=r&&!e.snowfall,v=_?[.62,.76,1.18]:r?[.86,.92,1.04]:[1,1,1],y=e.ambSat??(r?.25:1);for(let e=0;e<9;e++){let t=(c.sh[0][e]+c.sh[1][e]+c.sh[2][e])/3;g[e].set(...[0,1,2].map(n=>(t+(c.sh[n][e]-t)*y)*v[n]))}let b=this.hz.image.data;for(let t=0;t<32;t++)for(let n=0;n<2;n++){let i=(n?c.hz2:c.hz)[t],a=(i[0]+i[1]+i[2])/3,o=(n*32+t)*4;for(let t=0;t<3;t++)b[o+t]=(r?(_?n?[.009,.012,.02]:[.018,.019,.025]:n?[.014,.0145,.016]:[.026,.023,.021])[t]*28:a+(i[t]-a)*(1-l))*e.skyMul*(e.fogTint?.[t]??1);b[o+3]=1}this.hz.needsUpdate=!0,t.uAmb.value=e.amb;let x=[0,1,2].map(t=>(c.sh[t][0]*.282+c.sh[t][1]*.4886)/Math.PI*e.amb*v[t]+e.sun[t]*e.sunI*Math.sin(f)/Math.PI);t.uGround.value.set(x[0]*e.ground[0],x[1]*e.ground[1],x[2]*e.ground[2]),t.uFog.value.set(e.fog,e.fogH,110,e.glow),t.uFog2.value.set(.92,1,1.12,e.fogMax),t.uSunGlow.value.copy(t.uSunCol.value).multiplyScalar(.16),this.q.P.set(c.k,e.skyMul,e.elMap??1,+!!r),this.q.Q.set(+!!e.disc,+!!_,l,+(e.sky===`sommer`))}update(e){e.matrixWorld.elements;let t=new ft().copy(e.matrixWorld);t.elements[12]=t.elements[13]=t.elements[14]=0,this.q.ivp.copy(t).multiply(e.projectionMatrixInverse)}},ph=12288,mh=ph*2,hh=1024,gh=128,_h=1024,eg=6,tg=class{w;H;Nm;S;M;T;slots=[];cen=[];pend=new Map;inbox=[];h0=new Float32Array(_h*_h);c0=new Uint8Array(_h*_h);d0=new Uint8Array(_h*_h).fill(96);far=!1;uniforms;off=Array.from({length:eg},()=>new U);constructor(e,t){this.w=t;let n=e.getContext();this.H=new pe(e,_h,_h,eg,n.R32F,n.RED,n.FLOAT),this.Nm=new pe(e,_h,_h,eg,n.RGB10_A2,n.RGBA,n.UNSIGNED_INT_2_10_10_10_REV),this.S=new pe(e,_h,_h,eg,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE),this.M=new pe(e,_h,_h,eg,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE),this.T=new pe(e,_h,_h,3,n.R8,n.RED,n.UNSIGNED_BYTE);for(let e=0;e<eg;e++)this.slots.push(Array.from({length:64},()=>({bx:-99999,bz:0,ready:!1,min:0,max:0}))),this.cen.push([-99999,0]);this.uniforms={tH:{value:this.H.ext},tN:{value:this.Nm.ext},tS:{value:this.S.ext},tM:{value:this.M.ext},tT:{value:this.T.ext},uLs:{value:this.off}},t.addEventListener(`message`,({data:e})=>{e.t===`block`?this.inbox.push(e.o):e.t===`far`?this.far=!0:e.t===`feil`&&(console.warn(`blokk`,e.e),this.pend.delete(`${e.l},${e.bx},${e.bz}`))})}origin(e,t){for(let n=0;n<eg;n++){let r=_h<<n,i=(e+ph)/r,a=(t+ph)/r;this.off[n].set(1/r,i-Math.floor(i)+.5/_h,a-Math.floor(a)+.5/_h,1<<n)}}update(e,t,n=3){for(let e=0;e<n&&this.inbox.length;e++)this.take(this.inbox.shift());let r=e+ph,i=t+ph,a=[];for(let e=5;e>=0;e--){let t=gh<<e,n=this.cen[e];Math.abs(r/t-n[0])>.62&&(n[0]=Math.round(r/t)),Math.abs(i/t-n[1])>.62&&(n[1]=Math.round(i/t));for(let o=n[1]-4;o<n[1]+4;o++)for(let s=n[0]-4;s<n[0]+4;s++){let n=this.slots[e][(o&7)*8+(s&7)];if(n.bx===s&&n.bz===o)continue;let c=`${e},${s},${o}`;this.pend.has(c)||a.push([Math.hypot((s+.5)*t-r,(o+.5)*t-i)/t+(e>2?-9:e*-.6),e,s,o])}}if(this.pend.size<10&&a.length){a.sort((e,t)=>e[0]-t[0]);for(let[,e,t,n]of a.slice(0,10-this.pend.size))this.pend.set(`${e},${t},${n}`,1),this.w.postMessage({t:`block`,l:e,bx:t,bz:n})}}get idle(){return this.far&&!this.pend.size&&!this.inbox.length}take(e){this.pend.delete(`${e.l},${e.bx},${e.bz}`);let t=this.cen[e.l];if(e.bx<t[0]-4||e.bx>=t[0]+4||e.bz<t[1]-4||e.bz>=t[1]+4)return;let n=(e.bx&7)*gh,r=(e.bz&7)*gh;if(this.H.sub(e.l,n,r,gh,gh,e.H),this.Nm.sub(e.l,n,r,gh,gh,e.N),this.S.sub(e.l,n,r,gh,gh,e.S),this.M.sub(e.l,n,r,gh,gh,e.M),e.T&&this.T.sub(e.l-3,n,r,gh,gh,e.T),Object.assign(this.slots[e.l][(e.bz&7)*8+(e.bx&7)],{bx:e.bx,bz:e.bz,ready:!0,min:e.min,max:e.max}),e.C)for(let t=0;t<gh;t++){let i=(r+t)*_h+n,a=t*gh;this.h0.set(e.H.subarray(a,a+gh),i),this.c0.set(e.C.subarray(a,a+gh),i),this.d0.set(e.D.subarray(a,a+gh),i)}}slot(e,t,n){let r=gh<<e,i=Math.floor(t/r),a=Math.floor(n/r),o=this.slots[e][(a&7)*8+(i&7)];return o.ready&&o.bx===i&&o.bz===a?o:null}ready(e,t,n,r,i){let a=gh<<e;for(let o=Math.floor(n/a);o*a<=i;o++)for(let n=Math.floor(t/a);n*a<=r;n++){let t=this.slots[e][(o&7)*8+(n&7)];if(!t.ready||t.bx!==n||t.bz!==o)return!1}return!0}height(e,t){let n=e+ph,r=t+ph;if(!this.slot(0,n,r)){let e=this.slot(1,n,r)??this.slot(2,n,r);return e?(e.min+e.max)/2:NaN}let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=i&1023,l=i+1&1023,u=(a&1023)*_h,d=(a+1&1023)*_h,f=this.h0;return(f[u+c]*(1-o)+f[u+l]*o)*(1-s)+(f[d+c]*(1-o)+f[d+l]*o)*s}cover(e,t){return this.c0[(Math.round(t+ph)&1023)*_h+(Math.round(e+ph)&1023)]}sdf(e,t){let n=e+ph,r=t+ph,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=i&1023,l=i+1&1023,u=(a&1023)*_h,d=(a+1&1023)*_h,f=this.d0;return((f[u+c]*(1-o)+f[u+l]*o)*(1-s)+(f[d+c]*(1-o)+f[d+l]*o)*s)/8}},ng=16,rg=8,ig=1600,ag=`
uniform sampler2DArray tH, tN; uniform vec4 uLs[6]; uniform vec4 uRg[8]; uniform float uSnow; uniform vec4 uTnA, uTnB, uTnC, uTnD;
/** Er punktet på gulvet i en av de store tunnelene, eller mindre enn m meter utenfor åpningen? */
bool gulv(vec2 W, float y, float m){ float L=uTnB.x; if(L<=0.) return false; vec2 q=W-uTnA.xy; float s=dot(q,uTnA.zw), u=s/L; return s>-m&&s<L+m&&abs(q.y*uTnA.z-q.x*uTnA.w-u*(1.-u)*(uTnB.w+u*(uTnD.z+u*uTnD.w)))<uTnB.y+.4&&y<mix(uTnC.x,uTnC.y,sat(u))+1.5; }
/** Høyde på nivå l, der veibanen senkes litt så veiflaten alltid ligger øverst. */
float hAt(vec2 p, float l){ float t=min(l,5.); vec4 s=uLs[int(t)]; vec3 u=vec3(p*s.x+s.yz,t); float h=texture(tH,u).r; if(l<2.5){ float d=texture(tN,u).z*12.; h-=(.05+.06*l)*(1.-smoothstep(.0,.35+.5*l,d)); h+=uSnow*smoothstep(.15,1.5,d); } else h+=uSnow; return h; }
vec3 terrain(vec2 grid, vec4 inst, out float k){ float s=inst.z, l=inst.w; vec2 p=inst.xy+grid*s; float h=texture(tH,vec3(p*uLs[int(min(l,5.))].x+uLs[int(min(l,5.))].yz,min(l,5.))).r; float d=distance(uCam, vec3(p.x,h,p.y)); vec4 r=uRg[int(l)]; k=sat((d-r.x)*r.y);
  p-=fract(grid*.5)*2.*s*k; float a=hAt(p,l), b=hAt(p,l+1.); return vec3(p.x, mix(a,b,k), p.y); }
`,og=Y+ag+`
in vec2 position; in vec4 inst; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP; out vec2 vLm;
void main(){ float k; vec3 p=terrain(position,inst,k); if(gulv(p.xz,p.y,0.)) p.y-=.35; vP=p; vLm=vec2(inst.w,k); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(p.y<-1000.) gl_Position=vec4(uintBitsToFloat(0x7fc00000u)); }`,sg=`
uniform sampler2DArray tG, tGn, tS, tM; uniform float uMip; uniform vec4 uSea; // skudd (0-1), modenhet, fukt, -
struct Gnd { vec3 alb; vec3 N; float rough; float ao; float f0; };
vec4 G(float l, vec2 p, float m){ return texture(tG, vec3(p*m, l), uMip); }
vec3 Gn(float l, vec2 p, float m){ return texture(tGn, vec3(p*m, l), uMip).xyz; }
vec3 bump(vec3 N, vec2 t, float k){ t=(t*2.-1.)*k; return normalize(N + vec3(t.x, 0., -t.y)); }
`,cg=Y+n+r+sg+G+`
uniform sampler2DArray tN; uniform vec4 uLs[6]; in vec3 vP; in vec2 vLm;
#define TL(n) ((n)/1024.)   // hele fliser per 1024 m, så mønsteret tåler at rendersentrum flyttes
void main(){
  vec3 r=uCam-vP; float dist=length(r); vec3 V=r/dist; float jit=KORN;
  float lv=min(floor(vLm.x+.5)+step(jit*.98+.01,vLm.y),5.); int li=int(lv); vec2 W=vP.xz, uv=W*uLs[li].x+uLs[li].yz;
  vec4 nz=texture(uNoise,W/32.), nb=texture(uNoise,W/256.+.37), nc=texture(uNoise,W/1024.+.11);
  // organisk forskyvning av kantene mellom flatene
  vec2 uw=uv+(vec2(nz.x,nz.y)-.5)*(lv<.5?2.6:1.2)/1024.;
  vec4 n=texture(tN,vec3(uv,lv)), S=texture(tS,vec3(uw,lv)), M=texture(tM,vec3(uw,lv)); float var=texelFetch(tS, ivec3(ivec2(floor(fract(uv)*1024.)),li),0).a;
  vec2 e=n.xy*2.-1.; e*=abs(e); vec3 N=normalize(vec3(e.x,sqrt(max(.02,1.-dot(e,e))),e.y)); float sd=n.z*12., rd=0.; if(lv>2.5){ rd=n.z; sd=12.; }
  float field=S.r, forest=S.g, hard=S.b, skg=smoothstep(.2,.7,forest), rock=max(M.r, smoothstep(mix(.66,.80,skg),mix(.50,.62,skg),N.y+nz.z*.10-.05)*step(sd,40.)), wet=M.g, lawn=M.b, cano=M.a;
  float nearK=1.-smoothstep(40.,130.,dist); float edge=sd+(nz.y-.5)*.9+(nz.z-.5)*.5;
  float a1=fract(var*17.31), a2=fract(var*43.77), ang=floor(a2*12.)/12.*PI; vec2 fd=vec2(cos(ang),sin(ang)); float row=dot(W+uO.xy,fd);
  vec3 alb; float rough=.92, ao=1., f0=.035, trans=0.; vec2 tn=vec2(.5); float ns=1.; vec3 Ng=N;
#if SEASON==0
  // ---------------------------------------------------------------- vinter
  float bare=0.; vec4 s1=G(11.,W,TL(410.)), s2=G(12.,W,TL(360.)); vec3 n1=Gn(11.,W,TL(410.)), n2=Gn(12.,W,TL(360.)); float dirty=(1.-smoothstep(.0,2.8,edge))*uSea.z;
  float pk=max(1.-smoothstep(.2,2.6,edge), hard*.75); alb=mix(s1.rgb*1.03,s2.rgb,pk); tn=mix(n1.xy,n2.xy,pk); rough=mix(.72,.62,pk); ns=mix(.55,1.1,pk);
  alb*=mix(vec3(1.),vec3(.66,.62,.57),dirty*(.35+.65*nz.w)*.8); alb*=.94+.08*nb.x+.04*nc.y;
  // furer og stubb under snøen
  float fz=field*nearK; if(fz>.01){ float p=row*(a1<.45?2.2:4.5); float w=sin(p*2.*PI)*.5+.5; Ng=normalize(N+vec3(fd.x,0.,fd.y)*cos(p*2.*PI)*(a1<.45?.10:.04)*fz); float st=step(.45,a1)*smoothstep(.80,.93,nz.w*.6+w*.42)*fz*(1.-smoothstep(12.,55.,dist)); alb=mix(alb,vec3(.42,.33,.19),st*.75); }
  // gresstuster i kanten, barnåler og lyng under trærne
  float gr=(1.-field)*(1.-hard)*(1.-wet); float tuft=smoothstep(.83,.95,nz.w*.55+nz.z*.5)*smoothstep(.4,1.6,edge)*(1.-smoothstep(3.,16.,edge))*gr; vec4 g3=G(3.,W,TL(320.)); float nk=smoothstep(.42,.86,cano+nz.y*.42-.16)*.72*(1.-rock);
  alb=mix(alb,vec3(.33,.27,.15),tuft*.55*(1.-smoothstep(25.,90.,dist))); alb=mix(alb,g3.rgb*.8,nk); rough=mix(rough,.95,nk);
  vec4 rk=G(10.,vec2(W.x+W.y,vP.y),TL(256.)); float rx=rock*smoothstep(.93,.70,N.y+nz.y*.16); alb=mix(alb,rk.rgb,rx); rough=mix(rough,.9,rx);
  alb=mix(alb,vec3(.70,.74,.79)*(.9+.12*nb.z),wet*step(.6,wet)); trans=0.; f0=.03;
  ao=1.-cano*.40; if(rd>0.) alb=mix(alb,vec3(.66,.68,.70),rd*.75);
  // glitter i solen
  if(dist<26.&&uSunCol.x>.6){ vec2 c=floor(W*170.); vec3 h=hash3(c+uO.xy); float g=step(.985,h.x)*pow(sat(dot(normalize(vec3(h.y-.5,.42,h.z-.5)),normalize(V+uSunDir))),90.); alb+=g*3.*(1.-smoothstep(8.,26.,dist))*(1.-pk*.6); }
#else
  // ---------------------------------------------------------------- vår og sommer
  // grus er 0,5 og asfalt 1 i hard. Ugress i flekker på grusen, og skogbunn der kronene står tett selv om kartet sier gress
  // i kanten mellom asfalt og gress går verdien innom grus uten at det er grus der: da avgjør de fire nærmeste rutene
  float asf=step(.74,hard); if(hard>.03&&hard<.97){ ivec2 p=ivec2(floor(fract(uw)*1024.-.5)); float mx=0., gu=0.; for(int i=0;i<4;i++){ float q=texelFetch(tS,ivec3((p+ivec2(i&1,i>>1))&1023,li),0).b; mx=max(mx,q); if(q>.3&&q<.7) gu=1.; } if(gu<.5) asf=step(.7,mx); }
  float hd=asf>.5?smoothstep(.34,.62,hard):smoothstep(.10,.42,hard); if(asf<.5){ vec4 n8=texture(uNoise,W/8.); hd*=1.-.60*smoothstep(.60,.84,n8.w*.36+n8.z*.30+nz.z*.10+nb.y*.24)*(1.-smoothstep(30.,110.,dist)*.55); } float bunn=smoothstep(.58,.88,cano+(nz.y-.5)*.3)*(1.-hd)*(1.-field)*(1.-lawn*.55)*.9; forest*=mix(.12,1.,smoothstep(.02,.24,cano+(nb.x-.5)*.16)); /* lysninger og hogstflater gror igjen med gress */ forest=max(forest,bunn); lawn*=1.-bunn;
  float w[7]; float open=1.-max(max(field,forest),max(max(hd,rock),max(wet,lawn)));
  float vg=1.-smoothstep(-.15,.34,sd+(nz.y-.5)*.50+(nz.z-.5)*.35); vg*=1.-.92*asf*smoothstep(.2,.6,hard); float verge=(1.-smoothstep(1.6,6.5,edge+(nb.y-.5)*3.))*(1.-hd)*(1.-lawn*.8);
  w[0]=max(open,0.)+.001; w[1]=field*(1.-smoothstep(.5,.0,(edge-3.)*.5)); w[2]=forest; w[3]=hd; w[4]=rock; w[5]=lawn; w[6]=max(verge*.9, 0.);
  for(int i=0;i<6;i++) w[i]*=1.-w[6]*(i==3?.2:1.);
  float ly[7]=float[7](0.,1.,3.,asf>.5?8.:5.,10.,0.,1.); float sc[7]=float[7](TL(320.),TL(288.),TL(320.),TL(426.),TL(256.),TL(394.),TL(352.));
  vec3 tt[7]; float dry=nb.x*.6+nc.x*.4;
  #if SEASON==2
  tt[0]=mix(vec3(.74,.60,.92),vec3(1.18,.80,1.35),smoothstep(.45,.95,dry)); tt[2]=vec3(1.05,1.,.9); tt[5]=mix(vec3(.90,.75,.94),vec3(1.34,.94,1.18),smoothstep(.45,.95,nb.x*.55+nz.x*.45))*(.90+.22*nb.z); tt[6]=mix(vec3(.50,.58,.62),vec3(.80,.74,.80),nz.x);
  if(a1<.56){ tt[1]=mix(vec3(.46,.72,.46),vec3(1.16,1.20,1.10),sat(uSea.y+a2*.5-.12)); ly[1]=2.; } else if(a1<.86) tt[1]=vec3(.88,.90,1.0); else tt[1]=vec3(.62,.74,.80);
  #else
  tt[0]=mix(vec3(.98,.94,1.0),vec3(1.65,1.16,1.55),smoothstep(.30,.90,dry)); tt[2]=vec3(1.15,1.02,.95); tt[5]=vec3(1.10,1.02,1.05); tt[6]=mix(vec3(.78,.88,.80),vec3(1.22,1.10,1.10),nz.x);
  if(a1<.55){ ly[1]=4.; tt[1]=vec3(1.)*(.92+.2*a2); } else if(a1<.82){ ly[1]=4.; tt[1]=vec3(.92,1.10,.80); } else { ly[1]=0.; tt[1]=vec3(1.0,1.08,.9); }
  #endif
  tt[3]=asf>.5?vec3(.985,.95,.915)*1.32:vec3(1.); tt[4]=vec3(1.);
  int i1=0,i2=0; float b1=-1.,b2=-1.; for(int i=0;i<7;i++){ if(w[i]>b1){ b2=b1;i2=i1;b1=w[i];i1=i; } else if(w[i]>b2){ b2=w[i];i2=i; } }
  vec2 q1=i1==4?vec2(W.x+W.y,vP.y):W, q2=i2==4?vec2(W.x+W.y,vP.y):W;
  vec4 c1=G(ly[i1],q1,sc[i1]), c2=vec4(0.); vec3 m1=Gn(ly[i1],q1,sc[i1]), m2=m1; float t=0.;
  if(b2>.02){ c2=G(ly[i2],q2,sc[i2]); m2=Gn(ly[i2],q2,sc[i2]); float d1=b1+c1.a*.35, d2=b2+c2.a*.35, mx=max(d1,d2)-.16; float x1=max(d1-mx,0.), x2=max(d2-mx,0.); t=x2/(x1+x2+1e-5); }
  // større mønster så flisene ikke gjentar seg
  float mv=1.; if(i1==2||i2==2&&t>.3){ vec4 mo=G(0.,W,TL(352.)); float k=smoothstep(.30,.62,nz.y*.55+nb.z*.35+nz.w*.25)*.85; vec3 q=mo.rgb*mix(vec3(.62,.62,.7),vec3(1.0,.80,.8),nb.x); if(i1==2) c1.rgb=mix(c1.rgb,q,k); else c2.rgb=mix(c2.rgb,q,k); }
  if(i1==3||i2==3&&t>.3){ vec4 mo=G(asf>.5?8.:5.,vec2(W.y,-W.x),TL(301.)); float k=smoothstep(.36,.64,nz.w*.5+nb.w*.3+nz.x*.2); if(i1==3) c1.rgb=mix(c1.rgb,mo.rgb,k); else c2.rgb=mix(c2.rgb,mo.rgb,k); }
  alb=mix(c1.rgb*tt[i1],c2.rgb*tt[i2],t)*mv; tn=mix(m1.xy,m2.xy,t); rough=mix(m1.z,m2.z,t)*.25+.72; alb*=.82+.26*nz.x+.16*nb.y; ns=.9;
  float fw=(i1==1?1.-t:i2==1?t:0.);
  if(fw>.02){ // sårader og sprøytespor
    float aa=fwidth(row)*1.2; float s=abs(fract(row/18.)*18.-9.); float tr=(smoothstep(.34+aa,.16,abs(s-.95)))*fw*smoothstep(240.,60.,dist); alb*=1.-tr*.42; float rw=sin(row*2.*PI*(ly[1]==4.?1.6:6.5)); float rk=fw*(1.-smoothstep(18.,70.,dist)); Ng=normalize(N+vec3(fd.x,0.,fd.y)*cos(row*2.*PI*(ly[1]==4.?1.6:6.5))*.16*rk); alb*=1.+rw*.10*rk;
    alb*=.90+.22*nc.z; }
  // grus i veikanten
  if(vg>.01){ vec4 g=G(5.,W,TL(464.)); vec3 gn=Gn(5.,W,TL(464.)); float k=sat(vg*1.5+(g.a-.5)*.7-.15); alb=mix(alb,g.rgb*vec3(.50,.47,.42),k); tn=mix(tn,gn.xy,k); rough=mix(rough,.9,k); }
  ao=(1.-cano*.55); alb*=1.-cano*.18; if(rd>0.) alb=mix(alb,vec3(.20,.195,.19),rd*.6);
  if(wet>.6){ float k=smoothstep(.6,.9,wet); vec2 wv=(texture(uNoise,W/8.+uTime*.011).zw+texture(uNoise,W/16.-uTime*.008).wz-1.)*.05; alb=mix(alb,vec3(.018,.024,.022),k); rough=mix(rough,.07,k); Ng=normalize(mix(Ng,vec3(wv.x,1.,wv.y),k)); tn=mix(tn,vec2(.5),k); f0=mix(f0,.02,k); ao=mix(ao,1.,k); }
  trans=.12; alb*=BAR;
#endif
  Surf s; s.P=vP; s.V=V; s.N=bump(Ng,tn,ns*(1.-smoothstep(60.,260.,dist)*.8)); alb=mix(alb,dot(alb,vec3(.30,.60,.10))*vec3(1.08,1.03,.82),.45*sat(LAMPE)*smoothstep(.05,.35,(alb.g-max(alb.r,alb.b))/max(alb.g,1e-3)+.12)); s.alb=alb; s.rough=rough; s.f0=vec3(f0); s.ao=ao; s.trans=trans; s.wrap=.0;
  float sh=sunShadow(vP,N,jit); sh*=mix(1.,1.-cano*.72,smoothstep(uSplit.z*.6,uSplit.z,dist));
  oC=vec4(fog(shade(s,sh,jit),vP),1.);
}`,lg=Y+ag+`
in vec2 position; in vec4 inst; uniform sampler2DArray tT; uniform vec4 uLod; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP; out float vD; flat out float vL;
void main(){ float k; vec3 p=terrain(position,inst,k); float l=clamp(inst.w,3.,5.); vec2 uv=p.xz*uLs[int(l)].x+uLs[int(l)].yz; float t=texture(tT,vec3(uv,l-3.)).r*51.; vec4 nz=textureLod(uNoise,p.xz/256.,0.); p.y+=t>1.?t*(.82+.36*nz.x):-3.; vP=p; vL=l; vD=distance(p.xz,uCam.xz); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(vD<uLod.z*.55) gl_Position=vec4(uintBitsToFloat(0x7fc00000u)); }`,ug=Y+n+r+G+`
uniform sampler2DArray tT, tN; uniform vec4 uLs[6]; uniform vec4 uLod; in vec3 vP; in float vD; flat in float vL;
void main(){ float jit=KORN; if(fract(jit*7.13+.37)>=smoothstep(uLod.z*.66,uLod.z*.92,vD)) discard; vec2 W=vP.xz; vec3 u=vec3(W*uLs[int(vL)].x+uLs[int(vL)].yz,vL-3.); float e=1./1024.; float t0=texture(tT,u).r*51.; if(t0<1.2) discard;
  float tx=(texture(tT,u+vec3(e,0,0)).r-texture(tT,u-vec3(e,0,0)).r)*51./(2.*uLs[int(vL)].w), tz=(texture(tT,u+vec3(0,e,0)).r-texture(tT,u-vec3(0,e,0)).r)*51./(2.*uLs[int(vL)].w); vec2 g=texture(tN,vec3(u.xy,vL)).xy*2.-1.; g*=abs(g);
  vec4 n1=texture(uNoise,W/32.), n2=texture(uNoise,W/64.+.4), n3=texture(uNoise,W/512.+.2), n4=texture(uNoise,W/1024.+.7); vec3 N=normalize(vec3(g.x-tx*.7+(n1.x-.5)*1.3,1.,g.y-tz*.7+(n1.y-.5)*1.3)); float cr=.55+.75*n1.z*n1.w+.35*n2.x; float dec=smoothstep(.62,.80,n3.x*.7+n4.y*.4+(n2.y-.5)*.35), pin=smoothstep(.45,.6,n3.y*.6+n2.z*.45);
#if SEASON==0
  vec3 alb=mix(mix(vec3(.085,.100,.098),vec3(.125,.135,.128),pin),vec3(.235,.205,.190),dec)*cr; alb=mix(alb,vec3(.78,.81,.86),smoothstep(.62,.95,n1.x*.6+n2.w*.5)*.55); float tr=0.;
#elif SEASON==1
  vec3 alb=mix(mix(vec3(.026,.040,.020),vec3(.045,.058,.032),pin),vec3(.095,.110,.040),dec)*cr; float tr=.35;
#else
  vec3 alb=mix(mix(vec3(.022,.036,.019),vec3(.040,.054,.030),pin),vec3(.056,.076,.028),dec)*cr; float tr=.35;
#endif
  vec3 V=normalize(uCam-vP); float nl=dot(N,uSunDir); vec3 dif=uSunCol*(sat(nl*.8+.2)+tr*sat(-nl*.8+.2)*.5)*.55;
#if SEASON!=0
  alb*=BAR;
#endif
  oC=vec4(fog(alb*(dif/PI+irradiance(N)*uAmb*.8),vP),1.); }`,dg=class{clip;G;T;canopy;inst2;geo2;cmat;lod={value:new U(0,0,1400,0)};mesh;inst;n=0;rg=Array.from({length:rg},()=>new U);range=[];fr=new ie;pm=new ft;box=new it;mat;geo;constructor(e,t,n){this.clip=e,this.G=t,this.T=n;let r=this.geo=W(new cn),i=[],a=[];for(let e=0;e<=ng;e++)for(let t=0;t<=ng;t++)i.push(t,e);for(let e=0;e<ng;e++)for(let t=0;t<ng;t++){let n=e*17+t,r=n+1,i=n+ng+1,o=i+1;a.push(n,i,o,n,o,r)}r.setAttribute(`position`,new X(new Float32Array(i),2)),r.setIndex(a),this.inst=new x(new Float32Array(ig*4),4),this.inst.setUsage(f),r.setAttribute(`inst`,this.inst),this.mesh=new B(r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5;let o=this.geo2=W(new cn);o.setAttribute(`position`,r.getAttribute(`position`)),o.setIndex(r.index),this.inst2=new x(new Float32Array(ig*4),4),this.inst2.setUsage(f),o.setAttribute(`inst`,this.inst2),this.canopy=new B(o),this.canopy.frustumCulled=!1,this.canopy.renderOrder=4.8,this.quality(90),this.season(2)}quality(e){this.range=[];for(let t=0;t<rg;t++){let n=e*2**t;this.range.push(n),this.rg[t].set(n*.72,1/(n*.24),0,0)}this.range[7]=1e9,this.rg[7].set(1e9,0,0,0)}season(e){this.mat?.dispose(),this.mat=V(og,cg,{...this.G,...this.T,...this.clip.uniforms,uRg:{value:this.rg}},{def:{SEASON:e}}),this.mesh.material=this.mat,this.cmat?.dispose(),this.cmat=V(lg,ug,{...this.G,...this.T,...this.clip.uniforms,uRg:{value:this.rg},uLod:this.lod},{def:{SEASON:e}}),this.canopy.material=this.cmat}update(e,t,n){this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.n=0;let r=this.inst.array,i=this.clip,a=e.position.x+t+ph,o=e.position.y,s=e.position.z+n+ph,c=this.range,l=this.box,u=this.fr,d=t+ph,f=n+ph,p=(e,t,n,r)=>{let a=null;for(let r=Math.min(e,5);r<6&&!a;r++)a=i.slot(r,t+1,n+1);l.min.set(t-d,(a?.min??0)-3,n-f),l.max.set(t+r-d,(a?.max??300)+3,n+r-f),e>5&&(l.min.y=0,l.max.y=320)},m=(e,t,n)=>{let r=Math.max(e-a,0,a-e-n),i=Math.max(t-s,0,s-t-n),c=Math.max(l.min.y-o,0,o-l.max.y);return Math.hypot(r,c,i)},h=(e,t,n)=>{if(this.n>=ig)return;let i=this.n++*4;r[i]=t-d,r[i+1]=n-f,r[i+2]=1<<e,r[i+3]=e},g=(e,t,n)=>{let r=32<<e,a=r/2;if(p(e,t,n,r),!u.intersectsBox(l))return;let o=e>0&&m(t,n,r)<c[e-1];for(let r=0;r<4;r++){let s=t+(r&1)*a,d=n+(r>>1)*a;if(o){if(p(e-1,s,d,a),!u.intersectsBox(l))continue;if(m(s,d,a)<c[e-1]&&(e>3||i.ready(e-1,s-2,d-2,s+a+2,d+a+2))){g(e-1,s,d);continue}}else if(p(e,s,d,a),!u.intersectsBox(l))continue;h(e,s,d)}};for(let e=0;e<mh;e+=4096)for(let t=0;t<mh;t+=4096)g(7,t,e);this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.n*4),this.inst.needsUpdate=!0,this.geo.instanceCount=this.n;let _=this.inst2.array,v=this.lod.value.z*.55,y=e.position.x,b=e.position.z,x=0;for(let e=0;e<this.n;e++){let t=e*4,n=r[t+3],i=16<<n;n<3||Math.hypot(Math.max(Math.abs(r[t]-y),Math.abs(r[t]+i-y)),Math.max(Math.abs(r[t+1]-b),Math.abs(r[t+1]+i-b)))<v||_.set(r.subarray(t,t+4),x++*4)}this.inst2.clearUpdateRanges(),this.inst2.addUpdateRange(0,x*4),this.inst2.needsUpdate=!0,this.geo2.instanceCount=x,this.canopy.visible=x>0}get patches(){return this.n}dispose(){this.geo.dispose(),this.mat.dispose()}},fg=`vec4 pull(vec3 p, float k){ vec4 a=projectionMatrix*viewMatrix*vec4(p,1.), b=projectionMatrix*viewMatrix*vec4(uCam+(p-uCam)*(1.-k),1.); a.z=b.z/b.w*a.w; return a; }`,pg=Y+`
in vec3 position; in vec4 nrm; in vec2 uv; in uvec4 a, b; in vec2 w; uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
out vec3 vP; out vec3 vN; out vec2 vSD; out vec2 vW; flat out uvec4 vA; flat out uvec4 vB;
${fg}
void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; vP=p; vN=nrm.xyz; vSD=uv; vW=w*.001; vA=a; vB=b; gl_Position=pull(p, nrm.w>0.? .0026+nrm.w*.0056 : 0.); }`,mg=Y+n+r+sg+G+`
uniform sampler2D tR0, tR1; in vec3 vP, vN; in vec2 vSD, vW; flat in uvec4 vA; flat in uvec4 vB;
#define TL(n) ((n)/1024.)
float strip(float x, float c, float w, float f){ return sat((min(x+f*.5,c+w*.5)-max(x-f*.5,c-w*.5))/f); }
float dash(float s, float on, float per, float f){ float a=s-f*.5, b=s+f*.5; return sat(((floor(b/per)*on+min(mod(b,per),on))-(floor(a/per)*on+min(mod(a,per),on)))/f); }
void main(){
  int kind=int(vA.z), cls=int(vB.x); uint m=vA.x|(vA.y<<8); float var=float(vA.w)/255., s=vSD.x, d=vSD.y, hw=vW.x, kb=vW.y, ad=abs(d);
  vec3 r=uCam-vP; float dist=length(r); vec3 V=r/dist, N=normalize(vN); if(dot(N,V)<0.&&kind<9) N=N; float jit=KORN; vec2 W=vP.xz; float fd=max(fwidth(d),1e-4), fs=max(fwidth(s),1e-4);
  bool one=(vB.y&1u)!=0u, fast=(vB.y&2u)!=0u, urban=(vB.y&4u)!=0u, tun=(m&256u)!=0u&&kind<9; float near=1.-smoothstep(40.,140.,dist);
  vec4 nz=texture(uNoise,W/32.), nb=texture(uNoise,W/256.+.37), nf=texture(uNoise,W/4.);
  vec3 alb=vec3(.2); float rough=.9, ao=1., f0=.04, trans=0., wrap=0.; vec2 tn=vec2(.5); float ns=1.; vec3 T=normalize(cross(vec3(N.y,-N.x,0.)+1e-4,N));
  float fm=one&&cls!=0&&kb>1.?min((kb-hw+.17)*.5,0.):0.; // midten av enveisfeltet, mellom den gule og den hvite linja
  float edge=hw-ad; bool blk=d<0.?(m&1024u)!=0u:(m&2048u)!=0u;
  bool road=kind<=2||kind==5||kind==6||kind==7, car=kind==0||kind==1||kind==5||kind==6;
  if(kind<=2&&!blk&&!tun&&(m&128u)==0u){ float er=(nz.y-.5)*(kind==1?.55:.20)+(nf.z-.5)*(kind==1?.24:.10)+(kind==1?.10:.045); if(edge<er*step(dist,170.)) discard; }
#if SEASON==0
  // ------------------------------------------------ vinter
  if(kind<=3||(kind>=5&&kind<=7)){
    vec4 q; vec2 uv; float two=one&&cls!=0?0.:step(2.6,hw); if(kind>=3){ uv=W/8.; q=vec4(.5,.5,.35,.05); if(kind!=3){ vec4 t=texture(tR1,vec2(.5+(nz.x-.5)*.6,W.y/16.)); q=mix(q,t,.35); } }
    else { // to spor i hvert felt, i samme størrelse på alle veier; samme plassering som i fysikken (ground.ts)
      float v=s/16.+var*7., dl=d-fm, lc=(kb>1.?kb:hw)*.5; if(one&&cls==0&&kb>1.){ dl=d+max(hw-kb-.6,0.); two=step(2.7,kb); } dl+=(texture(uNoise,vec2(s/110.+var*3.,.31)).x-.5)*.34; vec2 gx=vec2(dFdx(dl)/8.,dFdx(v)), gy=vec2(dFdy(dl)/8.,dFdy(v));
      if(two>.5||(one&&cls!=0)){ float x=two>.5?abs(dl)-lc+1.68:dl+1.68; q=textureGrad(tR0,vec2(.5+(two>.5?sign(dl):1.)*clamp(x,0.,3.9)/8.,v),gx,gy); q.xy=mix(q.xy,vec2(.5),max(sat((x-3.2)*2.),sat(-x*5.))); float t=abs(abs(x-1.68)-.77); q.z=max(q.z,(.42+.50*nz.z)*exp(-pow(max(t-.24,0.)/(.12+.36*nf.y),2.))); } // sporene slingrer litt og går gradvis over i løsere snø
      else { float bs=one?1.:clamp(hw/1.75,.80,1.5); q=mix(texture(tR1,vec2(.5+dl/(4.*bs),v)),vec4(.5,.5,.35,.05),smoothstep(1.7,2.1,abs(dl)/bs)); }
      if((m&512u)!=0u) q=mix(q,vec4(.5,.5,.55,.1),.5); }
    float traf=cls<=1?1.:cls==2?.85:cls==3?.62:cls==4?.38:.25; if(kind==3||kind==2) traf=.35; float pack=q.z*mix(.55,1.,traf), ice=q.w*traf; float loose=smoothstep(.62,.02,edge+(nz.y-.5)*.5)*(kind<=2?1.:0.);
    pack*=1.-loose; ice*=1.-loose; vec4 a=G(11.,W,TL(410.)), b=G(12.,W,TL(360.)), c=G(14.,W,TL(512.)); vec3 n1=Gn(11.,W,TL(410.)), n2=Gn(14.,W,TL(512.));
    vec3 fresh=mix(a.rgb,c.rgb,.5)*1.02, pk=b.rgb*vec3(.80,.815,.83); alb=mix(fresh,pk,smoothstep(.12,.7,pack)); alb*=.92+.12*nb.x;
    // sand og skitt i sporene på veier med trafikk
    float dirt=traf*smoothstep(.2,.9,pack+nb.y*.4)*(.35+.65*nz.w); alb*=mix(vec3(1.),vec3(.70,.655,.60),dirt*uSea.z*.85); float grit=smoothstep(.55,.66,texture(uNoise,W*.9+.4).w*.5+texture(uNoise,W.yx*1.7+.13).w*.5)*smoothstep(.30,.70,nf.z*.6+nz.w*.4)*traf*(1.-smoothstep(14.,50.,dist)); // strøsand alb=mix(alb,vec3(.16,.13,.10),grit*.55*(.3+pack));
    float ik=smoothstep(.25,.85,ice+(nz.x-.5)*.35); alb=mix(alb,vec3(.30,.345,.385)*(.8+.4*nf.x),ik*.80); rough=mix(mix(.80,.50,pack),.17+.12*nf.y,ik*.9); f0=mix(.035,.045,ik);
    if(cls==0&&kind==0){ // E18: saltet og slitt, våt asfalt i hjulsporene
      vec4 t=G(8.,W,TL(426.)); float k=smoothstep(.42,.66,pack*.85+(nz.x-.5)*.45+(nb.z-.5)*.35); alb=mix(alb,t.rgb*.40,k*.9); rough=mix(rough,.34,k); }
    tn=mix(mix(n1.xy,n2.xy,.6),vec2(.5),pack*.75); vec3 X=normalize(cross(vec3(0,1,0),T)); ns=.55;
    // sporenes relieff, i veiens eget aksesystem
    if(kind<=2){ vec2 e=(q.xy*2.-1.)*(1.-loose)*mix(1.,.35,smoothstep(30.,140.,dist)); vec3 Rr=normalize(vec3(dFdx(vP))*dFdy(s)-vec3(dFdy(vP))*dFdx(s)); Rr*=sign(dot(Rr,dFdx(vP)*dFdx(d)+dFdy(vP)*dFdy(d))); vec3 Tt=normalize(cross(Rr,N)); vec3 St=dFdx(vP)*dFdx(s)+dFdy(vP)*dFdy(s); Tt*=sign(dot(Tt,St)); N=normalize(N+Rr*e.x*.75-Tt*e.y*.75); }
    trans=0.;
  } else if(kind==8){ // brøytekant
    float o=vSD.y; vec4 a=G(14.,W,TL(512.)), b=G(11.,W,TL(410.)); vec3 n1=Gn(14.,W,TL(512.)); alb=mix(a.rgb,b.rgb,.4)*1.02; float low=smoothstep(.75,-.1,o); float traf=cls<=1?1.:cls==2?.8:cls==3?.5:.2; alb*=mix(vec3(1.),vec3(.60,.55,.49),low*traf*(.35+.65*nz.w)*uSea.z*.95); tn=n1.xy; ns=1.25; rough=.86; vec3 bump3=vec3(nf.x-.5,nf.y-.5,nz.z-.5); N=normalize(N+bump3*vec3(.55,.25,.55)*near); ao=mix(.80,1.,smoothstep(-.3,.4,o)); alb*=.9+.16*nf.z; wrap=.08;
  } else if(kind==4||kind==12||kind==13){ vec4 a=G(12.,W,TL(360.)); float t=kind==4?mix(.5,.88,smoothstep(.5,.9,N.y)):kind==13&&(vB.y&1u)!=0u?.45+.55*smoothstep(.36,.62,nz.x*.6+nf.y*.4):1.; alb=mix(vec3(.26,.255,.25),a.rgb,t); rough=.85; }
  else
#endif
  if(kind<=2||(kind>=5&&kind<=7)){
    // ------------------------------------------------ bar vei
    bool grus=kind==1||kind==6||(kind==7&&var>.45); 
    if(!grus){
      float L=cls<=1?(var>.35?7.:8.):cls==2?(var>.7?7.:8.):8.; if(kind==5) L=8.; if(kind==2) L=8.; vec4 a=G(L,W,TL(426.)); vec3 n=Gn(L,W,TL(426.)); alb=a.rgb; tn=n.xy; rough=.80+.16*n.z; ns=1.;
      alb*=mix(1.08,1.42,var)*(.90+.20*nb.x)*(.93+.14*nz.x); if(L<7.5) alb*=1.5; float gk=texture(uNoise,W*1.0+.21).w*.6+texture(uNoise,W.yx*2.+.37).w*.4; alb*=mix(1.,.44+1.12*gk,1.-smoothstep(4.,24.,dist)); // kornet i dekket, stein på en til to centimeter
      { float st=texture(uNoise,vec2(d*.21+var*5.,s/480.)).y*.6+texture(uNoise,vec2(d*.40+var*3.,s/160.+.4)).x*.4; if(kind==0) alb*=.86+.28*st; } // slitasjen går i lange striper langs veien
      float lc=(hw>2.3&&!one)||one?(kb>1.?kb*.5:hw*.5):0.; float off=one&&cls==0?-max(hw-kb-.6,0.):0.; float x=abs(abs(d-off-fm)-(one&&(cls!=0||kb<2.7)?0.:lc)); float tr=exp(-pow((x-.74)/.26,2.)); if(kind==5||kind==2) tr=0.; float oil=exp(-x*x*9.)*step(.5,float(kind==0));
      alb*=1.+tr*.07*(.5+nb.z)-oil*.12*(.4+.6*nz.w); rough-=tr*.10; alb=mix(alb,vec3(lum(alb))*vec3(1.04,1.,.965),.8)*.94*ASFALT;
      // lapper, sprekker og skjøter, mest på fylkes- og kommunale veier
      float wear=cls==0?.1:cls==1?.35:cls==2?.8:1.; if(kind==0&&dist<160.){
        vec2 cell=vec2(floor(s/23.),d>0.?1.:0.); vec3 h=hash3(cell+var*91.); float x0=h.y*13., x1=x0+1.6+h.z*h.z*8., sm=mod(s,23.); float pa=step(h.x,.07*wear)*step(x0,sm)*step(sm,x1)*step(.12+h.z*.7,ad)*step(ad,hw-.25-h.y*.6); vec4 pt=G(7.,W+7.,TL(426.)); alb=mix(alb,pt.rgb*(1.35+.35*h.y)*ASFALT,pa*(.35+.45*h.z)); alb*=1.-.45*step(h.x,.07*wear)*step(.12+h.z*.7,ad)*step(ad,hw-.25-h.y*.6)*(strip(sm,x0,.03,max(fs,.02))+strip(sm,x1,.03,max(fs,.02))); // lapp med mørk skjøt
        float cj=s+(nz.y-.5)*1.4+(nf.x-.5)*.22; float ci=floor(cj/6.5); float hc=hash1(vec2(ci,var*57.)); float cr=strip(mod(cj,6.5),hc*5.+.7,.012+.012*hc,max(fs,.012))*step(hc,.36*wear)*step(.2,nz.w); float lg=strip(d+(nz.z-.5)*.28+(nf.y-.5)*.07, 0., .016, max(fd,.012))*wear*step(.42,nb.w); float al=strip(ad+(nz.x-.5)*.5+(nf.z-.5)*.12, hw-.55, .014, max(fd,.012))*wear*step(.56,nb.y);
        alb*=1.-sat(cr+lg*.8+al)*.62;
        // krakelert dekke langs ytre hjulspor, i veiens retning
        float kr=smoothstep(.40,.62,texture(uNoise,vec2(s/170.+var*3.,d>0.?.2:.7)).x*.75+nz.z*.25)*wear*exp(-pow((ad-hw+1.05)/.75,4.)); if(kr>.02){ vec4 k9=G(9.,vec2(d*.8+var*9.,s*.8),TL(426.)); float cm=smoothstep(.09,.02,lum(k9.rgb)); alb*=mix(1.,.90+.10*nf.x,kr); alb*=1.-cm*kr*.75; } }
      // støv og grus ytterst
      float du=smoothstep(.55,.05,edge+(nz.y-.5)*.35)*float(kind==0||kind==2)*(blk?0.:1.); vec4 g=G(5.,W,TL(464.)); alb=mix(alb,g.rgb*vec3(.60,.57,.52),du*sat(.25+g.a)*.75); 
      if(uSea.w>.02&&!tun){ float pud=smoothstep(.62,.9,nb.y*.55+nz.x*.35+tr*.18)*uSea.w; float w=uSea.w; alb*=mix(1.,.52,w); rough=mix(rough,.42,w*.8); rough=mix(rough,.06,pud); tn=mix(tn,vec2(.5),pud); f0=mix(f0,.028,w); }
      // oppmerking
      if(kind==0&&(m&127u)!=0u){
        float wl=cls==0?.15:.10, y=0., wt=0.; int c=int(m&7u); float D=d-off; float dW=fast?dash(s,9.,12.,fs):dash(s,3.,4.,fs), dL=fast?dash(s,3.,12.,fs):dash(s,1.,4.,fs);
        if(c==1){ float l=strip(D,0.,wl,fd)*dL; if(one) wt+=l; else y+=l; } else if(c==2) y+=strip(D,0.,wl,fd)*dW; else if(c==3) y+=strip(D,0.,wl,fd); else if(c==4) y+=strip(abs(D),.10,wl,fd); else if(c==5) y+=strip(D,-.10,wl,fd)+strip(D,.10,wl,fd)*dL; else if(c==6) y+=strip(D,.10,wl,fd)+strip(D,-.10,wl,fd)*dL;
        int el=int((m>>3)&3u), er=int((m>>5)&3u); float we=one&&cls==0&&kb>1.?.28:wl; float eL=strip(D,one&&cls!=0?.17-hw:-kb,we,fd)*(el==2?1.:el==1?dash(s,3.,6.,fs):0.), eR=strip(D,kb,we,fd)*(er==2?1.:er==1?dash(s,3.,6.,fs):0.); if(one) y+=eL; else wt+=eL; wt+=eR;
        float worn=sat(1.18-(.55+.45*tr)*smoothstep(.45,.98,nf.w*.5+nz.y*.55)*(cls<=1?.6:1.1)); wt=sat(wt)*worn; y=sat(y)*worn; alb=mix(alb,vec3(.81,.81,.785)*(.86+.2*nf.x),wt); alb=mix(alb,vec3(.92,.49,.045)*(.86+.2*nf.x),y); rough=mix(rough,.62,max(wt,y)); }
    } else {
      vec4 a=G(6.,W,TL(330.)); vec3 n=Gn(6.,W,TL(330.)); alb=a.rgb*mix(vec3(.92,.90,.86),vec3(1.10,1.05,.97),var); tn=n.xy; rough=.92; ns=1.15; alb*=.86+.26*nb.x;
      if(kind==1){ float g=hw<1.7?.62:.74; float tr=exp(-pow((ad-g)/.30,2.)); alb*=1.+.12*tr; tn=mix(tn,vec2(.5),tr*.45);
        // gressrabatt midt i smale gårds- og skogsveier
        float gk=(cls>=4?1.:0.)*(hw<2.1?1.:0.)*smoothstep(.52,.12,ad+(nz.y-.5)*.55)*smoothstep(.25,.75,nb.z*.6+nz.x*.5+(cls==5?.25:0.)); float ge=smoothstep(.46,.04,edge+(nz.z-.5)*.7)*(blk?0.:1.); vec4 gr=G(1.,W,TL(352.)); float gg=sat(max(gk,ge*.85)*1.35+(gr.a-.5)*.5-.12); alb=mix(alb,gr.rgb*(uSea.x>.5?vec3(.80,.98,.55):vec3(1.05,1.,.72)),gg); trans=.12*gg; tn=mix(tn,Gn(1.,W,TL(352.)).xy,gg); }
      if(uSea.w>.02){ alb*=mix(1.,.62,uSea.w); rough=mix(rough,.62,uSea.w); float pud=smoothstep(.70,.9,nb.y*.55+nz.x*.45)*uSea.w; rough=mix(rough,.07,pud); alb*=1.-.35*pud; tn=mix(tn,vec2(.5),pud); }
    }
  }
#if SEASON!=0
  else if(kind==3){ vec4 a=G(8.,W,TL(512.)); vec3 n=Gn(8.,W,TL(512.)); alb=a.rgb*vec3(1.02,1.01,.985)*(.9+.2*nb.x)*1.25; tn=n.xy; rough=.88; alb*=mix(1.,.68+.64*texture(uNoise,W*1.0+.21).w,1.-smoothstep(4.,18.,dist));
    if((vB.y&32u)!=0u){ // betongheller med lyse tverrader, og smågatestein ytterst
      float dn=1.-smoothstep(18.,55.,dist), br=hw-abs(d); vec2 q=vec2(s,d); bool st=br<.34; vec2 c=st?vec2(.11,.11):vec2(.5,.5); q.x+=st?mod(floor(q.y/c.y),2.)*.055:0.; vec2 id=floor(q/c), f=abs(fract(q/c)-.5)*c; float j=1.-smoothstep(.003,.012,min(c.x*.5-f.x,c.y*.5-f.y)), h=fract(sin(dot(id,vec2(12.98,78.2)))*43758.5); vec4 k=G(15.,W,TL(384.)); alb=k.rgb*(st?1.05:.92)*(.86+.28*h)*(.88+.24*nb.x); if(!st&&mod(id.x,5.)<.5) alb*=1.34; alb*=1.-j*.45*dn; rough=.84; } float g=smoothstep(.12,.0,edge+(nz.y-.5)*.2); alb=mix(alb,G(5.,W,TL(464.)).rgb*.8,g*.6); }
  else if(kind==4){ vec4 a=G(15.,vec2(s,d+vP.y),.5); float j=strip(mod(s+var*3.,1.),.5,.006,max(fs,.006)); alb=a.rgb*(cls==9?vec3(1.62,1.22,1.02):cls<=3?vec3(1.86,1.82,1.70):vec3(1.40,1.37,1.31))*(.86+.24*nf.x)*(1.-j*.42); rough=.8; }
  else if(kind==12){ vec4 a=G(1.,W,TL(352.)); alb=a.rgb*(uSea.x>.5?vec3(.78,1.,.52):vec3(1.05,1.,.72)); tn=Gn(1.,W,TL(352.)).xy; if((vB.y&128u)!=0u) alb*=vec3(.86,.72,.74)*(.75+.5*nz.x); else if((vB.y&64u)!=0u) alb*=vec3(.94,.82,.98)*(.8+.4*nz.x); }
  else if(kind==13){ // trafikkøyer: smågatestein, heller, gress, grus og asfalt (samme tall som BELEGG i islands.ts)
    float dn=1.-smoothstep(16.,52.,dist), nl=1.-smoothstep(4.,20.,dist);
    if(cls==0||cls==3){ bool st=cls==0, ri=(vB.y&1u)!=0u; vec4 k=G(15.,W,TL(384.)); vec2 q=vec2(s,d), c=st?vec2(.105):ri?vec2(1.02,4.):vec2(.5); if(st) q.x+=mod(floor(q.y/c.y),2.)*.052; else if(ri) q.y+=2.; vec2 id=floor(q/c), f=abs(fract(q/c)-.5)*c; float jw=st?.005:.007, j=1.-smoothstep(jw,jw*3.,min(c.x*.5-f.x,c.y*.5-f.y)), h=mix(.5,fract(sin(dot(id,vec2(12.98,78.2)))*43758.5),dn);
      alb=k.rgb*(st?vec3(2.05,2.04,2.0):vec3(2.02,1.92,1.74))*(.80+.40*h)*(.86+.26*nb.x); alb*=1.-(j*dn+(1.-dn)*.12)*(st?.55:.5); alb*=mix(1.,.72+.54*nf.w,nl); alb=mix(alb,vec3(.10,.115,.055),j*dn*smoothstep(.52,.72,nz.y*.6+nf.x*.4)*.6); rough=.82; tn=mix(vec2(.5),.5+(fract(q/c)-.5)*vec2(.5,-.5),(st?.8:.0)*nl); }
    else if(cls==1){ vec4 a=G(0.,W,TL(394.)); tn=Gn(0.,W,TL(394.)).xy; alb=a.rgb*(uSea.x>.5?mix(vec3(.93,.76,.96),vec3(1.38,.95,1.2),smoothstep(.45,.95,nb.x*.55+nz.x*.45)):vec3(1.10,1.02,1.05))*(.82+.26*nz.x+.16*nb.y); trans=.12; rough=.9; }
    else if(cls==2){ vec4 a=G(8.,W,TL(426.)); tn=Gn(8.,W,TL(426.)).xy; alb=a.rgb*vec3(1.0,.98,.95)*(.9+.2*nb.x)*ASFALT; rough=.88; }
    else if(cls==7||cls==5||cls==9){ vec4 a=G(3.,W,TL(320.)), b=G(0.,W,TL(352.)); tn=Gn(3.,W,TL(320.)).xy; alb=mix(a.rgb*vec3(1.35,1.05,.95),b.rgb*vec3(1.05,.72,.8),smoothstep(.40,.62,nz.y*.6+nf.z*.4)); if(cls!=7) alb*=.55; trans=.1; rough=.92; }
    else { vec4 a=G(5.,W,TL(464.)); tn=Gn(5.,W,TL(464.)).xy; alb=a.rgb*(cls==6?vec3(1.02,.60,.48):cls==4?vec3(.46,.43,.39):vec3(.66,.58,.50))*(.85+.3*nb.x); rough=.92; ns=1.2; } }
#endif
  #if SEASON==0
  if(kind==9){ alb=vec3(.64,.64,.62)*(.86+.2*nf.x);
#else
  if(kind==9){ alb=vec3(.80,.80,.775)*(.86+.2*nf.x);
#endif
  rough=.65; if(nf.w*.5+nz.y*.55>.80) discard; }
  else if(kind==10){ vec2 q=abs(N.y)>.6?W:vec2(dot(W,normalize(vec2(-N.z,N.x)+1e-4)),vP.y); vec4 a=G(15.,q,TL(384.)); alb=a.rgb*(.72+.26*nz.x)*vec3(1.,.96,.90); rough=.9; tn=vec2(.5); float strk=texture(uNoise,vec2(q.x/3.1,q.y/60.)).x; alb*=mix(1.,.62+.76*strk,step(abs(N.y),.6)); alb*=mix(vec3(1.),vec3(.52,.50,.44),smoothstep(.45,.9,nb.y*.6+nz.w*.5)*.75);
#if SEASON==0
    alb=mix(alb,vec3(.80,.82,.86),smoothstep(.75,.9,N.y));
#endif
  } else if(kind==11){ vec4 a=G(15.,vec2(s,min(d,60.)),.25); alb=a.rgb*(d>1.&&d<4.5&&(vB.y&1u)!=0u?1.35:.85); rough=.75; float jo=strip(mod(s,6.),3.,.03,max(fs,.03)); alb*=1.-.5*jo; ao=.55; }
#if SEASON!=0
  alb*=BAR;
#endif
  Surf S; S.P=vP; S.V=V; S.alb=alb; S.f0=vec3(f0); S.ao=ao; S.trans=trans; S.wrap=wrap; vec2 b=(tn*2.-1.)*ns*(1.-smoothstep(50.,220.,dist)*.85); S.N=normalize(N+vec3(b.x,0.,-b.y)*step(.35,abs(N.y))); S.rough=clamp(rough+smoothstep(30.,200.,dist)*.04,.05,1.);
  float sh=sunShadow(vP,N,jit); vec3 c;
  if(cls!=0&&(tun||kind==11)) S.ao*=.42; c=shade(S,sh,jit);
  oC=vec4(fog(c,vP),1.);
}`,hg=Y+`
in vec3 position; in vec4 nrm; in vec2 uv; in uvec4 b; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec3 vN; out vec2 vUv; flat out uvec4 vB;
${fg}
void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; vP=p; vN=nrm.xyz; vUv=uv; vB=b; gl_Position=pull(p, nrm.w*.04); }`,gg=Y+n+r+G+`
uniform sampler2D tFo; uniform float uLit; in vec3 vP, vN; in vec2 vUv; flat in uvec4 vB;
void main(){
  vec4 c=texture(tFo,vUv); float jit=KORN; if(c.a<.5+(jit-.5)*.5) discard; vec3 r=uCam-vP; float dist=length(r), sd=float(vB.w)/255.; vec3 V=r/dist, N=normalize(vN), T=normalize(vec3(N.z,0.,-N.x)); vec4 nz=texture(uNoise,(vP.xz+vP.y*.7)/16.);
#if SEASON==0
  vec3 tint=vB.x==1u?c.rgb*.95:c.rgb*mix(1.04,1.42,smoothstep(0.,.45,lum(c.rgb)))+.005; tint=mix(tint,.55+.33*(1.-exp((.55-tint)/.33)),step(vec3(.55),tint)); { float g=c.g-max(c.r,c.b); tint=mix(tint,vec3(lum(tint))*vec3(1.04,1.,.94),sat(g*14.)*.75); } // grønt som er igjen i bildet, blir vinterbrunt
#else
  vec3 tint=c.rgb*.94+.006;
#endif
  vec3 em=vec3(0.); Surf S; S.P=vP; S.V=V; S.alb=tint*.944*(.93+.10*nz.x); S.ao=1.; S.trans=0.; S.wrap=0.; S.f0=vec3(.035); S.rough=.72;
  if(vB.x==1u){ // vindu: bildet er glasset slik det så ut, med speiling og lys fra rommet i tillegg
    float par=float(vB.z)/255., on=step(sd,uLit*par*1.6)*step(.02,par), l=lum(c.rgb); em=on*mix(vec3(1.,.62,.28),vec3(1.,.82,.58),fract(sd*37.))*(c.rgb*1.5+.10+.45*smoothstep(.02,.5,l))*(.8+.4*nz.y); S.alb*=.82; S.rough=.07; S.f0=vec3(.055); N=normalize(N+vec3(nz.y-.5,(nz.z-.5)*.6,nz.w-.5)*.03);
  } else if(dist<34.){ // skygger under bord og lister gir relieff i lavt lys og frontlys
    vec2 px=1./vec2(textureSize(tFo,0)); float a=lum(c.rgb), k=1.7*(1.-smoothstep(16.,34.,dist)); N=normalize(N+(T*(a-lum(texture(tFo,vUv+vec2(px.x,0.)).rgb))+vec3(0.,1.,0.)*(lum(texture(tFo,vUv+vec2(0.,px.y)).rgb)-a))*k);
  }
  S.N=N; float sh=sunShadow(vP,normalize(vN),jit); oC=vec4(fog(shade(S,sh,jit)+em,vP),1.);
}`,_g=class{r;G;T;aniso;ruter=new Set;kø=[];s=0;tom;near=300;constructor(e,t,n,r){this.r=e,this.G=t,this.T=n,this.aniso=r;let i=new ut(new Uint8Array(4),1,1);i.needsUpdate=!0,this.tom=i}mat(e){return V(hg,gg,{...this.G,...this.T,tFo:{value:e}},{def:{SEASON:this.s},side:0})}mood(e){this.s=e;for(let e of this.ruter){let t=e.mesh.material;e.mesh.material=this.mat(e.tex??this.tom),t.dispose()}}legg(e,t,n,r,i,a,o){e.material=this.mat(this.tom),e.visible=!1,e.renderOrder=1;let s={mesh:e,url:`world/f/${t}_${n}_${r}.avif`,mål:i,x:a,z:o,tex:null,st:0};return this.ruter.add(s),s}fjern(e){e.bort=!0,this.ruter.delete(e),e.tex?.dispose(),e.mesh.material.dispose()}async hent(e){e.st=1;try{let t=await fetch(e.url);if(!t.ok)throw Error(String(t.status));let n=await createImageBitmap(await t.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`});if(e.bort||e.st!==1){n.close();return}this.kø.push({q:e,b:n})}catch(t){e.st=3,console.warn(`fasade`,e.url,t)}}update(e,t){let n=this.kø.shift();if(n){if(!n.q.bort&&n.q.st===1){let e=new at(n.b);e.flipY=!1,e.premultiplyAlpha=!1,e.colorSpace=pn,e.generateMipmaps=!0,e.minFilter=_,e.anisotropy=this.aniso,e.needsUpdate=!0,this.r.initTexture(e),e.onUpdate=null,n.q.tex=e,n.q.st=2,n.q.mesh.material.uniforms.tFo.value=e}n.b.close()}let r=null,i=this.near+160,a=0;for(let n of this.ruter){let o=Math.max(Math.abs(n.x-e),Math.abs(n.z-t))-128;n.st===1&&a++,n.mesh.visible=n.st===2&&o<this.near,n.st===0&&o<i?(i=o,r=n):n.st===2&&o>this.near+420&&(n.tex.dispose(),n.tex=null,n.st=0,n.mesh.material.uniforms.tFo.value=this.tom)}r&&a<3&&this.hent(r)}get idle(){return!this.kø.length&&![...this.ruter].some(e=>e.st===1)}};function e_(e){let t=W(new nr),n=e=>{let t=new X(e,4);return t.gpuType=z,t};t.setAttribute(`position`,new X(e.pos,3)),t.setAttribute(`nrm`,new X(e.nrm,4,!0)),t.setAttribute(`uv`,new X(e.uv,2)),t.setAttribute(`a`,n(e.a)),t.setAttribute(`b`,n(e.b)),e.w&&t.setAttribute(`w`,new X(e.w,2));let r=e.pos.length/3;return t.setIndex(new X(r<65536?new Uint16Array(e.idx):e.idx,1)),t.boundingBox=new it(new H(...e.min),new H(...e.max)),t.boundingBox.getBoundingSphere(t.boundingSphere),t}var t_=class extends L{constructor(){super(),this.addEventListener(`childadded`,()=>{this.matrixWorldNeedsUpdate=!0})}updateMatrixWorld(){let e=this.position,t=this.matrix.elements;(this.matrixWorldNeedsUpdate||e.x!==t[12]||e.z!==t[14])&&super.updateMatrixWorld(!0)}},n_=class{w;mats;shadow;depth;foto;root=new L;secs=new Map;pend=new Set;known;inbox=[];gen=0;winter=!0;near=300;tick=0;onSector=null;onDrop=null;lobby=!1;get R(){return this.lobby?1100:2300}constructor(e,t,n,r,i,a){this.w=e,this.mats=n,this.shadow=r,this.depth=i,this.foto=a,this.known=new Set(t.map(e=>e.join())),e.addEventListener(`message`,({data:e})=>{e.t===`sector`?e.gen===this.gen&&this.inbox.push(e.o):e.t===`feil`&&(console.warn(`sektor`,e.i,e.j,e.e),e.gen===this.gen&&this.pend.delete(`${e.i},${e.j}`),this.known.delete(`${e.i},${e.j}`))})}reset(e){this.gen++,this.winter=e,this.pend.clear(),this.inbox.length=0;for(let e of[...this.secs.values()])this.drop(e)}drop(e){for(let t of e.tiles)t.foto&&this.foto.fjern(t.foto);this.root.remove(e.root),this.shadow.remove(e.sh);for(let t of[e.root,e.sh])t.traverse(e=>e.geometry?.dispose());this.secs.delete(`${e.i},${e.j}`),this.onDrop?.(e.i,e.j)}take(e){let t=`${e.i},${e.j}`;if(this.pend.delete(t),this.secs.has(t))return;let n=new t_,r=new t_,i=[];e.tiles.forEach((t,a)=>{let o={x:e.ox+(a&3)*256+128,z:e.oz+(a>>2)*256+128,near:[],far:[],level:0},s=(e,t,i,a)=>{if(!e)return;let o=new B(e_(e),t);if(o.renderOrder=a,o.visible=!1,n.add(o),i.push(o),t===this.mats.solid){let e=new B(o.geometry,this.depth);e.visible=!1,r.add(e),i.push(e)}};if(s(t.road,this.mats.road,o.near,2),s(t.roadFar,this.mats.road,o.far,2),s(t.solid,this.mats.solid,o.near,1),s(t.solidFar,this.mats.solid,o.far,1),t.foto&&t.fotoMål){let r=new B(e_(t.foto));n.add(r),o.foto=this.foto.legg(r,e.i,e.j,a,t.fotoMål,o.x,o.z)}i.push(o)});let a={i:e.i,j:e.j,ox:e.ox,oz:e.oz,root:n,sh:r,tiles:i,used:0};this.secs.set(t,a),this.root.add(n),this.shadow.add(r),this.onSector?.(e,n,r)}update(e,t,n,r,i=1){for(let e=0;e<i&&this.inbox.length;e++)this.take(this.inbox.shift());this.tick++;let a=Math.floor((e+ph)/hh),o=Math.floor((t+ph)/hh),s=Math.ceil(this.R/hh),c=[];for(let n=o-s;n<=o+s;n++)for(let r=a-s;r<=a+s;r++){let i=`${r},${n}`;if(!this.known.has(i)||this.secs.has(i)||this.pend.has(i))continue;let a=Math.max(r*hh-ph-e,0,e-(r+1)*hh+ph),o=Math.max(n*hh-ph-t,0,t-(n+1)*hh+ph),s=Math.hypot(a,o);s<this.R&&c.push([s,r,n])}c.sort((e,t)=>e[0]-t[0]);for(let[,e,t]of c.slice(0,Math.max(0,2-this.pend.size)))this.pend.add(`${e},${t}`),this.w.postMessage({t:`sector`,i:e,j:t,winter:this.winter,gen:this.gen});for(let i of this.secs.values())if(i.root.position.set(i.ox-n,0,i.oz-r),i.sh.position.copy(i.root.position),Math.hypot(i.ox+512-e,i.oz+512-t)>this.R+1500)this.drop(i);else for(let n of i.tiles){let r=Math.max(Math.abs(n.x-e),Math.abs(n.z-t))-128,i=r<this.near,a=!i&&r<this.R,o=i?2:+!!a;if(o!==n.level){n.level=o;for(let e of n.near)e.visible=i;for(let e of n.far)e.visible=a}}this.foto.near=this.near,this.foto.update(e,t)}get idle(){return!this.pend.size&&!this.inbox.length&&this.foto.idle}setMaterials(e){let t=this.mats;this.mats=e,this.root.traverse(n=>{n.material===t.road?n.material=e.road:n.material===t.solid&&(n.material=e.solid)}),t.road.dispose(),t.solid.dispose()}},r_=Y+`
in vec3 position; in vec4 nrm; in vec2 uv; in uvec4 a, b; uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
out vec3 vP; out vec3 vN; out vec2 vUv; flat out uvec4 vA; flat out uvec4 vB;
${fg}
void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; vP=p; vN=nrm.xyz; vUv=uv; vA=a; vB=b; gl_Position=pull(p, nrm.w*.04); }`,i_=Y+n+r+G+`
uniform sampler2DArray tB, tBn, tG, tGn; uniform sampler2D tFc, tFn; uniform float uLit;
in vec3 vP, vN; in vec2 vUv; flat in uvec4 vA; flat in uvec4 vB;
vec4 sat4(vec4 v){ return clamp(v,0.,1.); }
vec3 lin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055,vec3(2.4)), step(.04045,c)); }
/** Det som synes gjennom et boligvindu: gardiner og potteplanter like innenfor glasset, og et rom med dybde bak. dag: i dagslys, lys: med lampene på. q: plass i ruta (0-1, nedover), sz: vinduets mål i meter. */
void rom(vec2 q, vec2 sz, float sd, vec3 N, vec3 V, vec3 T, float dist, out vec3 dag, out vec3 lys){
  float h1=fract(sd*17.3+.13), h2=fract(sd*41.7+.37), h3=fract(sd*97.1+.71), h4=fract(sd*173.3+.19), nk=1.-smoothstep(25.,60.,dist);
  vec3 D=-V; float dz=max(-dot(D,N),.2); vec2 k=vec2(dot(D,T),-D.y)/dz, p=q*sz, g=p+k*.08, kk=vec2(abs(k.x)<1e-3?1e-3:k.x,abs(k.y)<1e-3?1e-3:k.y);
  vec2 lo=vec2(-.5-1.8*h1,-.35), hi=vec2(sz.x+.5+1.8*h2,sz.y+.95), tt=(mix(lo,hi,step(vec2(0.),kk))-p)/kk; float dp=min(min(tt.x,tt.y),3.4); vec2 r=p+k*dp; bool bak=dp>3.39;
  vec3 vegg=h3<.6?vec3(.64,.62,.57):h3<.84?vec3(.40,.46,.47):vec3(.60,.47,.32), A=bak?vegg:tt.y<tt.x?(k.y<0.?vec3(.74):vec3(.33,.22,.14)):vegg*.82;
  if(bak){ float m=hash1(vec2(floor(r.x/.9+h4*9.),sd*255.)); if(r.y>hi.y-.45-.9*m*m) A*=.42+.3*m; vec2 b=abs(r-vec2(mix(lo.x,hi.x,.25+.5*h4),.55+.2*h2))-vec2(.30,.22); float e=max(b.x,b.y); if(e<0.) A=e>-.035?vec3(.55,.5,.42):vec3(.22,.26,.28)+.25*vec3(h1,h2,h4); }
  dag=A*(.022+.09*exp(-dp*.75)); lys=A*(.45+.75*exp(-length(vec3(r-vec2(mix(lo.x,hi.x,.5),-.1),dp-1.8))*.75));
  // gardiner: lengder, rullegardin, kappe, tynne eller persienner. Noen har ingen.
  float fo=mix(.66,.5+.5*sin(g.x*42.+sin(g.x*13.+h2*9.)*1.7),nk), cu=0.; vec3 gc=h4<.58?vec3(.84,.83,.80):h4<.74?vec3(.60,.58,.54):h4<.84?vec3(.72,.63,.46):h4<.92?vec3(.36,.42,.47):vec3(.50,.24,.20);
  if(h1<.36){ float w=sz.x*(.19+.13*h2); cu=1.-smoothstep(w-.012,w+.012,min(g.x,sz.x-g.x)+.022*sin(g.y*2.6)); }
  else if(h1<.52){ float w=sz.y*(.22+.5*h2*h2); cu=1.-smoothstep(w-.008,w+.008,g.y); fo=.80+.2*step(g.y,w-.03); }
  else if(h1<.64){ float w=.11*sz.y+.14+.10*h2+.016*sin(g.x*24.); cu=1.-smoothstep(w-.01,w+.01,g.y); }
  else if(h1<.77){ cu=.38+.26*fo; gc=vec3(.86,.86,.84); }
  else if(h1<.83){ cu=mix(.6,smoothstep(.22,.42,fract(g.y/.03)),step(dist,11.)); gc=vec3(.78); fo=.85; }
  gc*=.60+.40*fo; dag=mix(dag,gc*.34,cu); lys=mix(lys,gc*.80,cu);
  // i vinduskarmen: planter og lamper
  float y0=.856*sz.y-g.y; if(nk>.02&&h3>.28&&y0>-.01&&g.x>.15*sz.x+.05&&g.x<.85*sz.x-.05){ float c=floor(g.x/.30), m=hash1(vec2(c,sd*255.+9.)), x=(fract(g.x/.30)-.5)*.30+(m-.2)*.06;
    if(m<.08){ if(y0>.18&&y0<.34&&abs(x)<.05+.06*sat((.34-y0)/.16)){ dag=vec3(.30,.28,.23); lys=vec3(2.2,1.9,1.4); } else if(y0<.19&&abs(x)<.012){ dag=vec3(.05); lys=vec3(.2); } }
    else if(m<.38){ float rr=length(vec2(x,(y0-.11-.45*m)*.75)), ed=.055+.16*m+.05*(textureLod(uNoise,vec2(x,y0)*1.9+m*9.,0.).w-.5); if(y0<.09&&abs(x)<.042+.12*y0){ dag=mix(vec3(.22,.10,.055),vec3(.25),step(.22,m)); lys=dag*1.3; } else if(rr<ed){ dag=vec3(.05,.085,.025)*(.5+1.2*textureLod(uNoise,vec2(x,y0)*3.1+m*5.,0.).z); lys=dag*1.7; } } }
}
/** Butikklokale: dypere rom med lysrør i taket, reoler med varer i to rekker, og plakater på glasset. */
void butikk(vec2 q, vec2 sz, float sd, vec3 N, vec3 V, vec3 T, out vec3 dag, out vec3 lys){
  vec3 D=-V; float dz=max(-dot(D,N),.2), h1=fract(sd*17.3+.13), h2=fract(sd*41.7+.37); vec2 k=vec2(dot(D,T),-D.y)/dz, p=q*sz, kk=vec2(abs(k.x)<1e-3?1e-3:k.x,abs(k.y)<1e-3?1e-3:k.y);
  vec2 lo=vec2(-2.5,-.45), hi=vec2(sz.x+2.5,sz.y+.12), tt=(mix(lo,hi,step(vec2(0.),kk))-p)/kk; float dp=min(min(tt.x,tt.y),7.); vec2 r=p+k*dp; vec3 A=dp>6.99?vec3(.60,.58,.54):tt.y<tt.x?(k.y<0.?vec3(.62):vec3(.34,.33,.31)):vec3(.55); float gl=0.;
  if(k.y<0.&&tt.y<tt.x&&dp<6.99){ float a=abs(fract(r.x/1.9+h1)-.5)*1.9, b=fract(dp/2.4); gl=step(a,.09)*step(b,.68)*3.; }
  for(int i=0;i<2;i++){ float d=i==0?1.9+h1:4.1+h2; if(d>dp) break; vec2 s=p+k*d; float y=hi.y-s.y, bl=floor((s.x+h2*7.)/2.7), f=fract((s.x+h2*7.)/2.7); if(y<1.25+.45*hash1(vec2(bl,sd*99.+float(i)))&&f<.74){ vec2 c=vec2(floor(s.x*8.),floor(y/.36)); vec3 hh=hash3(c+sd*31.+float(i)*7.); float u=fract(y/.36); A=u<.08?vec3(.55):u<.35+.55*hh.x?mix(vec3(.45,.43,.40),hh,.55)*.8:vec3(.07); gl=0.; dp=d; break; } }
  dag=A*(.035+.075*exp(-dp*.35))+gl*.10; lys=A*(.95-.05*dp)+gl;
  float pn=floor(q.x*4.), m=hash1(vec2(pn,sd*255.+3.)); if(m<.42){ vec2 c=vec2((pn+.5)/4.*sz.x+(m-.2)*.5,sz.y*(.40+.7*m)), b=abs(p-c)-vec2(.25+.3*m,.36); if(max(b.x,b.y)<0.){ vec3 f=m<.14?vec3(.72,.70,.66):m<.25?vec3(.66,.10,.08):m<.34?vec3(.80,.58,.08):vec3(.10,.20,.42); f=mix(f,vec3(.8),step(.52,fract((p.y-c.y)/.13))*step(abs(p.x-c.x),(.25+.3*m)*(.35+.5*hash1(vec2(floor((p.y-c.y)/.13),pn))))*.8); dag=f*.42; lys=f*.5; } }
}
// folder i krympeplast og presenning
float folie(vec3 p){ vec2 q=vec2(p.x*.8+p.z*.6,p.y*1.7+(p.z*.8-p.x*.6)*.45); return 1.-abs(texture(uNoise,q/5.2).x*2.-1.)*.8-abs(texture(uNoise,q.yx/2.1+.37).y*2.-1.)*.35; }
void main(){
  int kind=int(vB.x); uint flag=vB.y; float par=float(vB.z)/255., sd=float(vB.w)/255.; vec3 tint=lin(vec3(vA.rgb)/255.); int layer=int(vA.w);
  vec3 r=uCam-vP; float dist=length(r); vec3 V=r/dist, N=normalize(vN); if(!gl_FrontFacing) N=-N; float jit=KORN; vec2 W=vP.xz;
  vec3 alb=tint, em=vec3(0.); float rough=.7, ao=1., wrap=0., trans=0.; vec3 f0=vec3(.04); vec2 tn=vec2(.5); float ns=1.; vec4 nz=texture(uNoise,(W+vP.y*.7)/16.);
  // tangentakser for normalkart: u langs flaten, v nedover
  vec3 T=abs(N.y)>.98?vec3(1,0,0):normalize(vec3(N.z,0.,-N.x)); 
  if(kind==0){
    if(layer<16){ float wv=smoothstep(.15,.65,N.y); tint=SEASON==0?tint*mix(mix(1.04,1.42,smoothstep(0.,.45,lum(tint))),1.,wv)+mix(.008,.022,wv):tint*mix(.94,.72,wv)+.014; /* fargene er lest av bilder; en vegg får bare halve himmelen, så malingen er lysere enn den ser ut. Mørke hus holdes mørke mot snøen */
#if SEASON==0
      tint=mix(tint,.55+.33*(1.-exp((.55-tint)/.33)),step(vec3(.55),tint));
#endif
      vec4 c=texture(tB,vec3(vUv,float(layer))); vec3 n=texture(tBn,vec3(vUv,float(layer))).xyz; alb=c.rgb*tint*1.18; tn=n.xy; rough=n.z*.6+.32; }
    else { vec4 c=texture(tG,vec3(vUv,5.)); alb=c.rgb*tint*2.6; rough=.92; }
    // vær og vind: mørkere nederst på veggen og ujevn misfarging
    if(layer<9||layer==15) alb*=.90+.14*nz.x; else if(layer<15){ alb*=.84+.26*nz.x; rough=min(1.,rough+.1); if(layer==9||layer==11){ f0=vec3(.022); rough=min(1.,rough+.15); } }
    if(layer==4||layer==14||layer==10){ f0=vec3(.10); rough=clamp(rough-.12,.25,.9); }
    if((flag&1u)!=0u){ alb=vec3(.10,.13,.12); rough=.08; f0=vec3(.09); if(ign(gl_FragCoord.xy)>.55) discard; }
  } else if(kind==1){
    vec4 c=texture(tFc,vUv); vec3 n=texture(tFn,vUv).xyz; tn=n.xy; float gl=smoothstep(.35,.75,c.a); vec2 q=fract(vUv*8.), sz=vec2(vA.w,vB.y)/20.; int rad=int(vUv.y*8.), kol=int(vUv.x*8.); vec3 fr=c.rgb*tint, dag=c.rgb*.55, lys=(c.rgb*2.6+.16)*(.35+.9*smoothstep(1.,.1,q.y));
    if(gl>.02&&sz.x>.2){ vec3 Tu=T*sign(dot(dFdx(vP),T)*dFdx(vUv.x)+dot(dFdy(vP),T)*dFdy(vUv.x)+1e-9); if(rad<2||rad==6||((rad==5||rad==7)&&kol<3)) rom(q,sz,sd,N,V,Tu,dist,dag,lys); else if(rad==4&&dist<140.) butikk(vec2(fract(vUv.x*4.),q.y),sz,sd,N,V,Tu,dag,lys); }
    alb=mix(fr,dag,gl); rough=mix(.55,.05,gl);
    if(gl>.5){ // speiling av himmelen over en ujevn rand av hus og trær
      float on=step(sd,uLit*par*1.6)*step(.02,par); em=on*mix(vec3(1.,.62,.28),vec3(1.,.82,.58),fract(sd*37.))*lys*(par>.8?1.5:.85); ns=.3; vec3 R=reflect(-V,N); float rand=.015+.17*textureLod(uNoise,vec2(atan(R.z,R.x)*.35+(vP.x+vP.z)*11./1024.,.37),0.).y; f0=vec3(.10)*mix(.28,1.,smoothstep(rand-.012,rand+.02,R.y)); N=normalize(N+vec3(nz.y-.5,(nz.z-.5)*.6,nz.w-.5)*.035); }
  } else if(kind==2){ rough=max(par,.06); if((flag&1u)!=0u) f0=vec3(.12); if((flag&4u)!=0u){ alb=vec3(.02,.03,.03); f0=vec3(.07); if(ign(gl_FragCoord.xy+uO.w*3.)>.42) discard; } if((flag&2u)!=0u){ wrap=.4; trans=.5; } alb*=.94+.1*nz.x;
    if((flag&8u)!=0u){ float e=.02, a=folie(vP); vec3 g=vec3(folie(vP+vec3(e,0,0)),folie(vP+vec3(0,e,0)),folie(vP+vec3(0,0,e)))-a; N=normalize(N-g/e*.075*(1.-smoothstep(30.,110.,dist))); alb*=.62+.62*sat(a*.9+.1); rough=clamp(rough+.15*(nz.y-.5),.2,.8); f0=vec3(.05); } }
  else if(kind==3){ vec3 c=flag==1u?vec3(.90,.95,1.):vec3(1.,.56,.20); em=flag==2u?vec3(1.,.60,.17)*15.:c*LAMPE*46.; alb=vec3(.5); rough=.3; }
  else if(kind==4){ // hekk: løv eller bare kvister
    vec4 a=texture(tG,vec3(vUv*.55,1.)); vec4 nn=texture(uNoise,vUv*vec2(.9,.9)); vec4 n2=sat4((mix(texture(uNoise,vUv*1.37+sd),texture(uNoise,vUv.yx*.83+vec2(.3,sd)),.5)-.5)*1.45+.5); float h=nn.w*.5+n2.z*.5;
#if SEASON==0
    float gap=step(h,.44); if(gap>.5&&dist<70.) discard; alb=tint*(.55+.9*n2.w); alb=mix(alb,vec3(.86,.88,.92),smoothstep(.45,.9,N.y*.8+n2.x*.5-.1)); rough=.9;
#else
    if(h<.20&&dist<60.) discard; float bl=lum(a.rgb)/.085; alb=mix(tint*.42,tint*1.05,h)*(.55+.8*n2.x)*mix(1.,clamp(bl,.35,1.9),1.-smoothstep(18.,60.,dist))*(uSeaS>.5?vec3(1.22,1.05,.82):vec3(1.28,1.14,.72)); rough=.72; trans=.35; wrap=.25; ao=mix(.55,1.,h)*mix(.7,1.,smoothstep(0.,.8,vUv.y));
#endif
    N=normalize(N+vec3(n2.x-.5,n2.y-.5,n2.w-.5)*1.5);
  } else if(kind==5){ // netting og spiler
    float fw=max(fwidth(vUv.x),fwidth(vUv.y)); float c; if((flag&1u)!=0u){ float w=.018; c=sat((w-abs(fract(vUv.x/.12)-.5)*.12)/max(fw,.004)+.5); c=mix(c,.17,smoothstep(.03,.09,fw)); } else { vec2 q=abs(fract(vec2(vUv.x+vUv.y,vUv.x-vUv.y)/.07)-.5)*.07; float w=.0035; c=sat((w-min(q.x,q.y))/max(fw,.001)+.5); c=mix(c,.13,smoothstep(.012,.05,fw)); } if(c<KORN*.98+.01) discard; f0=vec3(.2); rough=.5; }
  else if(kind==6){ vec4 c=texture(tG,vec3(vP.xz*.4,11.)); alb=c.rgb*vec3(1.02); rough=.75; wrap=.08; tn=texture(tGn,vec3(vP.xz*.4,11.)).xy; ns=.5; }
  else if(kind==7){ alb=tint*.82*(.85+.3*nz.x); f0=vec3(.26)*(.8+.3*nz.y); rough=par>.05?par:.52+.18*nz.z; }
  else if(kind==9){ // støpt betong: skjolder, renner av vann og skitt nedover, spor etter forskalingen
    vec4 c=texture(tG,vec3(vUv*.375,15.)); tn=texture(tGn,vec3(vUv*.375,15.)).xy; ns=.55; float st=texture(uNoise,vec2(vUv.x*.21,vUv.y*.012)+.3).x, s2=texture(uNoise,vec2(vUv.x*.055,vUv.y*.006)+.7).y, sk=texture(uNoise,vUv*.045).z; alb=c.rgb*tint*2.3; rough=.88;
    if((flag&1u)==0u){ alb*=mix(1.05,.62,smoothstep(.46,.84,st*.62+s2*.42)); alb*=mix(vec3(1.),vec3(.86,.85,.78),smoothstep(.5,.8,sk)); float fj=abs(fract(vUv.x/2.4)-.5)*2.4; alb*=1.-.22*smoothstep(.02,.006,fj)*(1.-smoothstep(25.,60.,dist)); }
    else { alb=mix(vec3(lum(alb)),alb,.6)*mix(1.,.84,smoothstep(.45,.8,sk*.6+st*.4)); float fj=abs(fract(vUv.x/6.)-.5)*6.; alb*=1.-.35*smoothstep(.03,.008,fj)*(1.-smoothstep(30.,80.,dist)); } }
  else if(kind==8){ // refleks: lyser tilbake mot frontlysene
    alb=vec3(.7); vec3 d=normalize(vP-uCam); 
#if KUNSTLYS
    em=uHeadCol*pow(sat(dot(d,uHeadD[0])),18.)*sat(dot(N,V)*2.)*22./(1.+dist*dist*.004);
#endif
    rough=.2; }
#if SEASON!=0
  if(kind>0) alb*=.75;
#endif
  Surf S; S.P=vP; S.V=V; S.alb=alb; S.f0=f0; S.ao=ao*mix(1.,.72,sat(-N.y)); S.trans=trans; S.wrap=wrap; S.rough=clamp(rough,.05,1.);
  vec2 b=(tn*2.-1.)*ns*(1.-smoothstep(60.,220.,dist)*.8); vec3 Bt=cross(N,T); S.N=normalize(N+T*b.x+(abs(N.y)>.98?vec3(0,0,-1):Bt)*b.y);
#if SEASON==0
  if(kind==0&&layer>=9&&layer<15&&N.y>.3){ float k=smoothstep(.3,.55,nz.x*.4+nz.y*.4+N.y*.3); S.alb=mix(S.alb,vec3(.84,.86,.9),k); S.rough=mix(S.rough,.8,k); }
  if((kind==2||kind==7||kind==0)&&N.y>.75&&layer!=16){ S.alb=mix(S.alb,vec3(.84,.86,.9),.8); S.rough=.8; S.f0=vec3(.04); }
#endif
  float sh=sunShadow(vP,N,jit); oC=vec4(fog(shade(S,sh,jit)+em,vP),1.);
}`,a_=[{navn:`gran`,H:14,art:0,rh:.2},{navn:`gran smal`,H:17,art:0,rh:.15},{navn:`gran i skog`,H:20,art:0,rh:.135},{navn:`furu`,H:20.3,art:1,rh:.17},{navn:`furu bred`,H:14.8,art:1,rh:.24},{navn:`bjørk`,H:15,art:2,rh:.19},{navn:`bjørk tvestammet`,H:12,art:2,rh:.21},{navn:`løvtre`,H:13,art:3,rh:.38},{navn:`løvtre høyt`,H:17,art:3,rh:.27},{navn:`busk`,H:3,art:4,rh:.55},{navn:`løvtre bredt`,H:14,art:3,rh:.5},{navn:`furu skjev`,H:17.5,art:1,rh:.2},{navn:`ungt løvtre`,H:6,art:3,rh:.3}],o_=.62,s_=1.55,c_=e=>Math.round((Math.max(o_,Math.min(s_,e))-o_)/.93*255);function l_(e,t,n,r=0,i=n){let a=r/t;return e===4?t<4?12:n<.6?5:6:e===3?t>2.6&&n<.45?12:9:e===0?a>.175?0:a>0&&a<.13?t>14?n<.5?1:2:1:t>15?n<.3?0:n<.62?1:2:n<.62?0:1:e===1?t<11||a>.22?4:n<.42?3:n<.78?11:4:e===5?t<5?12:a>.37?10:a>.25?n<.6?7:10:n<.35?7:8:t<5?t<2.2||n<.3?9:12:a>.37?t>7?10:12:i*.86+n*.14<(a>.27?.34:a>.22?.55:.74)?t<7.5&&n<.3?12:n<.55?5:6:t<7.5?n<.75?12:7:a>.27?n<.7?7:10:n<.3?7:8}var u_=a_.length,d_=`(${o_.toFixed(3)}+${(s_-o_).toFixed(3)}*i1.w)`;function f_(e){let t=-9,n=0;for(let r=0;r<e.pos.length/3;r++){let i=e.pos[r*3+1];if(e.a[r*4+3]&1||i<t-.8||i>4.5)break;t=Math.max(t,i),n=Math.max(n,Math.hypot(e.pos[r*3],e.pos[r*3+2]))}return n*1.05}var p_=`uniform vec4 uLod; // nær -> middels, middels -> billedkort, slutt, overgangsbredde
#define TIME KORN
`,m_=Y+`
invariant gl_Position;
in vec3 position; in vec4 nrm; in vec2 uv; in uvec4 a; in vec4 i0, i1; uniform mat4 viewMatrix, projectionMatrix; uniform vec4 uLod; uniform float uWind; uniform vec2 uH; /* høyden på modellen og radien på stammen */
out vec3 vP; out vec3 vN; out vec2 vUv; out float vAo; flat out uvec4 vA; flat out vec2 vI;
void main(){
  vec3 p=position*i0.w; p.xz*=i1.w; vec3 n=nrm.xyz; float fro=fract(i1.z), fri=floor(i1.z)*.1; /* fri: høyde uten greiner, m */ float sw=float(a.y)/255., ph=uTime*1.6+fro*50.+p.y*.4+p.x*.5; vec3 w=vec3(sin(ph)+.5*sin(ph*2.3+1.), .35*sin(ph*1.7+2.), cos(ph*.9)+.5*cos(ph*2.1))*sw*uWind;
  vP=i0.xyz+vec3(p.x*i1.x+p.z*i1.y, p.y, -p.x*i1.y+p.z*i1.x)+w; vN=vec3(n.x*i1.x+n.z*i1.y, n.y, -n.x*i1.y+n.z*i1.x); 
  if((a.w&2u)!=0u){ // kort som dreier seg om sin egen akse mot øyet; nrm = akse * halv bredde
    vec3 ax=vec3(nrm.x*i1.x+nrm.z*i1.y, nrm.y, -nrm.x*i1.y+nrm.z*i1.x), to=uCam-vP, s=cross(ax,to); s*=inversesqrt(dot(s,s)+1e-12); if(s.y<-1e-3) s=-s; vP+=s*length(ax)*i0.w*mix(1.,i1.w,.5)*((a.w&4u)!=0u?1.:-1.);
    vec2 q=vec2(p.x*i1.x+p.z*i1.y,-p.x*i1.y+p.z*i1.x); vN=normalize(vec3(q.x,.40*length(q)+.05,q.y));
  }
  vUv=uv; vAo=nrm.w; vA=a; vI=vec2(fro, distance(uCam.xz,i0.xz)/clamp(i0.w*uH.x/15.,.5,1.2)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); if(p.y<fri&&((a.w&1u)!=0u||length(p.xz)>max(.447,uH.y*i0.w*i1.w))) gl_Position=vec4(uintBitsToFloat(0x7fc00000u));
}`,h_=`
#define SOLLOV .80 // bladene i ei krone vender alle veier og skygger for hverandre
float skarp(float a, bool bar){ return bar?min(1.,a*1.75):mix(a,smoothstep(.14,.72,a),.6); }
vec3 vary(vec3 c, float s, bool leaf){ float a=fract(s*7.31), b=fract(s*13.7); c*=.80+.42*a; if(leaf) c*=mix(vec3(1.10,1.,.80),vec3(.90,1.,1.10),b); return c; }
/** I lampelys om natta ser grønt nesten grått ut. */
vec3 nattlys(vec3 c){ return mix(c,dot(c,vec3(.30,.60,.10))*vec3(1.05,1.03,.90),.55*sat(LAMPE)); }
vec3 layerTint(int l){ // bildene er malt som sommer
#if SEASON==1
  return l<2?vec3(1.06,.90,.80):l==2?vec3(.98,1.,1.04):l==3?vec3(1.62,1.52,1.15):l==4?vec3(1.62,1.52,1.18):vec3(1.);
#elif SEASON==2
  return l<2?vec3(1.10,.88,.78):l==2?vec3(1.02,.95,.88):l<5?vec3(1.26,.92,.84):l<8?vec3(1.13,.95,.92):vec3(1.);
#else
  return l<2?vec3(.74,.84,.98):l==2?vec3(.68,.85,1.):vec3(1.);
#endif
}
`,g_=Y+n+r+h_+p_+`
uniform sampler2DArray tL, tLn; in vec3 vP; in vec3 vN; in vec2 vUv; in float vAo; flat in uvec4 vA; flat in vec2 vI;
#ifndef PRE
layout(location=0) out vec4 oC;
#endif
void main(){ // PRE: bare dybde og utklipping. Fargepasset kommer etterpå og tegner kun pikslene som vant.
  int l=int(vA.x); bool leaf=(vA.w&1u)!=0u; float jit=TIME;
#ifdef PRE
  float k=fract(jit*7.13+.37); // egen støy for overgangene
  #if LOD==0
  if(k<smoothstep(uLod.x-uLod.w,uLod.x+uLod.w,vI.y)) discard;
  #else
  if(k>=smoothstep(uLod.x-uLod.w,uLod.x+uLod.w,vI.y)||k<smoothstep(uLod.y-uLod.w*3.,uLod.y,vI.y)) discard;
  #endif
#endif
  vec4 c=texture(tL,vec3(vUv,float(l)),leaf?-.9:0.), n=texture(tLn,vec3(vUv,float(l)),leaf?-.9:0.); float al=leaf?(l==2?smoothstep(.20,.92,c.a):skarp(c.a,l>4)):1.; vec3 alb=c.rgb*layerTint(l); float tint=float(vA.z)/128.; alb*=tint; // n: normal xy, himmellys, snø
  if(!leaf&&l==9) alb*=mix(vec3(.78,.86,.92),vec3(1.42,1.02,.70),smoothstep(3.,9.,vUv.y)); // furua blir rødere oppover
  if(!leaf&&l==11) alb*=vec3(.62,.60,.585);
  if(!leaf&&l==10) alb*=mix(vec3(.55,.52,.48),vec3(1.),smoothstep(.0,1.6,vUv.y));
  vec3 N=normalize(vN); float sn=0.; vec4 nz=texture(uNoise,vUv*vec2(1.7,1.7)+vI.x*7.);
#if SEASON==0
  float amt=.35+.5*fract(vI.x*3.7);
  if(leaf) sn=smoothstep(.30,.72,sat(n.w*2.-1.)*(.62+.5*amt)+nz.x*.34-.20); else sn=smoothstep(.35,.75,N.y+nz.x*.3)*amt*1.2;
#elif SEASON==1
  if(l==3||l==4) al*=smoothstep(.12,.55,nz.x+.34);
#endif
#ifdef PRE
  if(leaf){ vec3 g=cross(dFdx(vP),dFdy(vP)), v=uCam-vP; if((vA.w&2u)==0u) al*=smoothstep(.06,.34,abs(dot(g,v))/sqrt(dot(g,g)*dot(v,v)+1e-30)); if(al*1.12<.05+.92*jit) discard; } // kort sett fra siden tones ut
#endif
#ifndef PRE
#if LOD==0
  { vec3 a1=dFdx(vP),a2=dFdy(vP); vec2 b1=dFdx(vUv),b2=dFdy(vUv); vec3 g=normalize(cross(a1,a2)), p2=cross(a2,g), p1=cross(g,a1), T=p2*b1.x+p1*b2.x, B=p2*b1.y+p1*b2.y; float im=inversesqrt(max(dot(T,T),dot(B,B))+1e-24); vec2 t=n.xy*2.-1.; N=normalize(N+(T*t.x-B*t.y)*im*(leaf?.8:.9)); }
#endif
  float ao=vAo; if(leaf) ao*=n.z;
  alb=vary(alb,vI.x,leaf);
#if SEASON!=0
  alb*=BAR;
#endif
  if(leaf) alb=nattlys(alb); alb=mix(alb,vec3(.84,.87,.92),sn); ao=mix(ao,min(1.,ao+.25),sn);
  float dist=length(uCam-vP); Surf s; s.P=vP; s.V=(uCam-vP)/dist; s.N=N; s.alb=alb; s.rough=leaf?.85:.9; s.f0=vec3(leaf?.016:.03); s.ao=ao; s.trans=leaf?(l<3?.28:.85)*(1.-sn):0.; s.wrap=leaf?.30:.0;
  float far=smoothstep(uSplit.y*.75,uSplit.y,dist), sh=sunShadow(vP+uSunDir*mix(leaf?.30:.02,3.,far),N,jit); if(leaf) sh*=sat(n.z*1.9+.12)*SOLLOV; vec3 col=shade(s,sh,jit); if(leaf) col+=alb*uSunCol*LOVLYS*(ao*.04); /* sol spredt inne i krona */ oC=vec4(fog(col,vP),1.);
#endif
}`,__=`precision highp float; precision highp int; in vec3 position; in vec4 nrm; in vec2 uv; in uvec4 a; in vec4 i0, i1; uniform mat4 viewMatrix, projectionMatrix; out vec2 vUv; flat out uvec4 vA; void main(){ vec3 p=position*i0.w; p.xz*=i1.w; vUv=uv; vA=a; vec3 q=i0.xyz+vec3(p.x*i1.x+p.z*i1.y,p.y,-p.x*i1.y+p.z*i1.x);
  if((a.w&2u)!=0u){ // kort som dreier seg om sin egen akse mot øyet; nrm = akse * halv bredde
    vec3 ax=vec3(nrm.x*i1.x+nrm.z*i1.y, nrm.y, -nrm.x*i1.y+nrm.z*i1.x), to=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]), s=cross(ax,to); s*=inversesqrt(dot(s,s)+1e-12); if(s.y<-1e-3) s=-s; q+=s*length(ax)*i0.w*mix(1.,i1.w,.5)*((a.w&4u)!=0u?1.:-1.);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,e1=`precision highp float; precision highp int; precision highp sampler2DArray; uniform sampler2DArray tL; in vec2 vUv; flat in uvec4 vA; layout(location=0) out vec4 o; void main(){ if((vA.w&1u)!=0u&&texture(tL,vec3(vUv,float(vA.x)),1.5).a<.30) discard; o=vec4(1.); }`,t1=`precision highp float; precision highp int; in vec3 position; in uvec4 a; in vec4 i0, i1; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec4 uC; out vec3 vL; flat out float vD; void main(){ vec3 o=(modelMatrix*vec4(i0.xyz,1.)).xyz; if(distance(o.xz,uC.xz)>uC.w){ gl_Position=vec4(uintBitsToFloat(0x7fc00000u)); return; } vec3 p=position*i0.w; p.xz*=${d_}; vL=p*1.7+i1.y*9.; vD=float(a.z)/255.; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(i0.xyz+p,1.); }`,n1=`precision highp float; in vec3 vL; flat in float vD; layout(location=0) out vec4 o; void main(){ vec3 q=floor(vL); if(fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453)>vD) discard; o=vec4(1.); }`,r1=Y+`
in vec2 position; in vec4 i0, i1; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec4 uLod; uniform vec3 uVar[${u_}];
out vec3 vP; out vec2 vC; flat out vec4 vI; flat out vec4 vF; // vF: retning mot kamera xz, radius, avstand
void main(){
  int k=int(i1.z*255.+.5); bool fyll=k>127; k&=127; vec3 o=(modelMatrix*vec4(i0.xyz,1.)).xyz; vec2 to=uCam.xz-o.xz; vec3 q=uVar[k]; float d=length(to), dk=d/clamp(i0.w*q.x/15.6,.5,1.2), k0=fyll?0.:smoothstep(uLod.y-uLod.w*3.,uLod.y,dk), k1=1.-smoothstep(uLod.z*.8,uLod.z,d);
  if(k0<=0.&&!fyll||k1<=0.){ gl_Position=vec4(uintBitsToFloat(0x7fc00000u)); return; }
  vec2 f=to/d; float w=q.y*i0.w*${d_}; vP=o+vec3(f.y,0.,-f.x)*position.x*w+vec3(0.,position.y*q.x*i0.w,0.); vC=vec2(position.x*.5+.5,position.y); vI=vec4(float(k)+(q.z+.5)*.1,(atan(f.x,f.y)/6.2831853-i1.x)*8.+32.,i1.y,fyll?k1:min(k0,k1)); vF=vec4(f,w,d); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,i1=Y+n+r+h_+p_+G+`
uniform sampler2DArray tIa, tIn; in vec3 vP; in vec2 vC; flat in vec4 vI; flat in vec4 vF;
void main(){
  float jit=TIME, k=fract(jit*7.13+.37); if(k>=vI.w) discard; float lay=floor(vI.x); int art=int(fract(vI.x)*10.); float v=mod(floor(vI.y)+step(fract(jit*3.7+.11),smoothstep(.36,.64,fract(vI.y))),8.); vec2 gx=dFdx(vC)*vec2(.25,.5)*.6, gy=dFdy(vC)*vec2(.25,.5)*.6; // egne deriverte: utsnittet hopper mellom kantene fra piksel til piksel
  vec3 uv=vec3((mod(v,4.)+clamp(vC.x,.008,.992))/4.,(floor(v/4.)+clamp(1.-vC.y,.004,.996))/2.,lay);
  vec4 c=textureGrad(tIa,uv,gx,gy);
#if SEASON==0
  c.a=skarp(c.a,art>1);
#else
  c.a=skarp(c.a,false);
#endif
  if(c.a*1.12<.05+.92*jit) discard; vec4 n=textureGrad(tIn,uv,gx,gy); vec2 nx=n.xy*2.-1.; vec3 q=vec3(nx,sqrt(max(0.,1.-dot(nx,nx)))), N=normalize(vec3(vF.y,0.,-vF.x)*q.x+vec3(0.,q.y,0.)+vec3(vF.x,0.,vF.y)*q.z); vec3 alb=c.rgb; float ao=n.z, gr=smoothstep(.02,.22,(alb.g-max(alb.r*.92,alb.b))/max(alb.g,1e-3)); bool lauv=art>1;
#if SEASON==0
  float sn=0.; alb=vary(alb*(lauv?vec3(1.):mix(vec3(1.),layerTint(art==0?0:2),gr)),vI.z,!lauv); if(!lauv) sn=smoothstep(.30,.72,sat(n.w*2.-1.)*(.62+.5*(.35+.5*fract(vI.z*3.7)))+.5*.34-.20); alb=mix(nattlys(alb),vec3(.84,.87,.92),sn); ao=mix(ao,min(1.,ao+.25),sn);
#else
  alb=nattlys(vary(alb*mix(vec3(1.),layerTint(art==0?0:art==1?2:art==2?3:4),gr),vI.z,true));
#endif
#if SEASON!=0
  alb*=BAR;
#endif
  float dist=vF.w; vec3 V=(uCam-vP)/max(length(uCam-vP),1e-3); vec3 S=vP+uSunDir*(vF.z*1.25+1.); float sh=sunShadow(S,N,jit); float nl=dot(N,uSunDir), wr=.30, tr=lauv?.85:.28; sh*=sat(ao*1.9+.12)*SOLLOV;
#if SEASON==0
  tr=0.;
#endif
  vec3 dif=uSunCol*sh*(sat((nl+wr)/(1.+wr))+LOVLYS*tr*sat(-nl*.8+.2)*(.35+1.2*pow(sat(dot(-V,uSunDir)),4.))), sp=vec3(0.); Surf s; s.P=vP; s.V=V; s.N=N; s.alb=alb; s.rough=.8; s.f0=vec3(.03); s.ao=ao; s.trans=tr; s.wrap=wr;
#if KUNSTLYS
  lampLight(s,dif,sp); if(dist<160.) headLight(s,dif,sp,jit);
#endif
  oC=vec4(fog(alb*(dif/PI+irradiance(N)*uAmb*ao),vP),1.);
}`;function a1(e,t){for(let n of t)e.deleteAttribute(n);e.setIndex(null),e.dispose()}var o1=[`position`,`nrm`,`uv`,`a`],s1=class{geo;mesh;pre=null;n=0;cap=192;a0;a1;constructor(e,t,n){this.geo=W(new cn),this.base(e),this.alloc(),this.mesh=new B(this.geo,t),this.mesh.frustumCulled=!1,n&&(this.pre=new B(this.geo,n),this.pre.frustumCulled=!1)}base(e){for(let t of o1)this.geo.setAttribute(t,e.getAttribute(t));this.geo.setIndex(e.index)}alloc(){let e=this.a0,t=this.a1;if(this.a0=new x(new Float32Array(this.cap*4),4),this.a1=new x(new Float32Array(this.cap*4),4),this.a0.setUsage(f),this.a1.setUsage(f),e){this.a0.array.set(e.array),this.a1.array.set(t.array);let n=o1.map(e=>this.geo.getAttribute(e)),r=this.geo.index;a1(this.geo,o1),o1.forEach((e,t)=>this.geo.setAttribute(e,n[t])),this.geo.setIndex(r)}this.geo.setAttribute(`i0`,this.a0),this.geo.setAttribute(`i1`,this.a1)}add(e,t,n,r,i,a){this.n===this.cap&&(this.cap*=2,this.alloc());let o=this.n++*4,s=this.a0.array,c=this.a1.array;s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=r[a+3],c[o]=i[a],c[o+1]=i[a+1],c[o+2]=i[a+2],c[o+3]=i[a+3]}flush(){if(this.mesh.visible=this.n>0,this.pre&&(this.pre.visible=this.n>0),this.geo.instanceCount=this.n,this.n)for(let e of[this.a0,this.a1])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}};function c1(e){let t=new nr,n=new X(e.a,4);return n.gpuType=z,t.setAttribute(`position`,new X(e.pos,3)),t.setAttribute(`nrm`,new X(e.nrm,4,!0)),t.setAttribute(`uv`,new X(e.uv,2)),t.setAttribute(`a`,n),t.setIndex(new X(e.idx,1)),t}var l1=class{e;T;w;root=new L;base;near=[];mid=[];sh=[];woods=new Map;fill=new Map;mats=null;modell=[];bilder=null;lod={value:new U(42,125,1400,4)};quad;fr=new ie;pm=new ft;sp=new ct;blobs=new L;uC={value:new U};season=-1;wind={value:.02};stat={near:0,mid:0};constructor(e,t,n){this.e=e,this.T=t,this.w=n,this.quad=new nr,this.quad.setAttribute(`position`,new X(new Float32Array([-1,0,1,0,1,1,-1,1]),2)),this.quad.setIndex([0,1,2,0,2,3]),this.quality(e.q.trees),e.shadow.add(this.blobs),n.addEventListener(`message`,({data:e})=>{e.t===`skog`&&this.takeFill(e)}),e.onShadow=(e,t)=>this.shadows(e,t)}quality(e){let t=Math.sqrt(e);this.lod.value.set(30*t,56*t,700+700*e,4),this.bilder&&this.bilder.px!==this.kortPx&&this.kort(this.season===0).then(e=>{this.mats&&(this.mats.far.uniforms.tIa.value=e.c.ext,this.mats.far.uniforms.tIn.value=e.n.ext)})}get kortPx(){return this.e.q.px<13e5?512:1024}async load(){this.modell=function(e){let t=new Uint32Array(e,0,1)[0],n=4+t;return JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))).map(t=>({art:t.art,H:t.H,w:t.w,nett:Object.fromEntries(Object.entries(t.nett).map(([t,[r,i,a]])=>{let o=n+r,s=e=>{let t=o;return o+=e+3&-4,t};return[t,{pos:new Float32Array(e,s(i*12),i*3),nrm:new Int8Array(e,s(i*4),i*4),uv:new Float32Array(e,s(i*8),i*2),a:new Uint8Array(e,s(i*4),i*4),idx:new Uint16Array(e,s(a*2),a)}]}))}))}(await(await fetch(`tex/tre.bin`)).arrayBuffer()),this.modell.forEach((e,t)=>{Math.abs(e.H-a_[t].H)>.06&&console.warn(`tre.bin stemmer ikke med TREES`,t,e.H)})}async kort(e){let t=this.e.r,n=t.getContext(),r=this.kortPx,i=this.bilder;if(i&&i.px===r&&i.bar===e)return i;let a=!i||i.px!==r,o=a?{c:new pe(t,r,r,u_,n.SRGB8_ALPHA8,n.RGBA,n.UNSIGNED_BYTE,{mip:!0,clamp:!0}),n:new pe(t,r,r,u_,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,{mip:!0,clamp:!0}),px:r,bar:null}:i;if(await Promise.all(a_.flatMap((t,n)=>!a&&t.art<2?[]:[`c`,`n`].map(async i=>{let a=await gt(`tex/tre${e&&t.art>1?`b`:``}${String(n).padStart(2,`0`)}_${i}.avif`,r<1024?r:void 0);o[i].image(n,a),a.close()}))),o.c.mips(),o.n.mips(),o.bar=e,o!==this.bilder){let t=r===this.kortPx?this.bilder:o;if(t&&(n.deleteTexture(t.c.tex),n.deleteTexture(t.n.tex)),t===o)return this.kort(e);this.bilder=o}return o}async setSeason(e){let t=e===0,n=this.season>=0&&this.season===0===t;this.season=e;let{G:r}=this.e,i=this.T,a={value:a_.map((e,t)=>new H(this.modell[t].H*1.04,this.modell[t].w,e.art))},o=await this.kort(t);if(!n){this.reset();for(let[e,t]of this.fill){for(let e of t?.mesh??[])this.free(e);this.fill.delete(e)}for(let e of[...this.near,...this.mid,...this.sh.flat()])e.geo.dispose();this.base={near:[],mid:[],low:[]};for(let e of this.modell){let n=n=>c1(e.nett[t&&n+`b`in e.nett?n+`b`:n]);this.base.near.push(n(`n`)),this.base.mid.push(n(`m`)),this.base.low.push(n(`s`))}}let s={...r,...i,uLod:this.lod,uWind:this.wind,uH:{value:new k(15,.3)}},c={side:2};if(this.mats){let e=this.mats;for(let t of Object.values(e))t.dispose()}s.tIa={value:o.c.ext},s.tIn={value:o.n.ext},s.uVar=a;let l={...c,depthFunc:4,depthWrite:!1},u={...c,colorWrite:!1};if(this.mats={near:V(m_,g_,s,{def:{SEASON:e,LOD:0},...l}),mid:V(m_,g_,s,{def:{SEASON:e,LOD:1},...l}),near0:V(m_,g_,s,{def:{SEASON:e,LOD:0,PRE:1},...u}),mid0:V(m_,g_,s,{def:{SEASON:e,LOD:1,PRE:1},...u}),far:V(r1,i1,s,{def:{SEASON:e}}),depth:V(__,e1,{tL:i.tL},c),blob:V(t1,n1,{uC:this.uC},c)},!this.near.length)for(let e=0;e<u_;e++){let t=(t,n,r)=>{let i=new s1(t,n,r),a=new k(this.modell[e].H,f_(this.modell[e].nett.n));return i.mesh.renderOrder=3,i.pre.renderOrder=2.9,i.mesh.onBeforeRender=i.pre.onBeforeRender=(e,t,n,r,i)=>{let o=i;o.uniforms.uH.value=a,o.uniformsNeedUpdate=!0},i};this.near.push(t(this.base.near[e],this.mats.near,this.mats.near0)),this.mid.push(t(this.base.mid[e],this.mats.mid,this.mats.mid0)),this.root.add(this.near[e].pre,this.mid[e].pre,this.near[e].mesh,this.mid[e].mesh)}if(!this.sh.length)for(let e=0;e<2;e++){this.sh.push(Array.from({length:u_},(e,t)=>new s1(this.base.mid[t],this.mats.depth)));for(let t of this.sh[e])t.mesh.visible=!1,this.e.shadow.add(t.mesh)}for(let e=0;e<u_;e++){this.near[e].base(this.base.near[e]),this.near[e].mesh.material=this.mats.near,this.near[e].pre.material=this.mats.near0,this.mid[e].pre.material=this.mats.mid0,this.mid[e].base(this.base.mid[e]),this.mid[e].mesh.material=this.mats.mid;for(let t of this.sh)t[e].base(this.base.mid[e]),t[e].mesh.material=this.mats.depth}this.root.traverse(e=>{e.userData.far&&(e.material=this.mats.far)});for(let e of this.blobs.children){let t=e.userData.k;e.material=this.mats.blob;let n=e.geometry;for(let e of[`position`,`a`])n.setAttribute(e,this.base.low[t].getAttribute(e));n.setIndex(this.base.low[t].index)}}reset(){for(let e of[...this.woods.values()])this.drop(e.i,e.j)}drop(e,t){let n=`${e},${t}`,r=this.woods.get(n);if(r){this.e.treDirty=!0;for(let e of r.meshes)this.free(e);this.woods.delete(n)}}free(e){for(let t of e.userData.blobs??[])a1(t.geometry,[`position`,`a`]),this.blobs.remove(t);a1(e.geometry,[`position`]),e.parent?.remove(e)}add(e){let t=e.trees,n=t.n,r=new Float32Array(n*4),i=new Float32Array(n*4),a=new Uint8Array(n),o=new Uint32Array(257);for(let e=0;e<256;e++)o[e+1]=o[e]+t.cell[e];for(let o=0;o<n;o++){let n=Math.imul(Math.round((t.x[o]+e.ox)*4),73856093)^Math.imul(Math.round((t.z[o]+e.oz)*4),19349663),s=sr(n),c=l_(t.sp[o]&7,t.h[o],s,t.r[o],sr(Math.imul(Math.floor((t.x[o]+e.ox)/72),83492791)^Math.imul(Math.floor((t.z[o]+e.oz)/72),26463913))),l=sr(n^0x5bd1e995)*6.28318,u=o*4;a[o]=c,r[u]=t.x[o],r[u+1]=t.y[o]-.05,r[u+2]=t.z[o],r[u+3]=t.h[o]/a_[c].H;let d=t.r[o]?t.r[o]/t.h[o]/a_[c].rh*(.94+.12*sr(n^0x3c6ef372)):(a_[c].H/Math.max(2,t.h[o]))**(a_[c].art<2?.16:.22)*(.88+.24*sr(n^0x3c6ef372));i[u]=Math.cos(l),i[u+1]=Math.sin(l),i[u+2]=sr(n^461845907)*.999+(t.sp[o]&8?19+Math.floor(6*s):0),i[u+3]=Math.max(o_,Math.min(s_,d))}let s={i:e.i,j:e.j,ox:e.ox,oz:e.oz,n,cell:o,P:r,Q:i,V:a,meshes:[]};this.woods.set(`${e.i},${e.j}`,s);{let t=this.e.cam.position,n=t.x+this.e.ox-e.ox,r=t.z+this.e.oz-e.oz;Math.max(-n,n-1024,-r,r-1024)<380&&(this.e.treDirty=!0)}for(let t=0;t<4;t++){let n=(t&1)*512,c=(t>>1)*512,l=[];for(let e=0;e<256;e++)if((e&15)>>3==(t&1)&&e>>7==t>>1)for(let t=o[e];t<o[e+1];t++)l.push(t);if(!l.length)continue;let u=new Float32Array(l.length*4),d=new Uint8Array(l.length*4);l.forEach((e,t)=>{let o=e*4,s=t*4;u[s]=r[o]-n-256,u[s+1]=r[o+1],u[s+2]=r[o+2]-c-256,u[s+3]=r[o+3];let l=Math.atan2(i[o+1],i[o])/6.28318;l-=Math.floor(l),d[s]=l*255,d[s+1]=i[o+2]%1*255,d[s+2]=a[e],d[s+3]=c_(i[o+3])}),s.meshes.push(this.sheet(u,d,e.ox+n+256,e.oz+c+256))}}sheet(e,t,n,r){let i=new cn;i.setAttribute(`position`,this.quad.getAttribute(`position`)),i.setIndex(this.quad.index);let a=new x(e,4),o=new x(t,4,!0);i.setAttribute(`i0`,a),i.setAttribute(`i1`,o);let s=1e9,c=-1e9;for(let t=1;t<e.length;t+=4)s=Math.min(s,e[t]),c=Math.max(c,e[t]);i.boundingSphere=new ct(new H(0,(s+c)/2+12,0),Math.hypot(366,(c-s)/2+22)),i.instanceCount=e.length/4;let l=new B(i,this.mats.far);l.renderOrder=4,l.userData={far:!0,x:n,z:r,blobs:[]},this.root.add(l);let u=new Map;for(let e=0;e*4<t.length;e++){let n=t[e*4+2]&127;if(n===9)continue;let r=u.get(n);r||u.set(n,r=[]),r.push(e)}for(let[a,o]of u){let s=new Float32Array(o.length*4),c=new Uint8Array(o.length*4);o.forEach((n,r)=>{s.set(e.subarray(n*4,n*4+4),r*4),c.set(t.subarray(n*4,n*4+4),r*4)});let u=new cn;for(let e of[`position`,`a`])u.setAttribute(e,this.base.low[a].getAttribute(e));u.setIndex(this.base.low[a].index),u.setAttribute(`i0`,new x(s,4)),u.setAttribute(`i1`,new x(c,4,!0)),u.boundingSphere=i.boundingSphere,u.instanceCount=o.length;let d=new B(u,this.mats.blob);d.userData={k:a,x:n,z:r},d.visible=!1,l.userData.blobs.push(d),this.blobs.add(d)}return l}takeFill(e){let t=`${e.i},${e.j}`;if(!this.fill.has(t))return;let n=[];for(let t=0;t<4;t++){let r=e.off[t],i=e.off[t+1];i>r&&n.push(this.sheet(e.a.slice(r*4,i*4),e.b.slice(r*4,i*4),e.i*hh-ph+(t&1)*512+256,e.j*hh-ph+(t>>1)*512+256))}this.fill.set(t,{mesh:n})}asked=0;update(e,t,n){let{ox:r,oz:i}=this.e,a=this.lod.value.z,o=this.lod.value,s=this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),c=Math.floor((t+ph)/hh),l=Math.floor((n+ph)/hh),u=Math.ceil(a/hh),d=(e,r)=>Math.hypot(Math.max(e*hh-ph-t,0,t-(e+1)*hh+ph),Math.max(r*hh-ph-n,0,n-(r+1)*hh+ph));for(let[e,t]of this.fill){let[n,r]=e.split(`,`).map(Number);if(d(n,r)>a+700){for(let e of t?.mesh??[])this.free(e);this.fill.delete(e)}}this.asked=0;for(let e of this.fill.values())e||this.asked++;if(this.asked<2){let e=null,t=a;for(let n=Math.max(0,l-u);n<=Math.min(23,l+u);n++)for(let r=Math.max(0,c-u);r<=Math.min(23,c+u);r++){let i=d(r,n);i<t&&!this.fill.has(`${r},${n}`)&&(t=i,e=[r,n])}e&&(this.fill.set(e.join(),null),this.w.postMessage({t:`skog`,i:e[0],j:e[1]}),this.asked++)}for(let e of this.root.children)e.userData.far&&(e.position.set(e.userData.x-r,0,e.userData.z-i),e.visible=Math.hypot(Math.max(0,Math.abs(e.userData.x-t)-256),Math.max(0,Math.abs(e.userData.z-n)-256))<a,e.updateMatrixWorld());for(let e of this.near)e.n=0;for(let e of this.mid)e.n=0;let f=o.y,p=o.x+o.w,m=o.x-o.w;this.sp.center.set(0,0,0),this.cells(t,n,f*1.2,(e,a,o)=>{let{P:c,Q:l,V:u}=e,d=e.ox-r,h=e.oz-i,g=t-e.ox,_=n-e.oz;for(let e=a;e<o;e++){let t=e*4,n=c[t]-g,r=c[t+2]-_,i=Math.hypot(n,r);if(i>f*1.2)continue;let a=u[e],o=c[t+3]*a_[a].H,v=i/Math.max(.5,Math.min(1.2,o/15));v>f||(this.sp.center.set(c[t]+d,c[t+1]+o*.5,c[t+2]+h),this.sp.radius=o*.62+1,s.intersectsSphere(this.sp)&&(v<p&&this.near[a].add(c[t]+d,c[t+1],c[t+2]+h,c,l,t),v>m&&this.mid[a].add(c[t]+d,c[t+1],c[t+2]+h,c,l,t)))}}),this.stat.near=this.stat.mid=0;for(let e of this.near)e.flush(),this.stat.near+=e.n;for(let e of this.mid)e.flush(),this.stat.mid+=e.n}cells(e,t,n,r){for(let i of this.woods.values()){let a=e-i.ox,o=t-i.oz;if(a<-n||o<-n||a>1024+n||o>1024+n)continue;let s=Math.max(0,Math.floor((a-n)/64)),c=Math.min(15,Math.floor((a+n)/64)),l=Math.max(0,Math.floor((o-n)/64)),u=Math.min(15,Math.floor((o+n)/64));for(let e=l;e<=u;e++)for(let t=s;t<=c;t++){let n=e*16+t;i.cell[n+1]>i.cell[n]&&r(i,i.cell[n],i.cell[n+1])}}}shadows(e,t){let{ox:n,oz:r}=this.e;this.blobs.visible=e===2;for(let e of this.sh)for(let t of e)t.mesh.visible=!1;if(e<2)return;let i=this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));if(e===2){let e=this.e.cam.position;this.uC.value.set(e.x,0,e.z,this.e.q.casc[2]*1.05+Math.min(120,18/Math.max(.12,this.e.G.uSunDir.value.y)));for(let e of this.blobs.children)e.position.set(e.userData.x-n,0,e.userData.z-r),e.updateMatrixWorld(),e.visible=Math.hypot(e.position.x-this.e.cam.position.x,e.position.z-this.e.cam.position.z)<this.e.q.casc[2]+600;return}let a=e===3,o=this.sh[+!!a],s=a?this.e.cam.position.x+n:this.e.tre.x,c=a?this.e.cam.position.z+r:this.e.tre.z,l=a?80:this.e.tre.R;for(let e of o)e.n=0;this.cells(s,c,l,(e,t,a)=>{let{P:s,Q:c,V:l}=e,u=e.ox-n,d=e.oz-r;for(let e=t;e<a;e++){let t=e*4,n=l[e],r=s[t+3]*a_[n].H;this.sp.center.set(s[t]+u,s[t+1]+r*.5,s[t+2]+d),this.sp.radius=r*.55+1,i.intersectsSphere(this.sp)&&o[n].add(s[t]+u,s[t+1],s[t+2]+d,s,c,t)}});for(let e of o)e.flush()}get idle(){return!this.asked}trunks(e,t,n,r){this.cells(e,t,n,(i,a,o)=>{for(let s=a;s<o;s++){let a=s*4,o=i.P[a+3]*a_[i.V[s]].H;Math.abs(i.P[a]+i.ox-e)<n&&Math.abs(i.P[a+2]+i.oz-t)<n&&r(i.P[a]+i.ox,i.P[a+2]+i.oz,i.P[a+1],i.V[s]===9?0:.0125*o+.02,o)}})}},u1=.285,d1=Y+ag+`
#if SEASON==0
#define YSINK (cel==6.||cel==2.?ht*.24:.02)
#else
#define YSINK .02
#endif
uniform sampler2DArray tS, tM; uniform vec4 uSea; uniform vec4 uGr; uniform mat4 viewMatrix, projectionMatrix; in vec2 position; // uGr: midtpunkt xz (hele ruter), tetthet, vind
out vec3 vP; out vec2 vUv; flat out vec3 vT; out float vH; flat out vec2 vK; flat out vec2 vG; // vT farge, vK celle, vinterdel, vG normalen til bakken
void main(){
  int id=gl_InstanceID; vec2 g=vec2(id%208,id/208)-104.; vec2 cell=uGr.xy+g; vec3 h=hash3(mod(cell,4096.)+.5), h2=hash3(mod(cell,4096.)+91.7); vec2 W=(cell+h.xy)*${u1}-uO.xy; vec2 to=W-uCam.xz; float d=length(to);
  gl_Position=vec4(uintBitsToFloat(0x7fc00000u)); float far=1.-smoothstep(26.,52.,d); if(h.z>uGr.z*(.22+.78*far)||d>52.) return;
  vec4 s0=uLs[0]; vec2 uv=W*s0.x+s0.yz; vec4 n=texture(tN,vec3(uv,0.)), S=texture(tS,vec3(uv,0.)), M=texture(tM,vec3(uv,0.)); float sd=n.z*12.; if(sd<.10+h2.x*.32||S.b>.35||M.r>.4||M.g>.5) return;
  float var=texelFetch(tS, ivec3(ivec2(floor(fract(uv)*1024.)),0),0).a, a1=fract(var*17.31), field=S.r, forest=S.g, lawn=M.b; float verge=(1.-smoothstep(1.2,5.5,sd+(h2.z-.5)*3.))*(1.-lawn*.6); vec4 nb=textureLod(uNoise,W/32.,0.), nc=textureLod(uNoise,W/256.+.3,0.);
  float cel, ht, wd, k=h2.y; vec3 tint=vec3(1.);
#if SEASON==0
  if(field>.4){ if(a1<.45||k>.10) return; cel=6.; ht=.16; wd=.30; } else { float p=(verge>.3?.13:.05)*(1.-lawn)*smoothstep(.35,.75,nb.x+nb.y*.4); if(k>p) return; cel=k<p*.55?2.:6.; ht=.45+.45*h.x; wd=.42; } tint=vec3(.95,.86,.74);
#else
  float u=fract(h2.x*7.7);
  if(lawn>.45&&(var>.9||sd>1.+h2.z)){ cel=5.; ht=.07+.05*h.x; wd=.36; tint=mix(vec3(1.48,1.32,1.28),vec3(1.88,1.44,1.40),nb.x); if(u>.62) return; }
  else if(field>.5&&sd>2.2){
  #if SEASON==2
    if(a1<.56){ float rip=sat(uSea.y+fract(var*43.77)*.5-.12); cel=3.; ht=.72+.12*h.x; wd=.62; tint=mix(vec3(.34,.62,.30),vec3(1.05,1.,.86),rip); } else if(a1<.86){ cel=u<.8?0.:1.; ht=.26+.18*h.x; wd=.5; } else { cel=0.; ht=.42; wd=.55; tint=vec3(.60,.72,.72); }
  #else
    if(a1<.82) return; cel=0.; ht=.13; wd=.36;
  #endif
  } else if(forest>.5&&sd>3.&&M.a>.05+.12*h2.x){ if(u>.42) return; cel=u<.16?7.:0.; ht=cel>6.5?.34+.26*h.x:.17+.12*h.x; wd=cel>6.5?.52:.42; tint=cel>6.5?mix(vec3(.62,.70,.58),vec3(.84,.82,.66),nb.x):vec3(.72,.80,.72);
  #if SEASON==1
    if(cel>6.5) return; tint=vec3(1.1,.98,.8);
  #endif
  } else { // veikant, eng og grøft
    float tall=verge*smoothstep(.25,.6,nb.y*.6+nc.x*.5); cel=u<.60?0.:u<.92?1.:2.; ht=mix(.22,.46,tall)*(.75+.6*h.x);
  #if SEASON==2
    if(cel>.5) ht=mix(.42,.80,tall)*(.75+.5*h.x); if(verge>.35&&nc.y>.52&&u>.975){ cel=4.; ht=.55+.35*h.x; }
  #else
    cel=u<.90?0.:2.; ht*=cel>1.?1.1:.75;
  #endif
    wd=cel<.5?.46:.52;
  #if SEASON==2
    tint=mix(vec3(1.02,1.10,.98),vec3(1.36,1.22,.98),nc.x*.6+nb.x*.4);
  #else
    tint=mix(vec3(1.25,1.22,1.15),vec3(1.55,1.32,1.1),nc.x*.6+nb.x*.4);
  #endif
  }
#endif
  ht*=1.+.25*smoothstep(12.,40.,d); wd*=1.+.7*smoothstep(10.,40.,d); float sc=smoothstep(52.,38.,d)*smoothstep(.20,.55,sd); ht*=mix(.55,1.,smoothstep(.2,1.1,sd));
  float a=h.x*6.2832; vec2 dir=vec2(cos(a),sin(a)); vec2 fc=normalize(vec2(-to.y,to.x)); if(dot(dir,fc)<0.) dir=-dir; dir=normalize(mix(dir,fc,.45)); // vend mot kameraet uten å følge helt
  float y=hAt(W,0.)-YSINK, w2=wd*(.8+.5*h.y); if(gulv(W,y,1.2)) return; vec2 wind=vec2(sin(uTime*1.7+W.x*.35+h.x*3.),cos(uTime*1.3+W.y*.3+h.y*3.))*uGr.w*ht; vec2 lean=(h2.xz-.5)*.35*ht;
  vec2 ne=n.xy*2.-1.; ne*=abs(ne); vG=ne; float fall=dot(-ne/max(.45,sqrt(max(.02,1.-dot(ne,ne)))),dir); // foten følger skråningen
  vP=vec3(W.x,y,W.y)+vec3(dir.x,fall,dir.y)*position.x*w2*sc+vec3(0.,position.y*ht*sc,0.)+vec3(lean.x+wind.x,0.,lean.y+wind.y)*position.y*position.y;
  vec2 q=vec2(position.x+.5,1.-position.y); if(h2.z>.5) q.x=1.-q.x; float top=cel==5.||cel==0.?.78:cel==3.?.16:0.; q.y=mix(top,1.,q.y); vUv=(vec2(mod(cel,4.),floor(cel/4.))+clamp(q,.008,.992))*vec2(.25,.5); vT=tint*(.82+.36*h2.y)*(.92+.2*nb.z); vH=position.y; vK=vec2(cel,fract(h.x*13.)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,f1=Y+n+r+G+`
uniform sampler2DArray tL; in vec3 vP; in vec2 vUv; flat in vec3 vT; in float vH; flat in vec2 vK; flat in vec2 vG;
void main(){ float jit=KORN; vec4 c=texture(tL,vec3(vUv,7.),-.5); if(c.a*1.2<.06+.9*jit) discard; float dist=length(uCam-vP); Surf s; s.P=vP; s.V=(uCam-vP)/dist; vec3 r=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(r,s.V)<0.) r=-r; s.N=normalize(vec3(vG.x,sqrt(max(.1,1.-dot(vG,vG))),vG.y)+r*.35); vec3 a=c.rgb*vT;
#if SEASON==2
  if(vK.x<1.5||vK.x==5.) a*=vec3(.82,.80,.84); else if(vK.x==2.) a*=mix(vec3(.30,.62,.75),vec3(.80,.82,.80),smoothstep(.12,.42,vH)); else if(vK.x==4.) a*=mix(vec3(.82,.80,.84),vec3(.56,.59,.55),smoothstep(.3,.5,vH));
#elif SEASON==1
  if(vK.x<1.5||vK.x==5.) a*=vec3(1.45,1.22,1.0); else if(vK.x==2.) a*=mix(vec3(.62,.86,1.05),vec3(1.),smoothstep(.12,.42,vH));
#endif
#if SEASON!=0
  a*=BAR;
#endif
  a=mix(a,dot(a,vec3(.30,.60,.10))*vec3(1.08,1.03,.82),.40*sat(LAMPE)); s.alb=a; s.rough=.75; s.f0=vec3(.03); s.ao=mix(vK.x==5.?.92:.70,1.,smoothstep(0.,.55,vH)); s.trans=.55; s.wrap=.25; float sh=sunShadow(vP+uSunDir*.06,s.N,jit); oC=vec4(fog(shade(s,sh,jit),vP),1.); }`,p1=class{G;T;C;mesh;gr={value:new U(0,0,1,.06)};geo;mat;constructor(e,t,n){this.G=e,this.T=t,this.C=n;let r=this.geo=W(new cn);r.setAttribute(`position`,new X(new Float32Array([-.5,0,.5,0,.5,1,-.5,1]),2)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=43264,this.mesh=new B(r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4.5}quality(e){this.mesh.userData.on=e>0,this.gr.value.z=Math.min(1,e),this.geo.instanceCount=43264}season(e){this.mat?.dispose(),this.mat=V(d1,f1,{...this.G,...this.T,...this.C,uGr:this.gr},{def:{SEASON:e},side:2}),this.mesh.material=this.mat}update(e,t,n,r){if(this.mesh.visible=this.mesh.userData.on&&e.position.y-r<25,!this.mesh.visible)return;let i=new H(0,0,-1).applyQuaternion(e.quaternion),a=Math.hypot(i.x,i.z)||1;this.gr.value.x=Math.round((e.position.x+t+i.x/a*21)/u1),this.gr.value.y=Math.round((e.position.z+n+i.z/a*21)/u1)}};[...[[-2182.2,-3106.5],[-2193.5,-3106.2],[-2182.8,-3098.1],[-2182.6,-3089.7],[-2182.3,-3081.3],[-2181.1,-3073],[-2192.3,-3097.6],[-2192,-3089.3],[-2191.7,-3081],[-2191.4,-3072.8]].map(([e,t])=>({x:e,z:t,f:()=>{},egne:!0}))];var m1={TEX:0,ATL:1,FARGE:2,LAMPE:3,LOV:4,NETT:5,SNO:6,STAL:7,REFL:8,BETONG:9},h1=`#f5b400`,g1=`#0d4f9c`,_1=`#0a6b41`,e0=`#5d2433`,t0=`#c8102e`,n0=`#111`,r0=`#fbfbf7`,i0=null,a0={};async function o0(){let[e,t]=await Promise.all([fetch(`tex/skilt.avif`).then(e=>e.blob()).then(e=>createImageBitmap(e)),fetch(`tex/skilt.json`).then(e=>e.json())]);i0=e,a0=t,await Promise.all([`700 40px Overpass`,`600 40px Overpass`,`300 40px Overpass`,`700 40px "Barlow Condensed"`].map(e=>document.fonts.load(e,`ÆØÅ0`)))}var s0={516:`516.H`,"136.1h":`136.1`,"136.2h":`136.2`,"136.3h":`136.3`,610:`610.1`,"610.01":`610.1`,"613.02":`613.2`,"807.06":`807.6`,"502.1":`502`,"531.111":`531.102`,"531.211":`531.202`,632:`640.10`},c0=e=>a0[e]??a0[s0[e]],l0=(e,t=700)=>`${t} ${e}px Overpass, "Liberation Sans", sans-serif`,u0=null,d0=(e,t,n=700)=>(u0??=new OffscreenCanvas(8,8).getContext(`2d`),u0.font=l0(t,n),u0.measureText(e).width);function f0(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function p0(e,t,n,r,i,a,o){e.fillStyle=r,f0(e,0,0,t,n,o),e.fill(),a&&(e.strokeStyle=i,e.lineWidth=a,f0(e,a*1.1,a*1.1,t-2.2*a,n-2.2*a,Math.max(0,o-a)),e.stroke())}function m0(e,t,n,r,i,a){e.save(),e.translate(n+i/2,r+i/2),e.strokeStyle=e.fillStyle=a,e.lineWidth=i*.15,e.lineCap=`butt`,e.lineJoin=`miter`;let o=(t,n,r)=>{e.save(),e.translate(n,r),e.rotate(t),e.beginPath(),e.moveTo(0,-i*.2),e.lineTo(i*.3,i*.16),e.lineTo(i*.13,i*.16),e.lineTo(0,0),e.lineTo(-i*.13,i*.16),e.lineTo(-i*.3,i*.16),e.closePath(),e.fill(),e.restore()},s=(...t)=>{e.beginPath(),e.moveTo(t[0]*i,t[1]*i);for(let n=2;n<t.length;n+=2)e.lineTo(t[n]*i,t[n+1]*i);e.stroke()};t===34?(s(0,.46,0,-.25),o(0,0,-.27*i)):t===30||t===32?(s(.46,0,-.25,0),o(-Math.PI/2,-.27*i,0)):t===31||t===33?(s(-.46,0,.25,0),o(Math.PI/2,.27*i,0)):t===35?(s(.22,.46,.22,-.12,-.2,-.12),o(-Math.PI/2,-.22*i,-.12*i)):t===36?(s(-.22,.46,-.22,-.12,.2,-.12),o(Math.PI/2,.22*i,-.12*i)):t===37?(s(.3,.3,-.18,-.18),o(-Math.PI/4,-.2*i,-.2*i)):(s(-.3,.3,.18,-.18),o(Math.PI/4,.2*i,-.2*i)),e.restore()}function h0(e,t,n,r=!1){let i=/^723\.1[1-4]$/.test(e);/^723\.7/.test(e);let a=n*.82,o=r?Math.max(n*1.79,d0(t,a)+n*.34):d0(t,a)+n*.62;return{w:o,h:n*1.12,draw:(r,s,c)=>{let l=n*1.12,u=i?r0:n0;if(r.save(),r.translate(s,c),p0(r,o,l,i?_1:r0,u,n*.055,n*.16),/^723\.1[246]$/.test(e)){r.fillStyle=i?_1:r0;for(let e=n*.22;e<o-n*.12;e+=n*.26)r.fillRect(e,0,n*.11,n*.13),r.fillRect(e,l-n*.13,n*.11,n*.13)}r.fillStyle=u,r.font=l0(a),r.textAlign=`center`,r.textBaseline=`alphabetic`,r.fillText(t,o/2,l*.5+a*.355),r.restore()}}}function g0(e,t,n,r){e.save(),e.translate(t,n),e.scale(r/100,r/100),p0(e,100,100,g1,r0,3,8),e.fillStyle=r0,f0(e,15,15,70,70,6),e.fill(),e.fillStyle=n0,f0(e,28,26,28,50,4),e.fill(),e.fillRect(24,74,36,5),e.fillStyle=r0,e.beginPath(),e.moveTo(45,32),e.lineTo(34,52),e.lineTo(41,52),e.lineTo(38,68),e.lineTo(50,46),e.lineTo(43,46),e.closePath(),e.fill(),e.strokeStyle=n0,e.lineWidth=4,e.beginPath(),e.moveTo(56,60),e.bezierCurveTo(74,60,60,38,73,36),e.stroke(),e.fillStyle=n0,e.fillRect(67,25,12,13),e.restore()}function _0(e,t){if(e===`609`){let e=t*1.25;return{w:e,h:e,draw:(t,n,r)=>g0(t,n,r,e)}}let n=c0(e);if(!n||!i0)return null;let r=t*1.25,i=r*n[2]/n[3];return{w:i,h:r,draw:(e,t,a)=>e.drawImage(i0,n[0],n[1],n[2],n[3],t,a,i,r)}}var ev=(e,t,n=!1)=>({w:d0(e,t),h:t,num:n,draw:(n,r,i,a)=>{n.fillStyle=a,n.font=l0(t),n.textAlign=`left`,n.textBaseline=`alphabetic`,n.fillText(e,r,i+t*.5+t*.355)}}),tv=(e,t)=>({w:t*1.05,h:t,draw:(n,r,i,a)=>m0(n,e,r+t*.02,i,t,a)});function nv(e,t,n=0){let r=0,i=0,a=[[]],o=e=>{e&&a[a.length-1].push(e)},s=e.replace(/[$Ī]/g,`¤`).replace(/@?723[.,]?(1\d)@?\s*¤/g,`@723.$1@¤`).replace(/(?<!@)@@(?=\d{2}(?:\d(?:\.\d+)?)?@)/g,`@`).replace(/@708[,.]\d+@?/g,`@723.15@`).replace(/@(723\.\d+)@?\s*¤\s*([^¤@]+?)\s*¤\s*(?:@(?!\d))?/g,`$1|$2`).replace(/@(723\.\d+)@\s*(E ?\d+|\d+)/g,`$1|$2`),c=/\u0001([^|]+)\|([^\u0002]+)\u0002|@@|\||@(\d{3}(?:\.\d+)?|\d{2})@?|([^@|\u0001\u0003]+)/g,l;for(;l=c.exec(s);)if(l[1])o(h0(l[1],l[2].trim(),t));else if(l[3]){let e=+l[3];e<100?(e===30||e===32||e===35||e===37?r=-1:(e===31||e===33||e===36||e===38||e===41)&&(r=1),i=e,n>1||n&&e<=33||o(tv(e,t*1.1))):o(_0(l[3],t))}else if(l[4]){let e=l[4].replace(/\s+/g,` `).trim();if(e){let n=/^(.*\D)\s+([\d.,]+(?: ?k?m)?)$/i.exec(e);n?(o(ev(n[1].trim(),t)),o(ev(n[2],t,!0))):o(ev(e,t))}}else a[a.length-1].length&&a.push([]);return{rows:a.filter(e=>e.length),dir:r,pil:i}}var rv={Gul:[h1,n0],Hvit:[r0,n0],Blå:[g1,r0],Oransje:[`#f08a1d`,n0],Burgunder:[e0,r0],Brun:[e0,r0],Grønn:[_1,r0],Rød:[t0,r0],Svart:[n0,h1]};function iv(e,t,n,r={}){let i=nv(e,100,+!!r.point),a=i.rows,o=i.dir||(r.point??0),s=100*.55,[c,l]=rv[t]??rv.Gul;if(!a.length)return null;let u=a.map(e=>e.reduce((e,t)=>e+t.w,0)+34*(e.length-1)+(r.spread&&e.some(e=>e.num)?60:0)),d=a.map(e=>Math.max(...e.map(e=>e.h),100)),f=r.point&&o?85:0,p=Math.max(...u,(r.min??0)/n*100)+2*s+f,m=d.reduce((e,t)=>e+t,0)+(a.length-1)*100*.3+84,h=n/100,g=r.h?r.h/(m*h):1;return{w:p*h*g,h:m*h*g,draw:(e,t,n)=>{if(e.save(),e.scale(t/p,n/m),f){let t=t=>{e.beginPath(),o>0?(e.moveTo(t,t),e.lineTo(p-f,t),e.lineTo(p-t*1.6,m/2),e.lineTo(p-f,m-t),e.lineTo(t,m-t)):(e.moveTo(p-t,t),e.lineTo(f,t),e.lineTo(t*1.6,m/2),e.lineTo(f,m-t),e.lineTo(p-t,m-t)),e.closePath()};e.fillStyle=c,t(0),e.fill(),e.strokeStyle=l,e.lineWidth=5.5,t(5.5*1.4),e.stroke()}else p0(e,p,m,c,l,5.5,16);let i=42;a.forEach((t,n)=>{let a=s+(f&&o<0?f*.75:0),c=p-s-(f&&o>0?f*.75:0),u=r.spread&&t.some(e=>e.num);t.forEach(t=>{u&&t.num?t.draw(e,c-t.w,i+(d[n]-t.h)/2,l):(t.draw(e,a,i+(d[n]-t.h)/2,l),a+=t.w+34)}),i+=d[n]+30}),e.restore()}}}function av(e,t){let n=c0(e);return!n||!i0?null:{w:t,h:t*n[3]/n[2],draw:(e,t,r)=>e.drawImage(i0,n[0],n[1],n[2],n[3],0,0,t,r)}}function ov(e,t,n){let r=e.split(`@@`).map(e=>e.replace(/@\d+(\.\d+)?@?/g,` `).replace(/"/g,``).replace(/\s+/g,` `).trim()).filter(Boolean),i=[];for(let e of r)if(d0(e,100)>520&&e.includes(` `)){let t=e.split(` `),n=``;for(let e of t)n&&d0(n+` `+e,100)>430?(i.push(n),n=e):n=n?n+` `+e:e;i.push(n)}else i.push(e);let a=Math.max(1,i.length);return{w:t,h:n??.08+a*.14,draw:(e,t,n)=>{p0(e,t,n,r0,n0,t*.018,t*.035);let r=n*.84/a,o=r*.86;for(let e of i)o=Math.min(o,t*.88/Math.max(.001,d0(e,1)));e.fillStyle=n0,e.font=l0(o),e.textAlign=`center`,e.textBaseline=`alphabetic`,i.forEach((i,a)=>e.fillText(i,t/2,n*.08+r*(a+.5)+o*.355))}}}var sv=(e,t,n,r,i,a)=>{e.save(),e.translate(t+r/2,n+i/2),e.scale(a,1),e.beginPath();let o=r*.42;e.moveTo(r*.5,0),e.lineTo(r*.5-r*.55,-i/2),e.lineTo(r*.5-r*.55-o,-i/2),e.lineTo(r*.5-o,0),e.lineTo(r*.5-r*.55-o,i/2),e.lineTo(r*.5-r*.55,i/2),e.closePath(),e.fill(),e.restore()},cv=(e,t,n,r)=>({w:t,h:n,draw:(t,n,i)=>{t.save(),f0(t,0,0,n,i,i*.05),t.clip(),t.fillStyle=n0,t.fillRect(0,0,n,i),t.fillStyle=h1;for(let a=0;a<e;a++)sv(t,n*(a+.09)/e,i*.1,n/e*.82,i*.8,r);t.restore()}}),lv=(e,t,n)=>({w:e,h:t,draw:(e,t,r)=>{e.save(),f0(e,0,0,t,r,t*.08),e.clip(),e.fillStyle=h1,e.fillRect(0,0,t,r),e.fillStyle=n0;let i=t*.55;for(let a=-t*1.4;a<r+t*1.4;a+=i*2){if(e.beginPath(),n===0)e.moveTo(0,a+t),e.lineTo(t/2,a+t/2),e.lineTo(t,a+t),e.lineTo(t,a+t+i),e.lineTo(t/2,a+t/2+i),e.lineTo(0,a+t+i);else{let r=n>0?0:t,o=t-r;e.moveTo(r,a),e.lineTo(o,a+t),e.lineTo(o,a+t+i),e.lineTo(r,a+i)}e.closePath(),e.fill()}e.restore()}}),uv={"808.101":`Smal bru`,"808.103":`Smal undergang`,"808.105":`Fartsdempere`,"808.113":`Teleskade`,"808.115":`Ferist`,"808.121":`Opphøyd gangfelt`,"808.123":`Opphøyde gangfelt`,"808.131":`Fare for ising`,"808.133":`Ved våt veg`,"808.145":`Jord på vegen`,"808.159":`I drift ved gult blink`,"808.161":`Skole`,"808.165":`Stor elgfare`,"808.166":`Viltkryssing`,"808.171":`Bakketopp`,"808.172":`Flom`,"808.173":`Gårdstun`,"808.174":`Grusveg`,"808.175":`Dype spor`,"808.176":`Utkjørsel`,"808.177":`Utrykning`,"808.178":`Ulykkesstrekning`,"808.179":`Vegbom`,"808.301":`Gjelder gjennomkjøring`,"808.313":`Gjelder ikke buss`,"808.314":`Gjelder ikke buss i rute`,"808.315":`Gjelder ikke taxi`,"808.317":`Gjelder ikke buss og taxi`,"808.510":`Gjelder ikke elmotorvogn`,"808.519":`Kjøring til eiendommene tillatt`,"808.541":`Kjøring til eiendommene tillatt`,"808.545":`Varetransport tillatt`,"808.553":`Med særskilt tillatelse`,"808.555":`Mot avgift`,"808.561":`El-motorvogn`,"808.563":`Ladbar motorvogn`,"808.564":`Ladbar motorvogn under lading`};function dv([e,t,,,,n,r,i]){let a=i===`L`?1.3:i===`S`||i===`U`?.82:1,o=n?n/1e3:void 0,s=e.split(`.`)[0],c=parseInt(s.replace(/^U/,``),10);if(t=(t??``).trim(),c<200)return av(e,.82*(i===`L`?1.2:i===`S`?.85:1));if(c===202)return av(`202`,.82*(i===`L`?1.2:i===`S`?.85:1));if(c===206||c===208)return av(s,i===`L`?.76:.7);if(c<300)return av(e,.7*a);if(c>=312&&c<=320&&t)return function(e,t){let n=e.replace(/tonn/,`t`).trim();return{w:t,h:t,draw:(e,t)=>{e.fillStyle=r0,e.beginPath(),e.arc(t/2,t/2,t*.495,0,7),e.fill(),e.strokeStyle=t0,e.lineWidth=t*.115,e.beginPath(),e.arc(t/2,t/2,t*.43,0,7),e.stroke();let r=t*.3;r=Math.min(r,t*.64/d0(n,1)),e.fillStyle=n0,e.font=l0(r),e.textAlign=`center`,e.fillText(n,t/2,t/2+r*.355)}}}(t,.6*a);if(c<500)return av(e,.6*a);if(c===565)return t?iv(t.replace(/STOPP\s+SNU/,`STOPP@@SNU`),`Rød`,.2,{h:o}):av(`565`,.9);if(c===560&&t)return iv(t,`Blå`,.11);if(c<600)return av(e,o?o*(c0(e)?.[2]??1)/(c0(e)?.[3]??1):(c===502||c===503||c===505?.8:.6)*(i===`L`?1.25:1))??(e===`538.M`?av(`530.01`,.5):null);if(c<700)return t?iv(t,`Blå`,.15,{h:o}):c===609?{w:.6,h:.6,draw:(e,t)=>g0(e,0,0,t)}:av(e,.6);if(e.startsWith(`723.1`)){let n=h0(e,t.replace(/@723\.\d+@|[@$¤]/g,``).replace(/\s/g,``),100,!0),r=i===`L`?.52:i===`S`?.36:.43,a=r/112;return{w:n.w*a,h:r,draw:(e,t)=>{e.save(),e.scale(t/n.w,t/n.w),n.draw(e,0,0,n0),e.restore()}}}if(c===729){let e=d0(t,100,600)+110,n=.2*(i===`L`?1.15:1)/172;return t?{w:e*n,h:172*n,draw:(e,n,r)=>{p0(e,n,r,r0,n0,r*.035,r*.1),e.fillStyle=n0,e.font=l0(r*100/172,600),e.textAlign=`center`,e.fillText(t,n/2,r/2+r*100/172*.355)}}:null}if(e===`727.1`)return iv(t,`Blå`,.19*a,{h:o});if(e.startsWith(`727.3`))return iv(t.replace(/ kommune/i,`@@kommune`),`Blå`,.17);if(c===727)return iv(t,`Blå`,.16);if(c>=751&&c<=757||e===`U722.4`)return t?iv(t.replace(`-`,``),r===`Blå`?`Blå`:`Burgunder`,.07):{w:.3,h:.3,draw:(e,t,n)=>{p0(e,t,n,e0,r0,t*.03,t*.08);let r=c0(`520`);if(r&&i0){let i=r[2]*.16;e.drawImage(i0,r[0]+i,r[1]+i,r[2]-2*i,r[3]-2*i,t*.14,n*.14,t*.72,n*.72)}}};if(c===725)return t?iv(t,r||`Gul`,.2*a,{spread:!0,h:o}):null;if(c===711)return t?function(e,t,n){let r=100*1.12,i=e=>e.reduce((e,t)=>e+t.w,0)+34*(e.length-1),a=e.split(`
`).map(e=>{let[t,n,r]=e.split(`	`),i=+n,a=nv(r.replace(/([^\s@¤$|\d])\s+(?=[A-ZÆØÅ][a-zæøå]{3})/g,`$1 `),100,2);return{col:rv[t]??rv.Gul,d:i,pil:a.pil||(i===0?34:i===2?32:33),rows:a.rows}}).filter(e=>e.rows.length);if(!a.length)return null;let o=Math.max(...a.map(e=>e.rows.length>1||e.rows[0].length<3?Math.max(...e.rows.map(i)):Math.max(i(e.rows[0].slice(0,-1)),e.rows[0].at(-1).w)));for(let e of a)e.rows.length===1&&e.rows[0].length>2&&i(e.rows[0])>o*1.2&&(e.rows=[e.rows[0].slice(0,-1),e.rows[0].slice(-1)]);let s=Math.max(...a.map(e=>Math.max(...e.rows.map(i))))+r+34+92,c=a.map(e=>e.rows.length*100+(e.rows.length-1)*100*.28+64),l=c.reduce((e,t)=>e+t,0),u=t/100,d=n?n/(l*u):1;return{w:s*u*d,h:l*u*d,draw:(e,t,n)=>{e.save(),e.scale(t/s,n/l);let o=0;a.forEach((t,n)=>{let[a,l]=t.col,u=t.d===4,d=Math.max(...t.rows.map(i));e.save(),e.translate(0,o),p0(e,s,c[n],a,l,5,13),e.restore(),m0(e,t.pil,u?s-46-r:46,o+(c[n]-r)/2,r,l),t.rows.forEach((t,n)=>{let i=u?s-46-r-34-d:192,a=o+32+n*100*1.28;for(let n of t)n.draw(e,i,a+(100-n.h)/2,l),i+=n.w+34}),o+=c[n]}),e.restore()}}}(t.includes(`	`)?t:`${r}	0	${t}`,.155*a,o):null;if(c===713)return t?iv(t,r||`Gul`,.155*a,{point:/\.V/.test(e)?-1:1,h:o}):null;if(c===703){let e=[...t.replaceAll(`$`,`¤`).matchAll(/@(723\.\d+)@?\s*¤?\s*(E?\d+)\s*¤?\s*@?\s*([A-ZÆØÅ][a-zæøå]+)?/g)].map(e=>[e[1],e[2],e[3]??``]);return{w:2.3,h:2,draw:(t,n,r)=>{p0(t,n,r,h1,n0,n*.012,n*.03),t.strokeStyle=n0,t.lineWidth=n*.035,t.beginPath(),t.arc(n/2,r*.6,n*.1,0,7),t.stroke();let i=n*.072,a=(e,a)=>{t.beginPath(),t.moveTo(n/2+e*n*.1,r*.6+a*n*.1),t.lineTo(n/2+e*n*.24,r*.6+a*n*.22),t.stroke(),m0(t,a<0?34:e<0?30:e>0?31:34,n/2+e*n*.27-i*.5,r*.6+a*n*.26-i*.5,a>0?.01:i,n0)};a(-1,0),a(1,0),a(0,-1),a(0,1);let o=[[n*.06,r*.74],[n*.5,r*.06],[n*.7,r*.74],[n*.56,r*.22]];e.slice(0,4).forEach(([e,n,r],a)=>{h0(e,n,i).draw(t,o[a][0],o[a][1],n0),r&&ev(r,i*.8).draw(t,o[a][0],o[a][1]+i*1.35,n0)})}}}if(c<760)return t?iv(t,r||`Gul`,(c===705||c===715||e===`701.2`||c===731?.22:.15)*(i===`L`?1.2:1),{h:o&&o>.3?o:void 0}):null;if(c<900){if(c===822)return{w:.5,h:.5,draw:(t,n,r)=>{p0(t,n,r,r0,n0,n*.02,n*.04),t.fillStyle=n0;let i=e.split(`.`)[1];t.fillRect(n*.42,r*.45,n*.16,r*.43),i===`2`||i===`3`?t.fillRect(n*.42,r*.42,n*.46,r*.16):t.fillRect(n*.12,r*.42,n*.46,r*.16),t.fillRect(n*.47,r*.12,n*.06,r*.4)}};let n=t?null:av(e,.6);if(n)return n;let r=t||uv[e];return r?/@372@/.test(r)?ov(r.replace(/@372@/,``),.6,o):ov(r,.6,o):null}return c===902?cv(3,2.4,.6,e.endsWith(`V`)?-1:1):c===904?cv(1,(o??.6)*.95,o??.6,e.endsWith(`V`)?-1:1):c===906?lv((o??1)*.32,o??1,e.endsWith(`VH`)?0:e.endsWith(`V`)?1:-1):c===912?cv(1,1,1,1):null}function fv(e){let t=parseInt(e.replace(/^U/,``),10);return t===904||t===902?.95:t===906?.35:t===912?1:t===729?2.15:t===705||t===715||t===703||e===`701.2`?2.1:t>=700&&t<760?1.55:1.95}var pv=e=>`rgb(${e>>16&255},${e>>8&255},${e&255})`,$=(e,t,n,r,i,a=0,o=`700 1px Overpass, "Liberation Sans", sans-serif`)=>{e.save(),e.font=o.replace(`1px`,`100px`);let s=i/71,c=e.measureText(t).width*s;e.translate(n,r),e.scale(s*(a?a/c:1),s),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillText(t,0,0),e.restore()},mv=(e,t,n,r)=>{e.save(),e.translate(t,n),e.scale(r,r),e.lineJoin=`round`,e.beginPath(),e.moveTo(-.4,.92),e.lineTo(-.46,.62),e.quadraticCurveTo(-.95,.5,-1,.02);for(let t=0;t<7;t++){let n=Math.PI*(1-(t+.5)/7),r=Math.PI*(1-(t+1)/7);e.quadraticCurveTo(Math.cos(n)*1.13,.02-Math.sin(n)*1.08,Math.cos(r),.02-Math.sin(r)*.94)}e.quadraticCurveTo(.95,.5,.46,.62),e.lineTo(.4,.92),e.closePath(),e.fillStyle=`#fbce07`,e.fill(),e.strokeStyle=`#dd1d21`,e.lineWidth=.14,e.stroke(),e.lineWidth=.075;for(let t=1;t<7;t++){let n=Math.PI*(1-t/7);e.beginPath(),e.moveTo(Math.cos(n)*.26,.6-Math.sin(n)*.12),e.lineTo(Math.cos(n)*.9,.02-Math.sin(n)*.84),e.stroke()}e.restore()},hv=(e,t,n,r)=>{e.save(),e.translate(t,n),e.scale(r,r),e.fillStyle=`#e8ecf0`,e.beginPath(),e.ellipse(0,0,1,.42,0,0,7),e.fill(),e.fillStyle=`#173f8a`,e.beginPath(),e.ellipse(0,0,.95,.37,0,0,7),e.fill(),e.fillStyle=`#f4f6f8`,e.font=`italic 700 .5px "Liberation Serif", Georgia, serif`,e.textAlign=`center`,e.fillText(`Ford`,0,.16),e.restore()},gv=(e,t,n,r,i,a,o)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,r),s.addColorStop(1,i),e.fillStyle=s,e.fillRect(0,0,t,n),e.fillStyle=a;for(let r=0;r<70;r++){let i=r*.618%1*t,a=n*(.45+.55*(r*.377%1)),o=.02+.05*(r*.273%1);e.beginPath(),e.arc(i,a,o,0,7),e.fill()}e.fillStyle=`#ffffff`,o&&$(e,o,t*.5-o.length*.075,.38,.2,t*.9)},_v=(e,t,n,r)=>{let i=`"Liberation Sans", sans-serif`;e.fillStyle=`#eef0ef`,e.fillRect(0,0,t,r);let a=e.createLinearGradient(0,r,0,n);a.addColorStop(0,`#c3c1ba`),a.addColorStop(1,`#a9a7a0`),e.fillStyle=a,e.fillRect(0,r,t,n-r),e.strokeStyle=`#8b938c`,e.lineWidth=.022;for(let[n,r]of[[0,.13],[-.085,.27],[.085,.27]])e.beginPath(),e.arc(t/2+n,r,.08,0,7),e.stroke();e.fillStyle=`#77837b`,$(e,`MYSEN`,t*.14,.53,.15,.68,`300 1px Overpass, `+i),e.fillStyle=`#909a62`,$(e,`SENTER`,t*.14+.72,.53,.15,.82,`300 1px Overpass, `+i)},ey=(e,t,n)=>{e.fillStyle=`#4a5663`,$(e,`vitus`,t*.16,n,.2,.56,`700 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#86ad42`,$(e,`apotek`,t*.16+.58,n,.2,.78,`600 1px Overpass, "Liberation Sans", sans-serif`),e.fillRect(t*.16+1.4,n-.17,.09,.025),e.fillRect(t*.16+1.4325,n-.2025,.025,.09)},ty={"Extra, tavle":(e,t,n)=>{e.fillStyle=`#f4d58c`,$(e,`EXTRA`,t*.09,n*.23,.285,t*.82,`800 1px Overpass, "Liberation Sans", sans-serif`),$(e,`7-23 (23)`,t*.13,n*.555,.3,t*.8,`700 1px "Barlow Condensed", Overpass, "Liberation Sans", sans-serif`)},"Vitus apotek":(e,t,n)=>{e.fillStyle=`#23303c`,$(e,`vitus`,t*.22,n*.45,.3,t*.46,`700 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#5aa53c`,$(e,`apotek`,t*.13,n*.8,.3,t*.64,`600 1px Overpass, "Liberation Sans", sans-serif`),e.fillRect(t*.8,n*.57,.12,.035),e.fillRect(t*.8+.0425,n*.57-.0425,.035,.12)},ornament:(e,t,n)=>{e.strokeStyle=`#e4e1d6`,e.lineWidth=.028,e.lineCap=`round`;let r=t/2,i=n*.5,a=(t,n,a,o,s)=>{e.beginPath(),e.ellipse(r+t,i+n,o,o*s,a,0,7),e.stroke()};for(let t of[-1,1])e.lineWidth=.05,e.beginPath(),e.moveTo(r,i+.3),e.lineTo(r+t*.22,i-.12),e.stroke(),e.lineWidth=.028,e.beginPath(),e.moveTo(r,i+.3),e.bezierCurveTo(r+t*.2,i-.05,r+t*.3,i-.3,r+t*.5,i-.22),e.stroke(),a(t*.16,-.4,t*-1.15,.16,.42),a(t*.42,-.2,t*-.35,.15,.5),a(t*.4,.08,t*.25,.17,.42),a(t*.2,.44,t*.75,.2,.42);a(0,-.46,Math.PI/2,.17,.42)},"BilXtra, tavle":(e,t,n)=>{let r=`italic 800 1px Overpass, "Liberation Sans", sans-serif`;e.fillStyle=`#29364f`,$(e,`Bil`,t*.06,n*.465,.27,t*.29,r),$(e,`tra`,t*.6,n*.465,.27,t*.33,r),e.fillStyle=`#d5493f`,$(e,`X`,t*.35,n*.485,.36,t*.25,r),e.fillStyle=`#4a5a78`,$(e,`HVIS BILEN FIKK VELGE`,t*.12,n*.69,.095,t*.8,`italic 700 1px Overpass, "Liberation Sans", sans-serif`)},"BilXtra, butikk og verksted":(e,t,n)=>{e.strokeStyle=`rgba(120,170,190,.28)`;for(let[t,n,r]of[[.6,1.55,.5],[5.35,1.35,.62],[1.5,.3,.42],[4.1,1.9,.4],[3.1,1,.5],[5.7,.3,.4]])for(let i of[1,.72,.4])e.lineWidth=.07*i,e.beginPath(),e.arc(t,n,r*i,0,7),e.stroke();let r=`italic 800 1px Overpass, "Liberation Sans", sans-serif`,i=`600 1px Overpass, "Liberation Sans", sans-serif`,a=(t,n,i)=>{e.fillStyle=r0,$(e,`Bil`,t,n,i,i*1.5,r),$(e,`tra`,t+i*2.15,n,i,i*1.75,r),e.fillStyle=`#d8232c`,$(e,`X`,t+i*1.22,n+i*.06,i*1.32,i*1.1,r)};a(.22,.42,.34),a(.75,1.66,.56),e.fillStyle=r0,$(e,`BILTEKNIKK MYSEN AS`,2.55,.4,.27,t-2.75,`800 1px Overpass, "Liberation Sans", sans-serif`),$(e,`Service, AC-service, EU-kontroll, diagnose`,.35,.73,.2,t-.7,i),$(e,`Mekanisk arbeid, forstillingskontroll`,.75,.98,.2,t-1.4,i),$(e,`BUTIKK - VERKSTED`,1.35,n-.14,.19,2.6,`800 1px Overpass, "Liberation Sans", sans-serif`)},"Velkommen, Mysen senter":(e,t,n)=>{e.fillStyle=r0,$(e,`Velkommen`,t*.3,n*.7,.5,t*.42,`italic 700 1px Georgia, "Liberation Serif", serif`),e.fillStyle=`#c4dc7a`;for(let r=0;r<12;r++){let i=.1+.042*r;e.fillRect(t*.73+r*.115,n-.06-i,.06,i)}e.strokeStyle=`#eef3e4`,e.lineWidth=.05,e.strokeRect(.025,.025,t-.05,n-.05)},"Mysen senter, øst":(e,t,n)=>{_v(e,t,n,4.5),e.fillStyle=`#2a2a20`,e.beginPath(),e.ellipse(t/2,1.13,.55,.27,0,0,7),e.fill(),e.fillStyle=`#e6c93f`,$(e,`nille`,t/2-.42,1.27,.38,.84,`800 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#5b5f60`,$(e,`Go’`,.42,1.86,.23,.34,`italic 600 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#dfe3e2`,e.fillRect(.85,1.66,.8,.26),e.fillStyle=`#55595b`,$(e,`MYSEN`,1.2,2.16,.11,.46),e.fillStyle=`#93d3c3`,e.fillRect(0,2.3,t,.7),e.fillStyle=`#1c2322`,f0(e,.48,2.4,t-.96,.5,.13),e.fill(),e.fillStyle=r0,$(e,`Normal`,.6,2.75,.29,t-1.2,`600 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#f3b13a`,e.beginPath(),e.arc(.42,3.4,.21,0,7),e.fill(),e.fillStyle=`#d2232b`,$(e,`X`,.24,3.6,.42,.34,`800 1px Overpass, "Liberation Sans", sans-serif`),$(e,`EXTRA`,.74,3.52,.25,1.02,`800 1px Overpass, "Liberation Sans", sans-serif`),ey(e,t,4.23),e.fillStyle=`rgba(120,124,124,.35)`;for(let n of[.76,1.52,2.3,3,3.72,4.5])e.fillRect(0,n,t,.014)},"Mysen senter, vest":(e,t,n)=>{_v(e,t,n,5.42),e.fillStyle=`#6a7076`,$(e,`2 FRISØRER`,t*.15,1.14,.19,t*.7,`300 1px Overpass, "Liberation Sans", sans-serif`),e.fillRect(t*.28,1.28,t*.44,.014),e.fillStyle=`#1f2125`,e.fillRect(t*.16,1.72,.15,.31),$(e,`fagmøbler`,t*.16+.2,1.99,.22,t*.56,`700 1px Overpass, "Liberation Sans", sans-serif`),ey(e,t,2.7),e.fillStyle=`#50545a`,$(e,`FRØKEN`,t*.12,3.5,.12,.66),$(e,`FYSEN`,t*.12+1,3.5,.12,.58),e.beginPath(),e.arc(t*.12+.83,3.28,.035,0,7),e.fill(),e.fillRect(t*.12+.81,3.3,.045,.24);for(let[n,r]of[[4.05,`#dd8348`],[4.77,`#1f242b`]])e.fillStyle=r,e.fillRect(t*.2,n,t*.6,.34),e.fillStyle=r0,$(e,`INNOVI`,t*.2+.09,n+.26,.2,t*.6-.18);e.fillStyle=`#80858a`,$(e,`Gaver & Premier`,t*.22,5.27,.1,t*.56,`600 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`rgba(120,124,124,.35)`;for(let n of[.76,1.44,2.24,3.02,3.8,4.6])e.fillRect(0,n,t,.014)},"Shell, skjell":(e,t,n)=>mv(e,t/2,n*.5,t*.44),"Shell, navn":(e,t,n)=>{e.fillStyle=`#d8301c`,$(e,`Shell`,t*.08,n*.84,n*.92,t*.84,`800 1px "Barlow Condensed", Overpass, "Liberation Sans", sans-serif`)},"Shell, priser":(e,t)=>{mv(e,t/2,.92,.6);for(let[n,r]of[[2.05,`12.99`],[2.75,`12.19`]])e.fillStyle=`#c9ccce`,e.fillRect(.12,n,.34,.5),e.fillStyle=`#22201e`,e.fillRect(.52,n,t-.64,.55),e.fillStyle=`#ff9a2e`,$(e,r,.58,n+.46,.5,t-.76,`700 1px "Barlow Condensed", sans-serif`);e.fillStyle=`#d8281c`,e.fillRect(0,4.55,t,.25)},"plakat, blomstereng 1":(e,t,n)=>gv(e,t,n,`#b9cfe0`,`#a9b544`,`#e6d24e`,`AKUPUNKTUR`),"plakat, blomstereng 2":(e,t,n)=>gv(e,t,n,`#cdbfa6`,`#8d7f66`,`#b7ada0`,``),"plakat, blomstereng 3":(e,t,n)=>gv(e,t,n,`#c6d6d0`,`#8fa653`,`#dfe6c0`,`HOMEOPATI`),"Det Lille Vertshus, pil":(e,t,n)=>{e.fillStyle=`#2a3f8e`,e.beginPath();for(let[r,i]of[[.05,.3],[t-1.15,.3],[t-1.15,.04],[t-.05,n/2],[t-1.15,n-.04],[t-1.15,n-.3],[.05,n-.3]])e.lineTo(r,i);e.closePath(),e.fill(),e.fillStyle=`#f1f1f4`,$(e,`Det Lille Vertshus`,.18,.74,.4,t-1.5,`italic 500 1px Georgia, "Liberation Serif", serif`),$(e,`God mat og alle rettigheter`,.2,1.08,.24,t-1.6),$(e,`30 m rundt hjørnet`,.2,1.36,.24,t-1.6)},"Ford, søyle":(e,t,n)=>{e.fillStyle=`#c3c7ca`;for(let r of[n*.22,n*.45,n*.69])e.fillRect(0,r,t,.035);hv(e,t/2,n*.1,t*.4),e.fillStyle=`#5a6068`,$(e,`Bergerkrysset`,.1,n*.29,.27,t-.2),$(e,`Auto`,t*.36,n*.34,.27,t*.4),$(e,`Transit Senter`,.1,n*.54,.27,t-.2),e.fillStyle=`#2f57a5`,e.fillRect(0,n*.93,t,n*.07)},"Ford, skilt":(e,t,n)=>hv(e,t/2,n/2,t*.44),"Spar, logo":(e,t,n)=>{let r=n*.05,i=n-2*r,a=i*.44,o=t-r-i/2,s=n/2;e.fillStyle=`#c8391f`,e.fillRect(r,r,t-i-2*r,i),e.fillStyle=r0,$(e,`SPAR`,(t-i)*.27,n*.5+n*.235,n*.47,(t-i)*.66,`700 1px Overpass, "Liberation Sans", sans-serif`),e.fillStyle=`#0b5a3c`,e.beginPath(),e.arc(o,s,a,0,7),e.arc(o,s,a*.84,0,7,!0),e.fill(`evenodd`),e.beginPath(),e.moveTo(o,s-a*.72);for(let[t,n]of[[.3,-.12],[.17,-.12],[.5,.42],[.09,.42],[.09,.68],[-.09,.68],[-.09,.42],[-.5,.42],[-.17,-.12],[-.3,-.12]])e.lineTo(o+t*a,s+n*a);e.closePath(),e.fill()},"sagbruk, åpningstider":e=>{e.fillStyle=`#51605f`,$(e,`ÅPNINGSTIDER`,.33,.36,.21,2.62),$(e,`Man.-Fre.: 07.00-16.00`,.33,.69,.165,2.75),$(e,`Torsdag: 07.00-18.00`,.33,.99,.165,2.6),$(e,`Lørdag: Stengt`,.33,1.29,.165,1.8)},"Trømborg sag & høvleri AS":e=>{let t=`#322f61`;e.fillStyle=t,e.fillRect(.51,.07,1.19,1.16),e.lineWidth=.024;for(let n of[!1,!0]){e.save(),e.beginPath(),n||e.rect(0,0,7,2),e.rect(.51,.07,1.19,1.16),e.clip(`evenodd`),e.strokeStyle=n?`#b9bcc9`:t;for(let t=0;t<7;t++){let n=.6-t*.083;e.beginPath();for(let r=0;r<=48;r++){let i=r/24*Math.PI,a=n*(1+.025*Math.sin(i*3+t*.9)+.015*Math.sin(i*5+t*2.1));e.lineTo(.92+Math.cos(i)*a,.86+Math.sin(i)*a*.97)}e.stroke()}e.restore()}e.strokeStyle=e.fillStyle=`#424b5a`,function(e,t,n,r,i){let a=[.52,.59,1.01,1.01,.61,1.03,.65,1.05],o=[.16,.13,.17,.22,.13,.16,.12],s=(...t)=>{e.beginPath(),e.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.stroke()},c=(t,n,r)=>{e.beginPath(),e.moveTo(.1,t),e.lineTo(r,t),e.arc(r,t+n,n,-Math.PI/2,Math.PI/2),e.lineTo(.1,t+2*n),e.stroke()},l=t=>{e.beginPath(),e.arc(t,.5,.415,0,7),e.stroke()},u=()=>s(.095,0,.095,1),d=e=>{u(),c(.095,.21,.29+e),s(.27+e,.52,.5+e,1.03)};e.save(),e.translate(t,n),e.scale(i/(a.reduce((e,t)=>e+t,0)+o.reduce((e,t)=>e+t,0)),r),e.lineWidth=.19,e.lineCap=`butt`,e.lineJoin=`bevel`,[()=>{s(0,.095,.52,.095),s(.26,0,.26,1)},()=>d(0),()=>{l(.505),e.lineWidth=.11,s(.16,1.05,.86,-.05)},()=>s(.1,1,.17,.02,.505,.92,.84,.02,.91,1),()=>{u(),c(.095,.19,.3),c(.475,.215,.3)},()=>l(.515),()=>d(.05),()=>{e.beginPath(),e.arc(.52,.5,.415,-.68,.1,!0),e.stroke(),s(.5,.56,1.03,.56)}].forEach((t,n)=>{e.save(),e.beginPath(),e.rect(-.1,n===2?-.2:0,1.4,n===2?1.4:1),e.clip(),t(),e.restore(),e.translate(a[n]+(o[n]??0),0)}),e.restore()}(e,1.85,.27,.56,4.26),$(e,`sag & høvleri AS`,1.95,1.24,.27,3.3,`300 1px Overpass, "Liberation Sans", sans-serif`)},"Harmonie Finestra":(e,t,n)=>{e.fillStyle=`#d9dbdc`,e.fillRect(0,n-.2,t,.2),e.fillStyle=`#8d939c`;for(let r=.12;r<t-.3;r+=.3)e.fillRect(r,n-.125,.22+.05*Math.sin(r*9),.05);e.fillStyle=`#d5d8e2`,$(e,`HARMONIE`,.12,.68,.19,1.62,`600 1px Overpass, "Liberation Sans", sans-serif`),e.strokeStyle=`#d5d8e2`,e.lineWidth=.035,e.beginPath(),e.moveTo(.62,.33),e.quadraticCurveTo(.78,.2,.92,.31),e.quadraticCurveTo(1.06,.2,1.26,.27),e.stroke(),e.lineWidth=.045,e.strokeStyle=`#e4e8f2`,e.fillStyle=`#7f9bd0`,e.beginPath(),e.moveTo(2.28,.22),e.lineTo(2.68,.1),e.lineTo(2.68,.62),e.lineTo(2.28,.55),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(2.48,.16),e.lineTo(2.48,.58),e.stroke(),e.fillStyle=`#d5d8e2`,$(e,`FINESTRA`,2.08,.8,.12,.86,`700 1px "Liberation Serif", Georgia, serif`)},"sagbruk, plakat":(e,t,n)=>{e.fillStyle=`#7e867c`,e.fillRect(.1,.12,.09,.16);for(let n=0;n<7;n++)e.fillRect(n?.1:.26,.16+n*.115,(t-.35)*(.55+.4*Math.abs(Math.sin(n*2.7))),n?.03:.08);e.fillRect(0,n-.012,t,.012)}},ny=(e,t)=>ty[e]?[t>>16&255,t>>8&255,t&255]:[52,54,56];function ry(e,t,n,r,i){let a=ty[e];return a?{w:t,h:n,draw:(e,i,o)=>{e.save(),e.scale(i/t,o/n),e.fillStyle=pv(r),e.fillRect(0,0,t,n),a(e,t,n),e.restore()}}:{w:t,h:n,draw:(t,n,a)=>{t.fillStyle=pv(r),t.fillRect(0,0,n,a);let o=a*.74;t.font=`700 ${o}px "Barlow Condensed", sans-serif`;let s=t.measureText(e).width;s>n*.92&&(o*=n*.92/s,t.font=`700 ${o}px "Barlow Condensed", sans-serif`),t.fillStyle=pv(i),t.textAlign=`center`,t.textBaseline=`alphabetic`,t.fillText(e,n/2,a/2+o*.345)}}}var iy=2048,ay=4,oy=e=>e+7&-8,sy=e=>e>2.4?.057:e>1.3?.045:.03,cy=[[-1515,-2606,-2112,-2962,22],[-2095,-2968,-2121,-3006,24],[-2121,-3006,-2124,-3064,16],[-2105,-2973,-2160,-2946,20]],ly=Y+`
in vec3 position, uvl; in vec4 nrm; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP, vN, vU; flat out int vK;
void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; vP=p; vN=nrm.xyz; vU=uvl; vK=int(nrm.w*127.+.5); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,uy=Y+n+r+G+`
uniform sampler2DArray tSk; uniform float uLit; in vec3 vP, vN, vU; flat in int vK;
/** Refleksfolie kaster frontlyset tilbake mot føreren. */
#if KUNSTLYS
vec3 retro(vec3 P, vec3 N){ vec3 o=vec3(0.); if(uHeadCol.x<=0.) return o; for(int i=0;i<2;i++){ vec3 r=P-uHeadP[i].xyz; float d2=dot(r,r), d=sqrt(d2); vec3 L=r/d; float z=dot(L,uHeadD[i]); if(z<.3||d2>90000.) continue; vec3 side=normalize(cross(uHeadD[i],uHeadUp)); float x=dot(L,side)/z, y=dot(L,uHeadUp)/z; float cut=-.012+max(0.,x)*.12*step(x,.22)+.026*step(.22,x);
  float I=exp(-x*x*3.2)*smoothstep(cut+.012,cut-.02,y)*exp(-max(0.,-y-.015)*7.5)*1.25+exp(-x*x*1.6)*exp(-abs(y)*7.)*.045+exp(-(x*x*22.+y*y*46.))*uHeadP[i].w*2.4; o+=uHeadCol*I*420./(d2+6.)*260.*exp(-78./max(d,4.))*.16*sat(-dot(N,L)*3.); } return o; }
#else
vec3 retro(vec3 P, vec3 N){ return vec3(0.); }
#endif
void main(){
  vec4 c=texture(tSk,vU); if(c.a<.5) discard; vec3 alb=c.rgb/c.a, N=normalize(vN), r=uCam-vP; float dist=length(r); vec3 V=r/dist; float jit=KORN; vec4 nz=texture(uNoise,(vP.xz+vP.y*vec2(.83,.57))/2.);
  Surf S; S.P=vP; S.V=V; S.N=N; S.rough=.42; S.f0=vec3(.045); S.ao=1.; S.trans=0.; S.wrap=0.; vec3 em=vec3(0.);
  if(vK==1){ alb=vec3(.33,.34,.35)*(.9+.2*nz.x); S.f0=vec3(.22); S.rough=.5; } else if(vK==3){ alb=vec3(.030,.052,.055)*(.9+.2*nz.x); S.rough=.5; } else { alb*=(vK==2?.90:.74)*(.93+.1*nz.x); /* refleksfolie er mørkere enn maling i dagslys */ if(vK==2) em=alb*uLit*.75; else em=alb*retro(vP,N); }
#if SEASON==0
  if(vK!=1&&vK!=3){ float k=smoothstep(.70,.86,nz.y*.55+nz.z*.5)*.5; alb=mix(alb*.86,vec3(.80,.82,.86),k); em*=1.-k*.85; S.rough=mix(S.rough,.8,k); }
#endif
  S.alb=alb; oC=vec4(fog(shade(S,sunShadow(vP,N,jit),jit)+em,vP),1.);
}`,dy=class{e;solid;depth;tex;mat;slots=new Map;rows=[];top=Array(ay).fill(0);jobs=[];secs=new Map;cv=new OffscreenCanvas(1024,768);cx=this.cv.getContext(`2d`,{willReadFrequently:!0});dirty=0;full=!1;uni;winter=!1;T;missing=new Set;constructor(e,t,n,r){this.e=e,this.solid=n,this.depth=r,this.T=t,this.uni={tSk:{value:null}}}async load(){let e=this.e.r.getContext();await o0(),this.tex=new pe(this.e.r,iy,iy,ay,e.SRGB8_ALPHA8,e.RGBA,e.UNSIGNED_BYTE,{mip:!0,clamp:!0,aniso:this.e.q.aniso}),this.tex.bind(),e.texParameteri(this.tex.target,e.TEXTURE_MAX_LEVEL,4),this.uni.tSk.value=this.tex.ext,this.season(0)}season(e){this.winter=e===0;let t=V(ly,uy,{...this.e.G,...this.T,...this.uni},{def:{SEASON:e}}),n=this.mat;this.mat=t;for(let e of this.secs.values())for(let r of e.own)r.material===n&&(r.material=t);n?.dispose()}alloc(e,t){let n=oy(e+6),r=oy(t+6),i=null;for(let e of this.rows)e.h>=r&&e.h<=r*1.3+8&&e.x+n<=iy&&(!i||e.h<i.h)&&(i=e);if(!i){let e=this.top.findIndex(e=>e+r<=iy);if(e<0){for(let e of this.rows)e.h>=r&&e.x+n<=iy&&(!i||e.h<i.h)&&(i=e);if(!i)return null}else i={l:e,y:this.top[e],h:r,x:0},this.top[e]+=r,this.rows.push(i)}let a=i.x;return i.x+=n,[i.l,a,i.y]}slot(e,t){let n=this.slots.get(e);if(n!==void 0)return n;let r=t();if(!r)return this.slots.set(e,null),this.missing.add(e),null;let i=Math.max(r.w,r.h),a=i<=.85?300:i<=1.7?220:150,o=Math.min(1016,Math.max(8,Math.round(r.w*a))),s=Math.min(760,Math.max(8,Math.round(r.h*a))),c=this.alloc(o,s);return c?(n={l:c[0],x:c[1],y:c[2],w:o,h:s,W:r.w,H:r.h},this.slots.set(e,n),this.jobs.push({a:r,s:n}),n):(this.full=!0,null)}add(e,t,n){let r=e.nav,i=[];for(let[t,,n]of e.signs){let e=324,a=NaN;for(let i=0;i<r.x.length;i++){let o=(r.x[i]-t)**2+(r.z[i]-n)**2;o<e&&(e=o,a=r.y[i])}i.push(a)}let a={o:{i:e.i,j:e.j,signs:e.signs,labels:e.labels,road:new Float32Array(i)},root:t,sh:n,own:[]};this.secs.set(`${e.i},${e.j}`,a),this.build(a),this.full&&this.repack()}drop(e,t){this.secs.delete(`${e},${t}`)}repack(){this.full=!1,this.slots.clear(),this.rows=[],this.top.fill(0),this.jobs.length=0;for(let e of this.secs.values()){for(let t of e.own)t.removeFromParent(),t.geometry.dispose();e.own=[],this.build(e)}this.full=!1}build(e){let t=[],n=[],r=[],i=[],a=new fr,o=new fr;a.A=[150,154,156,15],a.B=[m1.STAL,0,0,0],o.B=[m1.STAL,0,0,0];let s=(e,a,o,s,c,l,u,d,f=!1)=>{let p=Math.cos(c),m=Math.sin(c),h=-p,g=t.length/3,_=(e.x+.5)/iy,v=(e.x+e.w-.5)/iy,y=(e.y+.5)/iy,b=(e.y+e.h-.5)/iy;for(let[i,c,g,x]of[[-1,0,_,b],[1,0,v,b],[1,1,v,y],[-1,1,_,y]])t.push(a+m*i*l/2,s+c*u,o+h*i*l/2),n.push(f?_+v-g:g,x,e.l),r.push(p*127,0,m*127,d);i.push(g,g+1,g+2,g,g+2,g+3)},c=(e,t,n,r,i,a,o=7)=>{let s=e.n;for(let s=0;s<=o;s++){let c=s/o*Math.PI*2,l=Math.cos(c),u=Math.sin(c);e.v(t+l*a,r,n+u*a,l,0,u,0,0),e.v(t+l*a,i,n+u*a,l,0,u,0,0)}for(let t=0;t<o;t++){let n=s+t*2;e.t(n,n+1,n+3),e.t(n,n+3,n+2)}let c=e.v(t,i+.004,n,0,1,0,0,0);for(let t=0;t<o;t++){let n=s+t*2+1;e.t(c,n+2,n)}};e.o.signs.forEach(([t,n,r,i],l)=>{let u=function(e){let t=[],n=[],r=e=>{let t=[...e[1].matchAll(/@(3\d|41)@?/g)].map(e=>+e[1])[0]??(/\.V/.test(e[0])?32:/\.H/.test(e[0])?33:34);return t===34?0:t===30||t===32||t===35||t===37?2:4},i=e=>r(e)+(e[6]===`Oransje`?10:0)+ +(e[6]===`Hvit`);for(let r of e){if(!r[1]||!(r[0].startsWith(`711`)||/^U72[12]\.[123]$/.test(r[0])&&/@3[234]@/.test(r[1]))){t.push(r);continue}let e=n.find(e=>Math.cos((e[0][2]-r[2])/1e3)>.8);e?e.push(r):n.push([r])}for(let e of n)e.every(e=>e[0][0]===`U`)||e.sort((e,t)=>i(e)-i(t)),t.push([`711`,e.map(e=>`${e[6]}	${r(e)}	${e[1]}`).join(`
`),e[0][2],e[0][3],0,e.every(e=>e[5]>300)?e.reduce((e,t)=>e+t[5],0):0,`Gul`,e.some(e=>e[7]===`L`)?`L`:e.some(e=>e[7]!==`S`)?`M`:`S`]);return t}(i).map(e=>({p:e,a:e[2]/1e3,s:this.slot(JSON.stringify([e[0],e[1],e[5],e[6],e[7]]),()=>dv(e))})).filter(e=>e.s);if(!u.length)return;let d=((e,t)=>cy.some(([n,r,i,a,o])=>{let s=i-n,c=a-r,l=Math.min(1,Math.max(0,((e-n)*s+(t-r)*c)/(s*s+c*c)));return Math.hypot(e-n-l*s,t-r-l*c)<o}))(e.o.i*1024-12288+t,e.o.j*1024-12288+r),f=e.o.road[l],p=isFinite(f)?Math.max(n,Math.min(f-.08,n+1.6)):n,m=[];for(let e of u){let t=m.find(t=>Math.cos(t.a-e.a)>.8);t?t.q.push(e):m.push({a:e.a,q:[e]})}let h=0,g=0,_=0,v=[];m.sort((e,t)=>Math.max(...t.q.map(e=>e.s.W))-Math.max(...e.q.map(e=>e.s.W)));for(let e of m){let n=fv(e.q[e.q.length-1].p[0]);for(let t of v)Math.cos(t.a-e.a)>-.9&&(n=Math.max(n,t.y1+.05));let i=n,a=Math.max(...e.q.map(e=>e.s.W));a>g&&(g=a,_=e.a);for(let i=e.q.length-1;i>=0;i--){let{p:a,s:c}=e.q[i];n=Math.max(n,i===e.q.length-1?n:Math.min(fv(a[0]),n+.4));let l=sy(g)+.014,u=Math.cos(e.a),f=Math.sin(e.a),m=t+u*l,_=r+f*l,v=p+n;s(c,m,_,v,e.a,c.W,c.H,0),a[3]?s(c,t-u*l,r-f*l,v,e.a+Math.PI,c.W,c.H,0):s(c,m-u*.004,_-f*.004,v,e.a+Math.PI,c.W,c.H,d&&a[0]===`711`?3:1,!0);{let e=f*c.W/2,t=-u*c.W/2,n=o.n;o.v(m-e,v,_-t,u,0,f,0,0),o.v(m+e,v,_+t,u,0,f,0,0),o.v(m+e,v+c.H,_+t,u,0,f,0,0),o.v(m-e,v+c.H,_-t,u,0,f,0,0),o.q(n,n+1,n+2,n+3)}n+=c.H+.03,h=Math.max(h,n)}v.push({a:e.a,y0:i,y1:n})}a.A=d?[54,68,76,15]:[150,154,156,15],a.B=d?[m1.FARGE,0,110,0]:[m1.STAL,0,0,0];let y=g>1.9,b=sy(g),x=y?g*.3:0,S=Math.sin(_),C=-Math.cos(_);for(let e of y?[-1,1]:[0])for(let i of[a,o])c(i,t+S*x*e,r+C*x*e,n-.6,p+h-.06,b)}),a.A=[150,154,156,15],a.B=[m1.STAL,0,0,0];for(let[t,n,r,i,o,c,l,u,d]of e.o.labels){let e=this.slot(`L${l}|${o.toFixed(1)}|${c.toFixed(2)}|${u}|${d}`,()=>ry(l,o,c,u,d));if(!e)continue;let f=Math.cos(i),p=Math.sin(i);s(e,t+f*.05,r+p*.05,n-c/2,i,o,c,2);let m=a,h=m.A;m.A=[...ny(l,u),15];let g=o/2+.03,_=c/2+.03,v=p,y=-f,b=(e,i,a,o)=>m.v(t+v*e*g+f*a,n+i*_,r+y*e*g+p*a,...o,0,0);for(let[e,t,n]of[[[-1,1],[1,1],[0,1,0]],[[1,-1],[-1,-1],[0,-1,0]],[[1,1],[1,-1],[v,0,y]],[[-1,-1],[-1,1],[-v,0,-y]]])m.q(b(e[0],e[1],.045,n),b(t[0],t[1],.045,n),b(t[0],t[1],-.14,n),b(e[0],e[1],-.14,n));m.A=h}if(i.length){let a=new nr;a.setAttribute(`position`,new X(new Float32Array(t),3)),a.setAttribute(`uvl`,new X(new Float32Array(n),3)),a.setAttribute(`nrm`,new X(new Int8Array(r),4,!0)),a.setIndex(i),a.computeBoundingSphere();let o=new B(a,this.mat);o.renderOrder=1,e.root.add(o),e.own.push(o)}let l=a.done();if(l){let t=new B(e_(l),this.solid());t.renderOrder=1,e.root.add(t),e.own.push(t)}let u=o.done();if(u){let t=new B(e_(u),this.depth);e.sh.add(t),e.own.push(t)}}update(e=2.5){let t=performance.now(),n=0;for(;this.jobs.length&&performance.now()-t<e;){let{a:e,s:t}=this.jobs.shift(),r=this.cx;r.save(),r.clearRect(0,0,t.w,t.h),e.draw(r,t.w,t.h),r.restore(),this.tex.sub(t.l,t.x,t.y,t.w,t.h,new Uint8Array(r.getImageData(0,0,t.w,t.h).data.buffer)),n++}n&&this.dirty++,this.dirty&&(!this.jobs.length||this.dirty>24)&&(this.tex.mips(),this.dirty=0)}get idle(){return!this.jobs.length}get stat(){return{plater:this.slots.size,mangler:[...this.missing].slice(0,40),fylt:this.top.map(e=>+(e/iy).toFixed(2))}}},fy=1024,py=fy/2,my=()=>{let e=new cn;return e.setAttribute(`position`,new X(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),W(e)},hy=`precision highp float; in vec3 position; in vec4 iA; in vec2 iB; uniform vec4 uC; out vec2 vO; flat out vec4 vL; flat out vec2 vB; void main(){ float R=iA.z*4.6; vec2 q=position.xy*R; vO=-q; vL=iA; vB=vec2(iB.x-uC.w,iB.y); gl_Position=vec4((iA.xy+q-uC.xy)*uC.z,0.,1.); }`,gy=`precision highp float; in vec2 vO; flat in vec4 vL; flat in vec2 vB; uniform float uDel; layout(location=0) out vec4 o; void main(){ float h=vL.z, r2=dot(vO,vO), D2=r2+h*h, ct=h/sqrt(D2), c=cos(vL.w), s=sin(vL.w); float al=dot(vO,vec2(-s,c)), ac=-dot(vO,vec2(c,s)); float I=smoothstep(.15,.52,ct)*(1.+1.5*al*al/D2)*(ac>0.?1.:mix(1.,.38,clamp(-ac/h,0.,1.)))*h*h/D2; if(I<.0006) discard; o=uDel<.5?vec4(vO*I,I,vB.y*I):vec4(vB.x*I,0.,0.,1.); }`,_y=Y+`in vec3 position; in vec4 iA; in vec2 iB; uniform mat4 viewMatrix, projectionMatrix; uniform float uLampOn, uHalo; uniform vec4 uC; out vec2 vQ; flat out vec4 vC;
void main(){ vec3 p=vec3(iA.x-uO.x,iB.x+.02,iA.y-uO.y), r=p-uCam; float d=length(r); vec3 V=r/d; float f=projectionMatrix[1][1]*uRes.y*.5, base=.17, s=max(base,1.25*d/f); float dn=-V.y; float cone=mix(.10,1.,smoothstep(-.10,.16,-dn+.10))*mix(1.,.5,smoothstep(.35,.9,-dn)); vec3 c=mix(vec3(1.,.50,.17),vec3(.86,.93,1.),iB.y);
  float k=uFog.y, y0=uCam.y-uFog.z, dy=r.y*k, I=exp(-max(y0,-60.)*k)*(abs(dy)>.001?(1.-exp(-dy))/dy:1.), T=exp(-uFog.x*d*I*1.6); float halo=uC.x; vec3 e=c*uLampOn*cone*T*(base*base)/(s*s)*60.; if(halo>.5){ s=1.3+d*.012; e=c*uLampOn*uHalo*T*.10*smoothstep(4.,16.,d); } vC=vec4(e,halo); vQ=position.xy; if(d>4200.||uLampOn<.02||(halo>.5&&(d>900.||uHalo<.01))){ gl_Position=vec4(2.,2.,2.,1.); return; }
  p-=V*min(.5,d*.2); vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s*2.2; gl_Position=projectionMatrix*v; }`,e2=Y+G+`in vec2 vQ; flat in vec4 vC; void main(){ float r=dot(vQ,vQ); if(r>1.) discard; float g=vC.w>.5?(1.-sqrt(r)):exp(-r*5.5); g=vC.w>.5?g*g*g:g-.004; oC=vec4(vC.rgb*max(g,0.),1.); }`,t2=Y+`in vec3 position; in vec4 iA, iB; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out float vS; flat out vec2 vH; out vec3 vP;
void main(){ vec4 a=viewMatrix*modelMatrix*vec4(iA.xyz,1.), b=viewMatrix*modelMatrix*vec4(iB.xyz,1.); float n=-.5; if(a.z>n&&b.z>n){ gl_Position=vec4(2.,2.,2.,1.); return; } if(a.z>n) a=mix(a,b,(n-a.z)/(b.z-a.z)); if(b.z>n) b=mix(b,a,(n-b.z)/(a.z-b.z));
  vec4 p=projectionMatrix*a, q=projectionMatrix*b; vec2 R=uRes*.5, d=q.xy/q.w*R-p.xy/p.w*R; d/=max(length(d),1e-3); vec4 c=position.x<0.?p:q; vec4 v=position.x<0.?a:b; float w=iA.w*projectionMatrix[1][1]*R.y/c.w, h=max(w*.5,.5)+.5; vS=position.y*h; vH=vec2(h,min(1.,w)); vP=(position.x<0.?(modelMatrix*vec4(iA.xyz,1.)).xyz:(modelMatrix*vec4(iB.xyz,1.)).xyz); c.xy+=vec2(-d.y,d.x)*position.y*h/R*c.w; gl_Position=c; }`,n2=Y+r+G+`uniform vec3 uWire; in float vS; flat in vec2 vH; in vec3 vP; void main(){ float a=vH.y*sat(vH.x-abs(vS)); if(a<.004) discard; oC=vec4(fog(uWire,vP),a); }`,r2=class{e;rt=new T(fy*2,fy,{type:m,format:te,depthBuffer:!1,minFilter:M,magFilter:M});secs=new Map;dirty=!0;map;mg=my();scene=new nt;cam=new tr;gm;glow;wm;c={x:1e9,z:1e9};ox=1e9;oz=1e9;n=0;halo={value:0};uC={value:new U};uDel={value:0};ekstra=null;constructor(e){this.e=e,this.gm=V(hy,gy,{uC:this.uC,uDel:this.uDel},{depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201}),this.map=new B(this.mg,this.gm),this.map.frustumCulled=!1,this.scene.add(this.map),this.scene.matrixWorldAutoUpdate=!1,this.glow=[0,1].map(t=>{let n=new B(this.mg,V(_y,e2,{...e.G,uC:{value:new U(t)},uHalo:this.halo},{depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201}));return n.frustumCulled=!1,n.renderOrder=6+t,e.blend.add(n),n}),this.wm=V(t2,n2,{...e.G,uWire:{value:new o(.02,.02,.02)}},{depthWrite:!1,transparent:!0,side:2}),e.G.uLampMap.value=this.rt.texture}wire(e){this.wm.uniforms.uWire.value.setRGB(...e)}add(e){let t=e.lamps,n=t.length/6,r=new Float32Array(n*4),i=new Float32Array(n*2);for(let a=0;a<n;a++)r.set([t[a*6]+e.ox,t[a*6+2]+e.oz,t[a*6+3],t[a*6+5]],a*4),i.set([t[a*6+1],t[a*6+4]],a*2);let a=null;if(e.wires.length){let t=my(),n=new b(e.wires,8);t.setAttribute(`iA`,new oe(n,4,0)),t.setAttribute(`iB`,new oe(n,4,4)),t.instanceCount=e.wires.length/8,a=new B(t,this.wm),a.renderOrder=2,a.frustumCulled=!1,this.e.blend.add(a)}this.secs.set(`${e.i},${e.j}`,{a:r,b:i,n,wires:a,ox:e.ox,oz:e.oz}),n&&(this.dirty=!0)}drop(e,t){let n=this.secs.get(`${e},${t}`);n&&(n.wires&&(n.wires.removeFromParent(),n.wires.geometry.dispose()),this.secs.delete(`${e},${t}`),n.n&&(this.dirty=!0))}hjelp(e){let t=null;if(e){let n=!1;for(let t of this.secs.values())for(let r=0;r<t.n;r++)n||=Math.hypot(t.a[r*4]-e.x,t.a[r*4+1]-e.z)<17;n||(t=[e.lx,e.lz,6.4,0,e.y+6.4,.8])}String(t)!==String(this.ekstra)&&(this.ekstra=t,this.dirty=!0)}update(e,t,n){let{e:r}=this;for(let n of this.secs.values())n.wires&&(n.wires.position.set(n.ox-r.ox,0,n.oz-r.oz),n.wires.visible=Math.max(Math.abs(n.ox+512-e),Math.abs(n.oz+512-t))<1500);let i=this.dirty;if(i){let e=this.ekstra,t=+!!e;for(let e of this.secs.values())t+=e.n;let n=new Float32Array(Math.max(1,t)*4),r=new Float32Array(Math.max(1,t)*2),i=0;for(let e of this.secs.values())n.set(e.a,i*4),r.set(e.b,i*2),i+=e.n;e&&(n.set(e.slice(0,4),i*4),r.set(e.slice(4),i*2)),this.n=t;let a=my();a.setAttribute(`iA`,new x(n,4)),a.setAttribute(`iB`,new x(r,2)),a.instanceCount=t;let o=this.mg;this.mg=a,this.map.geometry=a;let s=my();s.setAttribute(`iA`,a.getAttribute(`iA`)),s.setAttribute(`iB`,a.getAttribute(`iB`)),s.instanceCount=i;for(let e of this.glow)e.geometry=s;this.gg?.dispose(),this.gg=s,o.dispose(),this.dirty=!1}for(let e of this.glow)e.visible=r.G.uLampOn.value>.02&&this.n>+!!this.ekstra;if(!(r.G.uLampOn.value<.02)){if(i||Math.abs(e-this.c.x)>64||Math.abs(t-this.c.z)>64){this.c.x=Math.round(e/32)*32,this.c.z=Math.round(t/32)*32;let i=Math.round(n/16)*16;this.uC.value.set(this.c.x,this.c.z,1/py,i);let a=r.r,o=this.rt;if(a.setRenderTarget(o),a.setClearColor(0,0),a.clear(!0,!1,!1),this.n){o.scissorTest=!1;for(let e of[0,1])this.uDel.value=e,o.viewport.set(e*fy,0,fy,fy),a.setRenderTarget(o),a.render(this.scene,this.cam)}o.viewport.set(0,0,fy*2,fy),a.setRenderTarget(null),this.ox=1e9,this.yref=i}(this.ox!==r.ox||this.oz!==r.oz)&&(this.ox=r.ox,this.oz=r.oz,r.G.uLampRect.value.set(this.c.x-py-r.ox,this.c.z-py-r.oz,1/fy,this.yref))}}yref=0;gg},i2=class{e;info;clip;terrain;sky;mood;season=0;tod=`dag`;T={};worker;mesher;tiles;trees;grass;signs;lamps;foto;ground;constructor(e){this.e=e}async load(e,t){let n=this.e,r=n.r;e(.02,`Henter kartet`),this.info=t??await(await fetch(`world/world.json`)).json(),this.worker=new Worker(new URL(new URL(`terrain.worker-Df4sVtIo.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.clip=new tg(r,this.worker),this.worker.postMessage({t:`init`,base:document.baseURI,sectors:this.info.sectors}),this.ground=new cr(this.clip);let i=0,a=()=>e(.05+.4*++i/88,`Laster overflater`),o=e=>Array.from({length:12},(t,n)=>`tex/lov${String(n).padStart(2,`0`)}_${e}.avif`),s=(e,t)=>`tex/g${String(e).padStart(2,`0`)}_${t}.avif`,c=Array.from({length:16},(e,t)=>t),l=(e,t)=>`tex/b${String(e).padStart(2,`0`)}_${t}.avif`,[u,d,f,p,m,h,g,_,v,y,b]=await Promise.all([fn(r,o(`c`),1024,!0,4,a),fn(r,o(`n`),1024,!1,2,a),fn(r,c.map(e=>s(e,`c`)),1024,!0,n.q.aniso,a),fn(r,c.map(e=>s(e,`n`)),1024,!1,n.q.aniso,a),gt(`tex/stoy.png`),fn(r,c.map(e=>l(e,`c`)),512,!0,n.q.aniso,a),fn(r,c.map(e=>l(e,`n`)),512,!1,n.q.aniso,a),gt(`tex/fasade_c.avif`),gt(`tex/fasade_n.avif`),gt(`tex/snovei0.avif`),gt(`tex/snovei1.avif`)]);this.T.tB={value:h.ext},this.T.tBn={value:g.ext},this.T.tFc={value:tt(_,{srgb:!0,aniso:8})},this.T.tFn={value:tt(v,{aniso:4})},this.T.uLit={value:0},this.T.tG={value:f.ext},this.T.tGn={value:p.ext},this.T.uSea=n.G.uSea,this.T.uSnow=n.G.uSnow,n.G.uNoise.value=tt(m,{repeat:!0,aniso:4});for(let[e,t]of[[`tR0`,y],[`tR1`,b]]){let r=tt(t,{aniso:n.q.aniso*2});r.wrapT=dt,this.T[e]={value:r}}this.T.tL={value:u.ext},this.T.tLn={value:d.ext},this.sky=new fh(r,n.G),n.scene.add(this.sky.mesh),this.terrain=new dg(this.clip,n.G,this.T),this.terrain.quality(n.q.r0),n.scene.add(this.terrain.mesh),e(.5,`Bygger landskapet`),this.mesher=new Worker(new URL(new URL(`mesh.worker-Q05rm6kT.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.mesher.postMessage({t:`init`,base:document.baseURI});let x=V(`precision highp float; precision highp int; in vec3 position; in uvec4 b; uniform mat4 modelViewMatrix, projectionMatrix; flat out uint vK; void main(){ vK=b.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`precision highp float; precision highp int; flat in uint vK; layout(location=0) out vec4 o; void main(){ if(vK==5u) discard; o=vec4(1.); }`,{},{side:2});this.foto=new _g(r,n.G,this.T,n.q.aniso),this.tiles=new n_(this.mesher,this.info.sectors,this.mats(0),n.shadowRoot,x,this.foto),n.scene.add(this.tiles.root),this.trees=new l1(n,this.T,this.worker),n.scene.add(this.trees.root),this.terrain.lod=this.trees.lod,n.scene.add(this.terrain.canopy),this.grass=new p1(n.G,this.T,this.clip.uniforms),this.grass.quality(n.q.grass),n.scene.add(this.grass.mesh),this.signs=new dy(n,this.T,()=>this.tiles.mats.solid,x),await Promise.all([this.trees.load(),this.signs.load()]),this.lamps=new r2(n),this.tiles.onSector=(e,t,n)=>{this.trees.add(e),this.signs.add(e,t,n),this.lamps.add(e),this.ground.add(e)},this.tiles.onDrop=(e,t)=>{this.trees.drop(e,t),this.signs.drop(e,t),this.lamps.drop(e,t),this.ground.drop(e,t)}}mats(e){return{road:function(e,t,n){return V(pg,mg,{...e,...t},{def:{SEASON:n},side:2})}(this.e.G,this.T,e),solid:function(e,t,n){return V(r_,i_.replaceAll(`uSeaS`,n===2?`1.`:`0.`),{...e,...t},{def:{SEASON:n},side:2})}(this.e.G,this.T,e)}}async setMood(e,t){let n=!this.mood||e!==this.season||lr(this.mood)!==lr(pr[e][t]);this.season=e,this.tod=t;let r=this.mood=pr[e][t],i=this.e.G;ue.KUNSTLYS=+!!lr(r),await this.sky.set(r),n&&(this.terrain.season(e),await this.trees.setSeason(e),this.grass.season(e),this.signs.season(e),this.tiles.setMaterials(this.mats(e)),this.foto.mood(e)),this.lamps.halo.value=r.fog*400+(r.snowfall??0)*.5;{let e=r.night>.5?.003:.03;this.lamps.wire([e,e,e*1.05])}this.T.uLit.value=r.night>.5?.62:r.night>.1?.25:0,this.tiles.winter!==(e===0)&&this.tiles.reset(e===0),this.ground.winter=e===0,this.ground.wet=r.wet??0,i.uSnow.value=e===0?.14:0,i.uShadowOn.value=+!!r.shadow,i.uSea.value.set(e===1?.3:.8,e===2?.55:0,e===0?.7:0,r.wet??0),i.uLampOn.value=r.lamps,this.e.post.u.uExp.value=r.exp,this.e.post.u.uKey.value=r.key??.2,this.e.post.u.uSat.value=r.sat??1,this.e.post.u.uCon.value=r.con??1,this.e.post.u.uKam.value.set(r.kam??0,r.kamE??1),this.e.post.u.uBloom.value=r.bloom??.045,this.e.post.u.uNight.value=r.night,this.e.post.invalidate(),this.e.shadowDirty=3}update(e,t,n=3){let r=this.e;r.setOrigin(e,t),this.clip.origin(r.ox,r.oz),this.clip.update(e,t,n),this.tiles.update(e,t,r.ox,r.oz,n>9?4:1)}tunnel(e,t,n){let r=this.e.G,i=r.uTnK.value;i.set(0,0,0,1),r.uTnB.value.x=0;let a=1200;for(let[o,s,c,l,u,d,f,p,m,h,g,_,v,y]of this.info.tun??[]){let b=(e-s)*l+(t-c)*u,x=Math.hypot(e-s-l*d/2,t-c-u*d/2)-d/2;if(x>a)continue;a=x;let S=o?5.7:7,C=b/d,w=o?0:this.mood.night>.5?3.2:1.3;r.uTnA.value.set(s-this.e.ox,c-this.e.oz,l,u),r.uTnB.value.set(d,f,S,p),r.uTnC.value.set(g,_,v,y),r.uTnD.value.set(w,+!o,m,h);let T=(t-c)*l-(e-s)*u-C*(1-C)*(p+C*(m+C*h)),E=n-(g+(_-g)*C);if(C<-.3||C>1.3||Math.abs(T)>f||E<-1||E>S)continue;let D=e=>.5*(1-e/Math.hypot(e,S-1)),O=Math.min(1,D(b-v)+D(d-b-y)),k=.5*((b-5)/Math.hypot(b-5,5)+(d-5-b)/Math.hypot(d-5-b,5)),A=w*Math.max(0,k)*.11;i.set(A,A*.72,A*.4,Math.min(1,O*1.25+.01))}}draw(){this.tunnel(this.e.cam.position.x+this.e.ox,this.e.cam.position.z+this.e.oz,this.e.cam.position.y);let{cam:e,ox:t,oz:n}=this.e;this.sky.update(e),this.terrain.update(e,t,n);let r=e.position.x+t,i=e.position.z+n;this.trees.update(e,r,i),this.grass.update(e,t,n,this.clip.height(r,i)),this.signs.update(),this.lamps.update(r,i,e.position.y)}get idle(){return this.clip.idle&&this.tiles.idle&&this.trees.idle&&this.signs.idle}},a2=(e=0,t=0,n=0)=>new H(e,t,n),o2=Math.PI/180,s2=class{e;w;car;view;cam=`kupe`;opt={fov:84,up:0,back:.055,tilt:.5,look:.5,shake:.5};gx=0;gy=0;orbit={az:2.5,el:.16,d:6.5,tx:0,ty:.62,tz:1.4,fov:34};yaw=0;roll=0;pitch=0;bump=0;bv=0;jy=0;jd=6;jp=a2();jset=!1;ju=1;r=new ur;constructor(e){this.e=new lh(e),this.w=new i2(this.e),this.view=new nm(this.e)}async load(e,t){await this.w.load(e,t),this.view.T={...this.w.clip.uniforms,...this.w.sky.uniforms}}async use(e,t,n){await this.view.load(e,t,n);let r=this.car;this.car=new mm(e,this.w.ground),r&&(this.car.auto=r.auto,this.car.assist=r.assist,this.car.help=r.help),this.car.trunks=(e,t,n,r)=>this.w.trees.trunks(e,t,n,r),this.car.tyre=t===0?1.3:1,this.view.show(this.cam===`kupe`)}setCam(e){this.cam=e,this.jset=!1,this.view.ready&&this.view.show(e===`kupe`),this.e.post.invalidate()}sikt(e,t){let{e:n,w:r}=this,i=e.x+n.ox,a=e.z+n.oz,o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=1,u=0,d=0,f=(e,t,n,r)=>{if(Math.abs(t)<1e-6){(e<n||e>r)&&(u=1e9);return}let i=(n-e)/t,a=(r-e)/t;u=Math.max(u,Math.min(i,a)),d=Math.min(d,Math.max(i,a))};for(let t=0;t<3;t++)r.ground.boxes(i+o*t/2,a+c*t/2,(t,n,r)=>{let p=i-t.x-n,m=a-t.z-r;for(let n=0;n<2;n++){let r=n?.02:.3;if(u=-1e9,d=1e9,f(p*t.ux+m*t.uz,o*t.ux+c*t.uz,-t.hu-r,t.hu+r),f(m*t.ux-p*t.uz,c*t.ux-o*t.uz,-t.hv-r,t.hv+r),f(e.y,s,t.y0-r,t.y1+r),u>=d||d<=0)return;if(u>0){l=Math.min(l,u);return}}});return l}bakke(e,t){let{w:n,car:r}=this,i=r.y-r.s.h,a=n.clip.height(e,t);if(a>i-50&&a<i+2)return a;let o=n.ground.gulv(e,t,i,this.r);return isFinite(o)?o:n.clip.height(r.x,r.z)>i+2?i:a}rund(e,t,n,r){let i=this.car.heading+e;return r.clone().add(a2(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)).multiplyScalar(n))}side(){let{e,car:t}=this,n=a2(t.x-e.ox,t.y+.3,t.z-e.oz),r=[];this.w.trees.trunks(t.x,t.z,11,(t,n,i,a)=>{a>.05&&r.push(t-e.ox,n-e.oz)});let i=-.66,a=-1;for(let e of[-.66,.66,-2.45,2.45]){let t=1;for(let i of[-.3,0,.3]){let a=this.rund(e+i,.12,6.9,n);t=Math.min(t,this.sikt(n,a));for(let e=0;e<r.length;e+=2){let i=r[e]-n.x,o=r[e+1]-n.z,s=a.x-n.x,c=a.z-n.z,l=Math.max(0,Math.min(1,(i*s+o*c)/(s*s+c*c))),u=Math.hypot(i-s*l,o-c*l);l>.15&&u<(l>.7?1.1:.35)&&(t=Math.min(t,.6))}}t<.97&&Math.abs(e)<1&&(t+=.15),t>a+.02&&(a=t,i=e)}return i}stot(e){this.bv+=Math.min(.9,e/9e3)*this.opt.shake*2*(Math.random()<.5?-1:1)}aim(e){let{e:t,car:n,view:r}=this,i=r.world,a=this.opt,o=t.cam.aspect,s=Math.max(1,o/(16/9)),c=e=>2*Math.atan(Math.tan(e*o2/2)/(16/9)/s**.28)/o2,l=1-Math.exp(-e*7),u=new ft().extractRotation(i),d=a2(0,0,-1).applyMatrix4(u),f=Math.hypot(n.vx,n.vz),p=f>3?n.beta:0,m=.35;if(this.cam===`kupe`||this.cam===`panser`){let o=Math.max(-.6,Math.min(.6,p*.75+n.steer*.22*Math.min(1,f/12)))*a.look;this.yaw+=(o-this.yaw)*(1-Math.exp(-e*4));let s=Math.asin(Math.max(-1,Math.min(1,u.elements[1]))),m=Math.asin(Math.max(-1,Math.min(1,d.y)));this.roll+=(-s*(1-a.tilt)-this.roll)*l,this.pitch+=(-m*.25-this.pitch)*l;let h=n.az*.0022*a.shake*2;this.bv+=(-900*this.bump-34*this.bv-h*220)*Math.min(e,.02),this.bump+=this.bv*Math.min(e,.02),this.bump=Math.max(-.03,Math.min(.03,this.bump));let g=this.cam===`kupe`,_=g?a2(-.36+n.ay*-.0012*a.shake,1.205+a.up+this.bump,1.55+a.back-n.ax*.001*a.shake):a2(0,1.2+a.up*.5,.18+a.back*.5),y=_.clone().applyMatrix4(i);g&&r.C.uEye.value.copy(_);let b=new ot().setFromRotationMatrix(i),x=new ot().setFromEuler(new v((g?-.135:-.075)+this.pitch+this.gy,-this.yaw-this.gx,this.roll,`YXZ`));b.multiply(x);for(let e of[t.cam,t.inCam])e.position.copy(y),e.quaternion.copy(b),e.fov=c(a.fov+(g?0:2))}else if(this.cam===`jakt`){let r=(f>2.5?Math.atan2(n.vx,-n.vz):n.heading)-this.jy;r=Math.atan2(Math.sin(r),Math.cos(r)),this.jset?this.jy+=r*(1-Math.exp(-e*(2.2+f*.1))):(this.jy=n.heading,this.jset=!0,this.jd=6.5),this.jd+=(6.5+Math.min(1.8,f*.036)-this.jd)*l;let o=this.jy+this.gx,s=a2(0,.95,1.5).applyMatrix4(i),u=a2(Math.sin(o),0,-Math.cos(o)),d=s.clone().addScaledVector(u,-this.jd);d.y=s.y+1.42+this.gy*3;let p=this.bakke(d.x+t.ox,d.z+t.oz);isFinite(p)&&(d.y=Math.max(d.y,p+.55));{let t=this.sikt(s,d);this.ju=t<this.ju?t:this.ju+(t-this.ju)*(1-Math.exp(-e*2.5)),this.ju<.995&&d.lerpVectors(s,d,Math.max(.32,this.ju-.03))}this.jp.copy(d),t.cam.position.copy(d),t.cam.up.set(0,1,0),t.cam.lookAt(s.x+u.x*3,s.y-.16,s.z+u.z*3),t.cam.fov=c(a.fov*.86),m=.5}else{let e=this.orbit,n=e.az,r=a2(e.tx,e.ty,e.tz).applyMatrix4(i),a=this.rund(n,e.el,e.d,r),o=this.bakke(a.x+t.ox,a.z+t.oz);isFinite(o)&&(a.y=Math.max(a.y,o+.25));let s=this.sikt(r,a);s<1&&a.lerpVectors(r,a,Math.max(.42,s-.03)),t.cam.position.copy(a),t.cam.up.set(0,1,0),t.cam.lookAt(r),t.cam.fov=e.fov,m=.2}t.cam.near=m;for(let e of[t.cam,t.inCam])e.updateProjectionMatrix(),e.updateMatrixWorld(),e.matrixWorldInverse.copy(e.matrixWorld).invert()}};export{s2 as Rig};
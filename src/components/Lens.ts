import * as T from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

// Thin-lens approximation from linear camera-space depth. Keep the engraved
// surface sharp while the bench, sleeve and display cabinets fall out of focus.
export class Lens {
  target = new T.WebGLRenderTarget(1920, 1080, {
    depthTexture: new T.DepthTexture(1920, 1080),
    samples: 2,
  });
  material = new T.ShaderMaterial({
    uniforms: {
      picture: { value: this.target.texture },
      depth: { value: this.target.depthTexture },
      distanceToSubject: { value: 1 },
      near: { value: 0.02 },
      far: { value: 180 },
    },
    vertexShader:
      "varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 coord;
 uniform sampler2D picture,depth;
 uniform float near,far,distanceToSubject;
 void main(){
 float d=texture2D(depth,coord).x;
 float z=(near*far)/(far-d*(far-near));
 float r=clamp((abs(z-distanceToSubject)/z-.092)*13.,0.,8.);
 vec3 c=texture2D(picture,coord).rgb;
 if(r>.35){
 for(int i=0;i<12;i++){
 float a=float(i)*2.39996;
 vec2 delta=vec2(cos(a),sin(a))*sqrt((float(i)+1.)/12.)*r/vec2(1920.,1080.);
 c+=texture2D(picture,coord+delta).rgb;
 }
 c/=13.;
 }
 vec2 v=coord-.5;
 gl_FragColor=vec4(c*(1.-.39*dot(v,v)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
  quad = new FullScreenQuad(this.material);
  draw(
    renderer: T.WebGLRenderer,
    scene: T.Scene,
    camera: T.PerspectiveCamera,
    distance: number,
  ) {
    this.material.uniforms.distanceToSubject.value = distance;
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    this.quad.render(renderer);
  }
  dispose() {
    this.target.dispose();
    this.material.dispose();
    this.quad.dispose();
  }
}

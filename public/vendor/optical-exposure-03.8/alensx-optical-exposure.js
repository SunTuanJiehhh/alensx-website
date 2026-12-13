(() => {
  'use strict';

  const fields = [
    {
      id: 'leftWash',
      label: '左侧低曝光',
      top: [[0, .636], [.09, .691], [.17, .753], [.22, .811], [.27, .855], [.38, .916], [.52, 1.015]],
      bottom: [[0, .836], [.09, .871], [.16, .914], [.23, .968], [.32, .987], [.42, .99], [.52, 1.015]]
    },
    {
      id: 'backVeil',
      label: '背层透射面',
      top: [[.46, 1.13], [.57, .847], [.644, .646], [.672, .535], [.711, .453], [.795, .351], [.855, .268], [.909, .172], [.961, .118], [1, .098]],
      bottom: [[.46, 1.23], [.57, 1.05], [.65, .948], [.699, .869], [.749, .682], [.804, .562], [.872, .497], [.931, .43], [.97, .364], [1, .301]]
    },
    {
      id: 'lowArc',
      label: '底部横向曝光面',
      top: [[.113, 1.07], [.164, .984], [.223, .923], [.289, .868], [.352, .845], [.408, .839], [.461, .85], [.523, .881], [.588, .913], [.651, .941], [.663, .941], [.711, .914], [.784, .869], [1, .795]],
      bottom: [[.113, 1.16], [.225, 1.105], [.334, 1.048], [.455, 1.056], [.554, 1.073], [.658, 1.057], [.739, 1.008], [.833, .984], [1, .927]]
    },
    {
      id: 'crossing',
      label: '右下交叉透射面',
      top: [[.468, 1.076], [.532, .949], [.564, .851], [.583, .811], [.611, .77], [.651, .733], [.701, .71], [.742, .689], [.79, .647], [.856, .602], [.955, .556], [1, .529]],
      bottom: [[.468, 1.14], [.551, 1.048], [.607, .979], [.657, .951], [.712, .92], [.781, .876], [.849, .848], [.913, .839], [1, .815]]
    },
    {
      id: 'rising',
      label: '右侧上扬主曲面',
      top: [[.596, 1.062], [.649, .949], [.667, .938], [.684, .91], [.701, .858], [.725, .752], [.749, .682], [.774, .621], [.8, .571], [.827, .532], [.865, .502], [.898, .472], [.932, .427], [.967, .366], [1, .296]],
      bottom: [[.596, 1.101], [.647, .955], [.665, .941], [.701, .921], [.736, .896], [.774, .857], [.801, .792], [.849, .723], [.901, .641], [.936, .552], [.97, .45], [1, .314]]
    },
    {
      id: 'foreArc',
      label: '前层青蓝曝光面',
      top: [[.44, 1.09], [.497, .998], [.535, .956], [.583, .91], [.627, .887], [.682, .868], [.702, .861], [.75, .833], [.782, .805], [.812, .768], [.857, .711], [.902, .64], [.951, .511], [1, .314]],
      bottom: [[.44, 1.215], [.527, 1.145], [.607, 1.062], [.665, 1.009], [.701, .982], [.75, .947], [.776, .933], [.817, .907], [.856, .879], [.923, .815], [1, .734]]
    }
  ];

  function slope(points, index) {
    const here = points[index];
    const prev = points[Math.max(0, index - 1)];
    const next = points[Math.min(points.length - 1, index + 1)];
    if (index === 0 || index === points.length - 1) {
      return (next[1] - prev[1]) / (next[0] - prev[0]);
    }
    const left = here[0] - prev[0];
    const right = next[0] - here[0];
    const a = (here[1] - prev[1]) / left;
    const b = (next[1] - here[1]) / right;
    if (a * b <= 0) return 0;
    return 3 * (left + right) / ((2 * right + left) / a + (right + 2 * left) / b);
  }

  function evaluate(points, x) {
    const last = points.length - 1;
    if (x <= points[0][0]) return points[0][1] + (x - points[0][0]) * slope(points, 0);
    if (x >= points[last][0]) return points[last][1] + (x - points[last][0]) * slope(points, last);
    let i = 0;
    while (points[i + 1][0] < x) i++;
    const start = points[i];
    const end = points[i + 1];
    const width = end[0] - start[0];
    const t = (x - start[0]) / width;
    const s = 1 - t;
    const b1 = start[1] + slope(points, i) * width / 3;
    const b2 = end[1] - slope(points, i + 1) * width / 3;
    return s * s * s * start[1] + 3 * s * t * (s * b1 + t * b2) + t * t * t * end[1];
  }

  const motion = {
    leftWash: {period: 48, phase: 1.12, lift: .012, center: .20, radius: .23},
    backVeil: {period: 37, phase: 3.62, lift: .015, center: .80, radius: .24},
    lowArc:   {period: 31, phase: 2.03, lift: .020, center: .49, radius: .30},
    crossing: {period: 26, phase: 4.12, lift: .021, center: .68, radius: .19},
    rising:   {period: 25, phase: .52,  lift: .030, center: .79, radius: .21},
    foreArc:  {period: 21, phase: 4.85, lift: .025, center: .69, radius: .23}
  };
  const tau = Math.PI * 2;
  function signal(angle, phase, ratio) {
    return .72*Math.sin(angle+phase) + .28*Math.sin(angle*ratio+phase*1.73);
  }
  function sampleMotion(time, layers, pulse, light, onset = 2.4) {
    fields.forEach((field, i) => {
      const config = motion[field.id], setting = layers[i], j = 4*i;
      const anchor = setting.phaseAt || 0, value = setting.phaseValue || 0;
      const local = time < anchor ? time*value/anchor : value+(time-anchor)*setting.speed;
      const start = Math.min(Math.max(local / onset, 0), 1);
      const weight = setting.enabled ? setting.amplitude * start*start*(3-2*start) : 0;
      const a = local*tau/config.period, p = config.phase;
      pulse[j]   = weight*signal(a, p, .63);
      pulse[j+1] = weight*signal(a*.83, p+1.65, 1.49);
      pulse[j+2] = weight*signal(a*1.07, p+3.41, .74);
      pulse[j+3] = weight*signal(a*(config.period/(14.1+.78*i)), p+.36, .51);
      light[j]   = weight*signal(a*1.19, p+2.46, .71);
      light[j+1] = weight*signal(a*.92, p-.48, 1.37);
      light[j+2] = weight*signal(a*(config.period/(12.7+.84*i)), p+1.05, .69);
      light[j+3] = weight*signal(a*1.37, p+3.1, .64);
    });
  }
  window.OpticalGeometry = { fields, evaluate, motion, sampleMotion };
})();

window.OpticalElasticField = `
uniform highp sampler2D uElasticGrid;
uniform bool uElasticMoving;
uniform float uEnvelopeOptics;
const bool uFlowActive=true;
struct RippleField {
  vec2 displacement;
  float height;
  vec2 gradient;
  float energy;
};
RippleField evaluateSurfaceField(vec2 uv) {
  if(!uElasticMoving) return RippleField(vec2(0.),0.,vec2(0.),0.);
  vec2 size=vec2(textureSize(uElasticGrid,0));
  vec2 node=uv*(size-1.), cell=floor(node), f=fract(node), g=1.-f;
  vec2 w0=g*g*g/6., w3=f*f*f/6.;
  vec2 w1=(4.-6.*f*f+3.*f*f*f)/6., w2=1.-w0-w1-w3;
  vec2 a=w0+w1, b=w2+w3;
  vec2 lo=(cell-.5+w1/a)/size, hi=(cell+1.5+w3/b)/size;
  vec2 top=mix(texture(uElasticGrid,lo).rg,texture(uElasticGrid,vec2(hi.x,lo.y)).rg,b.x);
  vec2 bottom=mix(texture(uElasticGrid,vec2(lo.x,hi.y)).rg,texture(uElasticGrid,hi).rg,b.x);
  vec2 shift=mix(top,bottom,b.y);
  vec2 slope=3.*shift;
  if(uEnvelopeOptics>0.) {
    float shortSide=min(uResolution.x,uResolution.y);
    vec2 dx=dFdx(shift)*shortSide, dy=-dFdy(shift)*shortSide;
    vec2 lightAxis=vec2(-.52,.854);
    vec2 strain=vec2(dot(dx,lightAxis),dot(dy,lightAxis));
    slope+=uEnvelopeOptics*strain*inversesqrt(1.+16.*dot(strain,strain));
  }
  return RippleField(shift,0.,slope,min(1.,20.*length(shift)));
}
`;

window.OpticalLighting = `
vec2 exposureSample(vec2 film, int layer, vec2 edges, float irregularity) {
  if(!uMotionEnabled || uTime<=0. || uFlowStrength<=0.) return film;
  vec3 profile=morphProfiles[layer];
  vec2 drive=uLayerLight[layer].xy*uFlowStrength;
  float axis=film.x-profile.x;
  float depth=clamp(film.y-mix(edges.x,edges.y,.45),-.30,.30);
  float range=support(axis/(profile.y*1.75));
  float shear=drive.y*(.043*axis+.022*irregularity);
  vec2 flow=vec2(.034*drive.x+.055*axis*drive.y+.007*irregularity*drive.x,
                 .019*drive.y+depth*.14*drive.x+shear);
  float exitPupil=(layer==2 || layer==5)
    ? 1.-.52*support((film.x-.57)/.13)*smoothstep(.90,1.01,film.y) : 1.;
  vec2 source=film-range*exitPupil*flow;
  if (uOrganic>0.) {
    float lane=axis/profile.y;
    float axisNoise=contourNoise(lane*1.73+depth*3.5+.27*drive.x+float(layer)*1.43);
    float eddy=.64*axisNoise+.72*irregularity;
    float spread=support(lane*.43);
    float diffuse=layer<2 ? 1.5 : 1.;
    vec2 crossFlow=vec2(.013*(drive.y*eddy+drive.x*depth),
                        .013*drive.x*(.45+eddy)-.008*drive.y*lane);
    source-=uOrganic*spread*exitPupil*diffuse*crossFlow;
  }
  return source;
}
float exposureGain(int field, vec2 film, float mask) {
  if (!uMotionEnabled || uTime<=0.) return 1.;
  vec3 profile=morphProfiles[field];
  vec4 drive=uLayerLight[field];
  float distance=(film.x-profile.x)/profile.y;
  float near=support(distance*.82);
  return 1.+uExposureMotion*(drive.z*(.038+.11*near)*(.48+.52*mask)+drive.y*.034*distance*near);
}
void expose(vec2 film, vec2 bounds[6], float masks[6], vec4 convergence,
            out vec3 ambientLight, out vec3 transmittedLight, out vec3 focus) {
  ambientLight = vec3(0.);
  transmittedLight = vec3(0.);
  focus = vec3(0.);
  vec2 reach = max(.06, uSpread)*convergence.yz;
  float irregularity = noiseAt(film*vec2(7.,3.1),89u);
  vec2 optical[6];
  for(int i=0;i<6;i++) optical[i]=exposureSample(FILM_AT(i,film),i,bounds[i],irregularity);
  vec2 p=optical[2];

  ambientLight += vec3(-.0717, .1843, .5862) * beam(p, vec2(.49, 1.14), vec2(.32, .13), -.26);
  p=optical[0];
  vec3 sideScatter = vec3(.0016, .1056, .1775) * beam(p, vec2(.105, .78), vec2(.195, .085), .86);
  if (uOrganic>0. && uMotionEnabled && uTime>0.) {
    float pocket=contourNoise(film.x*7.+film.y*3.1+.56*uLayerLight[0].x);
    sideScatter*=1.+uOrganic*.18*uLayerLight[0].w*pocket;
  }
  ambientLight += .64 * sideScatter;
  transmittedLight += .36 * masks[0] * sideScatter*exposureGain(0,FILM_AT(0,film),masks[0]);
  ambientLight -= vec3(.013,.055,.087)*beam(p,vec2(.015,.689),vec2(.085,.065),.69);
  ambientLight += vec3(-.004,.037,.055)*beam(p,vec2(.110,.968),vec2(.066,.107),-.4);
  if (uCount > 0) {
    transmittedLight += vec3(.012,.038,.066)*beam(p,vec2(.173,boundary(0,.173).x+.083),vec2(.028,.034),.65);
    transmittedLight += vec3(.011,-.031,-.061)*beam(p,vec2(.21,boundary(0,.21).x+.082),vec2(.018,.090),-3.);
  }
  p=optical[1];
  float veilLight=beam(p, vec2(.815, .542), vec2(.198, .151), -2.0);
  if (uOrganic>0. && uMotionEnabled && uTime>0.) {
    float pocket=contourNoise(film.x*6.1-film.y*2.7+.45*uLayerLight[1].y);
    veilLight*=1.+uOrganic*.18*uLayerLight[1].w*pocket;
  }
  ambientLight += vec3(.0048, .0599, .0826) * veilLight;
#ifdef SPLIT_LAYERS
  rearAmbient=ambientLight;
#endif
  p=optical[4];
  ambientLight += vec3(-.0602, .3157, .7756) * beam(p, vec2(.945, .695), vec2(.205, .128), -.83);
  ambientLight += vec3(.0486, -.1778, -.3898) * beam(p, vec2(.897, .819), vec2(.121, .102), -1.0);
  ambientLight += vec3(.0253, .2825, .3891) * beam(p, vec2(.885, .982), vec2(.16, .1), -.74);
  p=optical[2];
  ambientLight += vec3(-.0456, .0783, .2051) * beam(p, vec2(.51, .964), vec2(.2, .078), -.42);
  ambientLight += vec3(.0072, .1929, .2988) * beam(p, vec2(.326, .974), vec2(.085, .036), -.917);
  p=optical[3];
  ambientLight += vec3(-.0221, -.1497, -.1057) * beam(p, vec2(.964, .894), vec2(.062, .095), -.504);
  ambientLight += vec3(.0081, -.1187, -.1723) * beam(p, vec2(.77, .757), vec2(.071, .035), .184);
  ambientLight += vec3(-.0904, -.0447, .0937) * beam(p, vec2(.6, .908), vec2(.068, .027), -.45);
  p=optical[0];
  ambientLight += vec3(.0317, .0871, .122) * beam(p, vec2(.19, .95), vec2(.07, .048), -1.8);
  p=optical[2];
  ambientLight += vec3(-.0281, .1308, .2551) * beam(p, vec2(.487, .964), vec2(.052, .054), .43);
  p=optical[5];
  ambientLight += vec3(.0129, .2022, .2234) * beam(p, vec2(.955, .755), vec2(.06, .055), .6);
  ambientLight += vec3(-.008, .1157, .162) * beam(p, vec2(.89, .916), vec2(.07, .052), -.9);
  ambientLight += vec3(.0674, -.0624, -.2682) * beam(p, vec2(.6, .949), vec2(.104, .043), -.56);
  ambientLight += vec3(-.0056, .0483, .0561) * beam(p, vec2(.984, .696), vec2(.066, .065), .18);
  ambientLight += vec3(.0047, -.0363, -.0597) * beam(p, vec2(.889, .69), vec2(.038, .12), .65);
  ambientLight += vec3(-.0035, .072, .1427) * beam(p, vec2(1.015, .976), vec2(.044, .064), -1.23);
  if(uMotionEnabled && uTime>0.) {
    float side=mix(uLayerLight[0].z,uLayerLight[2].z,smoothstep(.12,.62,film.x));
    float right=mix(uLayerLight[1].z,uLayerLight[4].z,smoothstep(.28,.86,film.y));
    float environment=mix(side,right,smoothstep(.51,.87,film.x));
    ambientLight *= 1.+uExposureMotion*.052*environment*smoothstep(.035,.40,max(0.,ambientLight.b));
  }
  p=film;
  float outsideFocus = 1.-gaussian((p - vec2(.675, .916)) / vec2(.032, .031));

  if (uCount > 1) {
    p=optical[1];
    vec3 incoming=transmittedLight;
    transmittedLight += vec3(-.0069, -.0309, -.0518) * beam(p, vec2(.696, boundary(1, .696).x + .1258), vec2(.064, .042), -.67);
    transmittedLight += vec3(.0275, .0454, .0768) * masks[1] * gaussian((p - vec2(.95, bounds[1].y - .045)) / vec2(.19, .069));
    transmittedLight += vec3(.0074, .0508, .0927) * masks[1] * gaussian((p - vec2(.756, bounds[1].x + .066)) / vec2(.083, .073));
    transmittedLight += vec3(.0022, .0298, .0577) * gaussian((p - vec2(.813, bounds[1].x + .003)) / vec2(.166, .027));
    transmittedLight=incoming+(transmittedLight-incoming)*exposureGain(1,FILM_AT(1,film),masks[1]);
  }

#ifdef SPLIT_LAYERS
  rearTransmission=transmittedLight;
#endif
  if (uCount > 2) {
    p=optical[2];
    vec3 incoming=transmittedLight;
    transmittedLight += vec3(.006,.083,.124)*beam(p,vec2(.322,boundary(2,.322).x+.131),vec2(.042,.018),-.85);
    transmittedLight -= vec3(.020,.065,.088)*beam(p,vec2(.365,boundary(2,.365).x+.082),vec2(.060,.031),-.65);
    transmittedLight += vec3(.017,.029,.032)*beam(p,vec2(.362,boundary(2,.362).x-.036),vec2(.090,.034),.64);
    transmittedLight += vec3(.0165, .0654, .0809) * masks[2] * gaussian((p - vec2(.351, bounds[2].x + .016)) / vec2(.041, .019));
    transmittedLight += vec3(-.0066, -.0357, -.065) * outsideFocus * gaussian((p - vec2(.48, bounds[2].x - .031)) / vec2(.11, .038));
    transmittedLight += vec3(.0516, .1096, .0983) * masks[2] * gaussian((p - vec2(.36, bounds[2].x + .09)) / vec2(.13, .055));
    transmittedLight += vec3(-.0509, -.176, -.2112) * masks[2] * gaussian((p - vec2(.44, bounds[2].x + .055)) / vec2(.137, .055));
    transmittedLight += vec3(-.1662, -.1102, -.0144) * masks[2] * gaussian((p - vec2(.64, bounds[2].x + .01)) / vec2(.084, .023));
    transmittedLight += vec3(.0191, .1176, .1786) * masks[2] * gaussian((p - vec2(.237, bounds[2].x + .014)) / vec2(.051, .035));
    transmittedLight += vec3(.1764, .3451, .3602) * masks[2] * exp(-.5 * sq((p.x - .576) / .071));
    transmittedLight=incoming+(transmittedLight-incoming)*exposureGain(2,FILM_AT(2,film),masks[2]);
  }

  if (uCount > 3) {
    p=optical[3];
    vec3 incoming=transmittedLight;
    transmittedLight += vec3(-.0199, .0332, .0973) * outsideFocus * beam(p, vec2(.644, boundary(3, .644).x + .0922), vec2(.026, .048), -.63);
    transmittedLight += vec3(-.0185, -.0614, -.1098) * outsideFocus * beam(p, vec2(.705, boundary(3, .705).x + .0989), vec2(.028, .047), -.63);
    transmittedLight += vec3(.0873, .1449, .0888) * masks[3] * gaussian((p - vec2(.645, bounds[3].x + .136)) / vec2(.083, .04));
    transmittedLight += vec3(.0405, .0984, .0665) * masks[3] * gaussian((p - vec2(.873, bounds[3].x + .083)) / vec2(.19, .063));
    transmittedLight += vec3(.0185, .1052, .1469) * masks[3] * gaussian((p - vec2(.643, bounds[3].x + .013)) / vec2(.075, .036));
    transmittedLight += vec3(-.0743, -.077, -.0252) * masks[3] * exp(-.5 * sq((p.x - .72) / .064));
    transmittedLight=incoming+(transmittedLight-incoming)*exposureGain(3,FILM_AT(3,film),masks[3]);
  }

  if (uCount > 4) {
    p=optical[4];
    vec3 incoming=transmittedLight;
    transmittedLight += vec3(.0012, -.0211, -.0873) * masks[4] * gaussian((p - vec2(.811, bounds[4].x + .015)) / vec2(.034, .021));
    float dx = p.x-.73;
    float chordDepth = p.y-(boundary(3, .7).x-.00048 + .042*dx + 1.15*dx*dx);
    float chord = masks[4]*exp(-.5*sq((p.x-.785)/.048));
    float cut = smoothstep(-.001, .004, chordDepth);
    transmittedLight += vec3(-.0074, .003, .0729) * chord*(1.-cut)*exp(-.5*sq((chordDepth+.016)/.031));
    transmittedLight += vec3(-.0144, -.0311, -.0108) * chord*cut*exp(-.5*sq((chordDepth-.016)/.033));
    transmittedLight += vec3(.0144, .1999, .37) * masks[4] * gaussian((p - vec2(.904, bounds[4].x + .016)) / vec2(.153, .083));
    transmittedLight += vec3(-.0322, .0511, .0957) * masks[4] * gaussian((p - vec2(.783, bounds[4].x + .055)) / vec2(.082, .141));
    transmittedLight += vec3(.0083, .0476, .0635) * masks[4] * gaussian((p - vec2(.947, bounds[4].y - .005)) / vec2(.12, .04));
    transmittedLight += vec3(.0592, -.0576, -.162) * masks[4] * gaussian((p - vec2(.7, bounds[4].x + .035)) / vec2(.075, .097));
    transmittedLight += vec3(-.0047, .1208, .2068) * gaussian((p - vec2(.937, bounds[4].x - .009)) / vec2(.113, .023));
    transmittedLight=incoming+(transmittedLight-incoming)*exposureGain(4,FILM_AT(4,film),masks[4]);
  }

  if (uCount > 5) {
    p=optical[5];
    vec3 incoming=transmittedLight;
    transmittedLight += vec3(-.108, -.1489, -.0394) * masks[5] * gaussian((p - vec2(.628, bounds[5].x + .018)) / vec2(.128, .045));
    transmittedLight += vec3(.0332, .1965, .1748) * masks[5] * gaussian((p - vec2(.734, bounds[5].x + .027)) / vec2(.082, .071));
    transmittedLight += vec3(.0352, .1228, .0026) * masks[5] * gaussian((p - vec2(.63, bounds[5].x + .036)) / vec2(.08, .125));
    transmittedLight=incoming+(transmittedLight-incoming)*exposureGain(5,FILM_AT(5,film),masks[5]);
  }

  if(uMotionEnabled && uTime>0.) {
    float rear=masks[1]*masks[3], ridge=masks[3]*masks[4];
    float front=masks[4]*masks[5], under=masks[2]*masks[5], lower=masks[0]*masks[2];
    float concentration=rear*(.44*uLayerLight[1].w-.38*uLayerLight[3].w)
      +ridge*(.69*uLayerLight[4].w-.48*uLayerLight[3].w)
      +front*(.72*uLayerLight[5].w-.47*uLayerLight[4].w)
      +under*(.53*uLayerLight[2].w-.37*uLayerLight[5].w)
      +lower*(.35*uLayerLight[0].w-.28*uLayerLight[2].w);
    float depth=clamp(concentration*uTransmissionMotion,-1.7,1.7);
    vec3 through=max(ambientLight+transmittedLight,vec3(0.));
    transmittedLight+=through*(exp(vec3(.075,.162,.108)*depth)-1.);
  }
  p=FILM_AT(2,film);
  if (uCount > 4) {
    float x=.666+.7*convergence.x;
    focus += vec3(.1731, .1724, .0754) * (1.-.13*convergence.w)*beam(p, vec2(x, boundary(2,x).x - .0288), vec2(.021, .019)*reach, -1.2);
    focus += vec3(.1234, .1969, .0964) * gaussian((p - vec2(.671+convergence.x, bounds[2].x - .009)) / (vec2(.047, .014)*reach)) * smoothstep(-.021*reach.y, .022*reach.y, FILM_AT(4,film).y - bounds[4].x);
  }
  if (uCount > 5) {
    p=FILM_AT(5,film);
    float x=.718+.82*convergence.x;
    focus += vec3(.2817, .2081, .1705)*(1.+.15*convergence.w) * masks[5] * gaussian((p-vec2(.685+convergence.x,bounds[5].x+.024))/(vec2(.052,.04)*reach));
    focus += vec3(.0911,.069,-.053)*beam(p,vec2(x,boundary(5,x).x-.0033),vec2(.033,.027)*reach,-1.32);
  }
}
`;

(() => {
const buildFragment = (fieldSource,split=false,paper=false) => `#version 300 es
${split ? "#define SPLIT_LAYERS" : ""}
${paper ? "#define LIGHT_PAPER" : ""}
precision highp float;
precision highp int;
uniform vec2 uResolution, uOffset;
uniform float uCoverage, uOverlap, uAmbient, uExposure, uCaustic, uSpread, uSoftness;
uniform float uGrain, uGrainSize, uDensity, uAngle, uNoise, uDither;
uniform int uSeed, uCount, uSolo;
uniform bool uModules[6];
uniform vec3 uColors[5];
uniform sampler2D uEdges;
uniform bool uMotionEnabled;
uniform float uTime,uMorphStrength,uFlowStrength,uCausticMotion,uExposureMotion,uTransmissionMotion;
uniform float uOrganic;
uniform vec4 uLayerPulse[6],uLayerLight[6];
uniform vec3 uMaterialCoupling;
uniform float uRippleExposure;
${fieldSource}
#ifdef SPLIT_LAYERS
uniform float uSplitReach;
vec2 layerFilm[6];
vec3 rearAmbient, rearTransmission;
#define FILM_AT(i,f) layerFilm[i]
#else
#define FILM_AT(i,f) f
#endif
out vec4 fragment;
float sq(float v) { return v*v; }
float gaussian(vec2 v) { return exp(-0.5*dot(v,v)); }
float hashCell(ivec2 cell, uint seed) {
  uvec2 q = uvec2(cell);
  uint h = q.x*1597334677u ^ q.y*3812015801u ^ seed*747796405u;
  h ^= h>>16u; h *= 2246822519u; h ^= h>>13u; h *= 3266489917u; h ^= h>>16u;
  return float(h>>8u)/16777216.;
}
float noiseAt(vec2 p, uint salt) {
  ivec2 n = ivec2(floor(p)); vec2 t=fract(p);
  t=t*t*(3.-2.*t);
  uint seed=uint(uSeed)+salt;
  return mix(mix(hashCell(n,seed),hashCell(n+ivec2(1,0),seed),t.x),
             mix(hashCell(n+ivec2(0,1),seed),hashCell(n+ivec2(1),seed),t.x),t.y)-.5;
}
float emulsion(vec2 q) {
  mat2 turn=mat2(.83,.56,-.56,.83);
  float n=.47*noiseAt(q,11u);
  q=turn*q*2.13+3.7; n+=.30*noiseAt(q,13u);
  q=turn*q*2.17+7.1; n+=.16*noiseAt(q,17u);
  return n+.07*noiseAt(turn*q*2.27,19u);
}
float beam(vec2 p, vec2 center, vec2 size, float slope) {
  vec2 q = p-center;
  q.y -= q.x*slope;
  return gaussian(q/size);
}
vec3 substrate(vec2 p) {
  float falloff = gaussian((p-vec2(.46,.77))/vec2(.24,.25));
  return uColors[0] + vec3(.003,.009,.012)*falloff;
}
vec2 staticBoundary(int field, float x) {
  float col = clamp((x+.35)/1.70, 0., 1.)*float(textureSize(uEdges,0).x-1);
  int i = int(col);
  vec2 a = texelFetch(uEdges,ivec2(i,field),0).rg;
  vec2 b = texelFetch(uEdges,ivec2(min(i+1,textureSize(uEdges,0).x-1),field),0).rg;
  return mix(a,b,fract(col));
}
const vec3 morphProfiles[6] = vec3[6](${Object.values(window.OpticalGeometry.motion).map(m =>
  `vec3(${m.center.toFixed(4)},${m.radius.toFixed(4)},${m.lift.toFixed(4)})`).join(',')});
float support(float x) {
  return 1.-smoothstep(0.,1.,abs(x));
}
float contourNoise(float station) {
  const float knots[8]=float[8](-.68,.79,.23,-.77,.52,.93,-.36,.11);
  int n=int(floor(station));
  float t=fract(station);
  return mix(knots[n&7],knots[(n+1)&7],t*t*(3.-2.*t));
}
vec2 boundary(int field, float x) {
  vec2 base=staticBoundary(field,x);
  if(!uMotionEnabled || uTime<=0. || uMorphStrength<=0.) return base;
  vec3 profile=morphProfiles[field];
  vec4 drive=uLayerPulse[field];
  float local=(x-profile.x)/profile.y;
  float middle=support(.74*local);
  float left=support((local+.58)*1.14);
  float right=support((local-.56)*1.36);
  float intensity=uMorphStrength*profile.z;
  float pivot=intensity*(drive.x*middle*.87 + drive.y*(right-left)*.54);
  float halfSpan=max((base.y-base.x)*.5,0.);
  float dilation=clamp(intensity*drive.z*(left*.32-right*.48),-.46*halfSpan,.46*halfSpan);
  if (uOrganic>0.) {
    float phase=float(field)*1.87;
    float broad=contourNoise(local*1.28+phase+.39*drive.y);
    float inner=contourNoise(local*2.81-phase+1.37+.27*drive.x);
    float influence=support(local*.53);
    float fold=uOrganic*intensity*influence;
    pivot+=fold*(.43*broad*drive.w+.27*inner*drive.z);
    dilation=clamp(dilation+fold*.22*inner*drive.y,-.46*halfSpan,.46*halfSpan);
  }
  return base+vec2(pivot-dilation,pivot+dilation);
}
vec4 causticState() {
  if(!uMotionEnabled || uTime<=0. || uCausticMotion<=0.) return vec4(0.,1.,1.,0.);
  const float junction=.700;
  float back=boundary(4,junction).x-staticBoundary(4,junction).x;
  float front=boundary(5,junction).x-staticBoundary(5,junction).x;
  float crossing=clamp((back-front)*.29,-.014,.014);
  float indexShift=.014*uLayerPulse[4].w-.012*uLayerPulse[5].w;
  float along=clamp((crossing+indexShift)*uCausticMotion,-.037,.037);
  float aperture=clamp((uLayerPulse[4].z*.10+uLayerPulse[5].w*.15)*uCausticMotion,-.34,.34);
  float exchange=clamp((uLayerPulse[5].w*.66-uLayerPulse[4].w*.34)*uCausticMotion,-1.6,1.6);
  return vec4(along,1.+aperture,1.-aperture*.85,exchange);
}
float fieldMask(int i, vec2 p, vec2 edge) {
  float span = max(edge.y-edge.x,0.);
  float offset = (uOverlap-1.)*span*.30;
  float width = max(.00045,fwidth(p.y-edge.x)*.58);
  float softness[6] = float[6](.055,.014,.002,.002,.00085,.0009);
  float fade = .5+.5*gaussian((p-vec2(.18,.87))/vec2(.19,.14));
  float w = width + softness[i]*uSoftness*(i<2 ? 1. : fade);
  float topWidth=w, bottomWidth=w;
  if(i==4) topWidth += .020*smoothstep(.765,.885,p.x)*uSoftness;
  if(i==3) topWidth += .075*smoothstep(.735,.865,p.x)*uSoftness;
  if(i==2) bottomWidth += .045*smoothstep(.64,.85,p.x)*uSoftness;
  float above = smoothstep(edge.x-offset-topWidth,edge.x-offset+topWidth,p.y);
  float below = 1.-smoothstep(edge.y+offset-bottomWidth,edge.y+offset+bottomWidth,p.y);
  return above*below;
}
#ifdef SPLIT_LAYERS
float opening(float fromUpper,float toLower,float relativeTravel) {
  if(relativeTravel<=.0003) return 0.;
  float restGap=fromUpper+toLower-relativeTravel;
  float nearContact=1.-smoothstep(.005+relativeTravel,.018+1.4*relativeTravel,abs(restGap));
  float softness=.0025+.14*relativeTravel;
  return .72*smoothstep(.0003,.006,relativeTravel)*nearContact
    *smoothstep(-.001,softness,fromUpper)*smoothstep(-.001,softness,toLower);
}
#endif
${window.OpticalLighting}
vec3 tuneBlues(vec3 incident) {
  float strength = incident.b;
  float cyan = clamp((incident.g/(abs(strength)+.01)-.43)*2.9,0.,1.);
  vec3 deepChange = uColors[2] - vec3(8.,127.,232.)/255.;
  vec3 clearChange = uColors[3] - vec3(19.,172.,255.)/255.;
  return incident + strength*mix(deepChange,clearChange,cyan);
}
float sinc(float v) { return abs(v)<.001 ? 1. : sin(v)/v; }
float screened(vec2 pixel, vec2 p) {
  float angle = radians(uAngle);
  vec2 direction = vec2(cos(angle),sin(angle));
  vec2 axis = vec2(-direction.y,direction.x);
  float pitch = 2.65/max(.06,uDensity);
  vec2 local = pixel + vec2(4.3*noiseAt(pixel/101.,31u)+.40*noiseAt(pixel/11.,32u),
                            6.5*noiseAt(pixel/146.,33u)+.45*noiseAt(pixel/13.,34u));
  local += .67*vec2(noiseAt(pixel/2.45,36u),noiseAt(pixel/2.75,37u));
  local += vec2(14.*p.y*p.y+21.*p.x*p.y, -18.*p.x*p.x);
  vec2 grid = vec2(dot(local,direction),dot(local,axis))/pitch;
  vec2 dx=abs(dFdx(grid)),dy=abs(dFdy(grid));
  vec2 response=vec2(sinc(dx.x*3.14159)*sinc(dy.x*3.14159),sinc(dx.y*3.14159)*sinc(dy.y*3.14159));
  response *= 1.-smoothstep(vec2(.36),vec2(.52),max(dx,dy));
  return dot(cos(6.2831853*grid),response*.5);
}
float filteredFilmGrain(vec2 point,vec2 footprint,uint seed) {
  vec2 samplePoint=point-.5;
  ivec2 cell=ivec2(floor(samplePoint));
  vec2 halfWidth=clamp(.5*footprint,vec2(.22),vec2(.5));
  vec2 w=smoothstep(vec2(.5)-halfWidth,vec2(.5)+halfWidth,fract(samplePoint));
  float row0=mix(hashCell(cell,seed),hashCell(cell+ivec2(1,0),seed),w.x);
  float row1=mix(hashCell(cell+ivec2(0,1),seed),hashCell(cell+ivec2(1,1),seed),w.x);
  return mix(row0,row1,w.y)-.5;
}
vec3 developed(vec3 light, vec2 p, vec2 baseFilm, float surfaceEnergy,
               vec2 edges[6], float masks[6], out vec3 detail) {
  const vec2 plateSize=vec2(1756.,832.);
  vec2 screenFilm=mix(baseFilm,p,uMaterialCoupling.x);
  vec2 pixel=mix(baseFilm,p,uMaterialCoupling.y)*plateSize;
  vec2 grainPixel=mix(baseFilm,p,uMaterialCoupling.z)*plateSize;
  float risingDepth = clamp((FILM_AT(4,p).y-edges[4].x)/max(.004,edges[4].y-edges[4].x),0.,1.);
  float frontDepth = clamp((FILM_AT(5,p).y-edges[5].x)/max(.004,edges[5].y-edges[5].x),0.,1.);
  float entrance = masks[4]*(1.-smoothstep(.15,.58,risingDepth))*(1.-smoothstep(.77,.89,p.x));
  float frontFilm = masks[5]*smoothstep(.30,.86,frontDepth)*gaussian((p-vec2(.675,.974))/vec2(.087,.13));
  float crossFilm = masks[3]*(1.-smoothstep(.75,.90,p.x));
  float thin = clamp(.10+.55*masks[0]+.64*masks[1]+.28*crossFilm-.53*masks[4]-.25*masks[5]+.97*entrance+.96*frontFilm,.065,1.);
  float rightSheet = smoothstep(.76,.86,p.x)*(1.-smoothstep(.990,1.04,p.x))*
                     (1.-smoothstep(.075,.16,abs(FILM_AT(4,p).y-edges[4].x)));
  float softPrint = mix(.77,.072,smoothstep(-.055,.055,p.y-edges[4].x));
  thin = mix(thin,softPrint,rightSheet);
  float lightBlue = max(light.b-light.r,0.);
  float veil = smoothstep(.025,.19,lightBlue)*(1.-.40*smoothstep(.57,.91,lightBlue));
  float textureLight = emulsion(pixel/52.);
  float liquidDensity = emulsion(vec2((pixel.x+pixel.y*.56)/84.,(pixel.y+pixel.x*.37)/36.)+
                                vec2(textureLight*1.5,noiseAt(pixel/112.,67u)*1.8));
  float fine = noiseAt(pixel/3.9,23u);
  float screen = screened(screenFilm*plateSize,screenFilm) * clamp(uDensity,0.,1.);
  float dotStrength = .41*thin*veil*(.91+.48*textureLight+.31*fine);
  float grainCell=max(.22,.82*uGrainSize);
  vec2 grainDx=dFdx(grainPixel), grainDy=dFdy(grainPixel);
  float filterWidth=max(length(grainDx),length(grainDy));
  vec2 footprint=(abs(grainDx)+abs(grainDy))/grainCell;
  uint grainSeed=uint(uSeed)+41u;
  float grain=hashCell(ivec2(floor(baseFilm*plateSize/grainCell)),grainSeed)-.5;
  float grainTravel=length((p-baseFilm)*plateSize)*uMaterialCoupling.z;
  float filterMix=smoothstep(0.,.40,grainTravel);
  if(!uFlowActive) filterMix*=smoothstep(0.,.12,surfaceEnergy);
  if(filterMix>0.) {
    grain=mix(grain,filteredFilmGrain(grainPixel/grainCell,footprint,grainSeed),filterMix);
  }
  float highlightFilm = smoothstep(.25,.72,light.g)*(1.-.55*smoothstep(.70,1.,light.b));
  float grainAmplitude=(.010+.025*veil+.17*highlightFilm)*uGrain*min(1.,grainCell/max(.01,filterWidth));
  float dither=(hashCell(ivec2(gl_FragCoord.xy),uint(uSeed)+47u)-
                hashCell(ivec2(gl_FragCoord.xy),uint(uSeed)+53u))*uDither/255.;
  float response = .19+.16*thin;
  if (uMotionEnabled && uTime>0. && uOrganic>0.) {
    float developing=masks[0]*uLayerLight[0].w+masks[1]*uLayerLight[1].z+
      masks[2]*uLayerLight[2].z+masks[3]*uLayerLight[3].w+masks[4]*uLayerLight[4].z+masks[5]*uLayerLight[5].w;
    response*=1.+.085*uOrganic*veil*clamp(developing,-1.,1.);
  }
  vec3 uneven = max(light,vec3(.008))*(liquidDensity*response+textureLight*.09+fine*.070);
  float matteRegion=(1.-smoothstep(.015,.12,lightBlue))*smoothstep(.40,.73,p.y);
  float paperFiber = noiseAt(vec2(.85*pixel.x+.53*pixel.y,-.53*pixel.x+.85*pixel.y)/vec2(7.2,1.04),73u);
  uneven += matteRegion*(.006*paperFiber+.013*textureLight+.004*fine);
  uneven *= uNoise;
  vec3 printDensity = screen*dotStrength*vec3(.87,1.,1.03);
  vec3 available = vec3(light.r*1.55+.018,light.g+.014,min(light.g*1.12+.022,light.b+.022));
  printDensity *= min(vec3(1.),available/max(.012,dotStrength*.61));
  float grainClump = noiseAt(grainPixel/1.75,79u)*smoothstep(.26,.72,light.g)*(.32+.68*frontFilm);
  vec3 grains = (grain*grainAmplitude + grainClump*.16*uGrain)*vec3(1.05,1.,.91);
  detail=uneven + printDensity + grains + dither;
  return max(vec3(0.),light+detail);
}
void main() {
  vec2 screenUV=vec2(gl_FragCoord.x/uResolution.x,1.-gl_FragCoord.y/uResolution.y);
  float aspect=(uResolution.x/uResolution.y)/(1756./832.);
  vec2 frame=vec2(min(aspect,1.),min(1./aspect,1.));
  vec2 baseUV=(screenUV-vec2(.71,.78))*frame+vec2(.71,.78);
  baseUV=(baseUV-vec2(.70,.93)-uOffset)/uCoverage+vec2(.70,.93);
  RippleField field=evaluateSurfaceField(screenUV);
  vec2 metric=uResolution/min(uResolution.x,uResolution.y);
  vec2 surfaceUV=baseUV-field.displacement*frame/(metric*uCoverage);
  vec2 p=surfaceUV, baseFilm=baseUV;
  if(uModules[5]) {
    p.y+=.00055*emulsion(surfaceUV*vec2(51.,24.))*uNoise;
    if(field.energy>0. || any(notEqual(field.displacement,vec2(0.)))) baseFilm.y+=.00055*emulsion(baseUV*vec2(51.,24.))*uNoise;
    else baseFilm=p;
  }
#ifdef SPLIT_LAYERS
  vec2 scale=frame/(metric*uCoverage);
  vec2 inward=vec2(.12,.993)*(.35*uSplitReach)/metric;
  vec2 upperShift=mix(field.displacement,evaluateSurfaceField(screenUV-inward).displacement,.95)*scale;
  vec2 lowerShift=mix(field.displacement,evaluateSurfaceField(screenUV+inward).displacement,.95)*scale;
  layerFilm[0]=baseFilm-.25*field.displacement*scale;
  layerFilm[1]=layerFilm[0];
  layerFilm[2]=baseFilm-.65*lowerShift;
  layerFilm[3]=baseFilm-upperShift;
  layerFilm[4]=baseFilm-.65*upperShift;
  layerFilm[5]=baseFilm-lowerShift;
#endif
  vec2 edges[6];
  float masks[6];
  vec3 shapePreview = vec3(0.);
  for (int i=0; i<6; i++) {
    edges[i]=boundary(i,FILM_AT(i,p).x);
    masks[i] = i<uCount ? fieldMask(i,FILM_AT(i,p),edges[i]) : 0.;
    shapePreview = mix(shapePreview,vec3(.20+.10*float(i)),masks[i]*.70);
  }
  vec3 ambientLight, transmittedLight, focus;
  vec4 convergence=causticState();
  expose(p,edges,masks,convergence,ambientLight,transmittedLight,focus);
  if(uCount>4) {
    float thickness=max(.008,edges[4].y-edges[4].x);
    float innerBeam=gaussian((FILM_AT(4,p)-vec2(.844,edges[4].x+.23*thickness))/vec2(.023,.031));
    transmittedLight+=masks[4]*innerBeam*vec3(.002,.077,.061);
  }
  if (uCount>5) {
    vec2 width = max(.06,uSpread)*convergence.yz;
    float nearX=.680+convergence.x, farX=.661+.68*convergence.x;
    float exitX=.694+.80*convergence.x, topX=.687+.72*convergence.x, lowX=.658+.44*convergence.x;
    float pinch = beam(FILM_AT(4,p),vec2(nearX,boundary(4,nearX).y-.014),vec2(.016,.014)*width,-.83);
    float backlight = beam(FILM_AT(5,p),vec2(farX,boundary(5,farX).x),vec2(.014,.020)*width,-.34);
    float extinction = beam(FILM_AT(5,p),vec2(exitX,boundary(5,exitX).x+.026),vec2(.015,.017)*width,-.81);
    float upperVeil = beam(FILM_AT(4,p),vec2(topX,boundary(5,topX).x+.009),vec2(.015,.027)*width,-.48);
    float lowerVeil = beam(FILM_AT(2,p),vec2(lowX,boundary(2,lowX).x-.017),vec2(.012,.015)*width,.16);
    focus += vec3(.155,.210,.065)*pinch*(1.+.17*convergence.w)+vec3(.13,.16,.084)*backlight*(1.-.16*convergence.w)
             -vec3(.091,.14,.082)*extinction-vec3(.050,.089,.068)*upperVeil-vec3(.077,.083,.033)*lowerVeil;
  }
#ifdef SPLIT_LAYERS
  float reveal=0.;
  if(uCount>5) {
    float fromRising=layerFilm[4].y-edges[4].x, toFront=edges[5].x-layerFilm[5].y;
    float travel=layerFilm[4].y-layerFilm[5].y;
    reveal=max(opening(fromRising,toFront,travel),opening(layerFilm[4].y-edges[4].y,toFront,travel));
  }
  if(uCount>3) reveal=max(reveal,opening(layerFilm[3].y-edges[3].y,edges[2].x-layerFilm[2].y,layerFilm[3].y-layerFilm[2].y));
  ambientLight=mix(ambientLight,rearAmbient,reveal);
  transmittedLight=mix(transmittedLight,rearTransmission,reveal);
  focus*=1.-reveal;
#endif
  ambientLight = tuneBlues(ambientLight);
  vec3 shadowChange = uColors[1]-vec3(6.,37.,64.)/255.;
  ambientLight += shadowChange*(1.-smoothstep(.1,.65,ambientLight.b))*min(.48,max(ambientLight.b,0.)*1.5);
  ambientLight *= uAmbient*mix(1.,uExposure,smoothstep(.08,.53,ambientLight.b));
  transmittedLight = tuneBlues(transmittedLight)*uExposure;
  if(uMotionEnabled && uTime>0.) {
    float localExposure=.59*uLayerLight[4].z+.41*uLayerLight[5].z;
    focus *= 1.+.17*localExposure*uExposureMotion;
  }
  focus += (uColors[4]-vec3(201.,246.,255.)/255.)*max(0.,focus.r*1.7);
  focus *= uCaustic;
  if(field.energy>0. && uRippleExposure>0.) {
    float blue=smoothstep(.045,.36,max(0.,ambientLight.b+transmittedLight.b));
    float overlap=max(masks[3]*masks[4],max(masks[2],masks[4])*masks[5]);
    float incidence=.82*dot(field.gradient,vec2(-.52,.854))+.18*field.height;
    float tilt=incidence*inversesqrt(1.+incidence*incidence)*uRippleExposure*blue;
    transmittedLight*=1.+tilt*(.050+.09*overlap);
    focus*=1.+tilt*.20*overlap;
  }
  vec3 base = substrate(FILM_AT(0,p));
  vec3 incident = (uModules[0] ? base : vec3(0.)) + (uModules[1] ? ambientLight : vec3(0.));
  if (uModules[2] && uModules[4]) incident+=focus;
  vec3 flux = (uModules[2] && uModules[3]) ? transmittedLight : vec3(0.);
  vec3 emitted = max(incident,vec3(0.))+max(flux,vec3(0.));
  vec3 absorbed = max(-incident,vec3(0.))+max(-flux,vec3(0.));
  vec3 transmission = 1.-clamp(absorbed/max(emitted,vec3(.0001)),0.,1.);
  vec3 c=emitted*transmission;
  if(uMotionEnabled && uTime>0.) {
    float exitMask=support((p.x-.56)/.13)*smoothstep(.91,.99,p.y);
    float strength=max(max(uMorphStrength,uFlowStrength),max(uExposureMotion,uTransmissionMotion));
    float blend=smoothstep(0.,.24,strength*(length(uLayerLight[2].xy)+length(uLayerLight[5].xy)));
    float density=dot(c,vec3(.299,.587,.114));
    float shoulder=max(density-.48,0.);
    float retained=.48+.085*(1.-exp(-shoulder/.085));
    c*=mix(1.,min(1.,retained/max(density,.001)),exitMask*blend);
  }
  vec3 detail;
#ifdef SPLIT_LAYERS
  vec2 pixelScale=uResolution*uCoverage/frame;
  vec2 travelPx=max(abs(upperShift),abs(lowerShift))*pixelScale;
  if(!uElasticMoving || max(travelPx.x,travelPx.y)<.16) {
    developed(c,p,baseFilm,field.energy,edges,masks,detail);
  } else {
    float remaining=1.-reveal;
    detail=vec3(0.);
    for(int i=5;i>=2;i--) {
      float alpha=masks[i]*(i==5 ? .90 : .95);
      float weight=remaining*alpha;
      if(weight>.012) {
        vec3 plate;
        developed(c,layerFilm[i],baseFilm,field.energy,edges,masks,plate);
        detail+=weight*plate;
        remaining-=weight;
      }
    }
    if(remaining+reveal>0.) {
      vec3 plate;
      developed(c,layerFilm[0],baseFilm,field.energy,edges,masks,plate);
      detail+=(remaining+reveal)*plate;
    }
  }
  vec3 material=max(c+detail,vec3(0.));
#else
  vec3 material=developed(c,p,baseFilm,field.energy,edges,masks,detail);
#endif
  if(uModules[5]) c=material;
  if (uSolo==1) c=base;
  if (uSolo==2) c=ambientLight;
  if (uSolo==3) c=shapePreview;
  if (uSolo==4) c=transmittedLight;
  if (uSolo==5) c=focus;
  if (uSolo==6) c=vec3(.31)+detail*1.65;
#ifdef LIGHT_PAPER
  float energy = max(0.,dot(c,vec3(.12,.43,.45))-.033);
  float density = energy*(1.11+.17*smoothstep(.09,.54,energy));
  vec3 paper = exp(-vec3(1.36,.72,.20)*density);
  fragment = vec4(paper,1.);
#else
  fragment=vec4(clamp(c,0.,1.),1.);
#endif
}`;
window.makeOpticalFragment = paper => buildFragment(window.OpticalElasticField,true,paper);
})();

(() => {
  'use strict';

  const dt = 1/120;
  const maxSteps = 8;
  const defaults = {
    enabled:false, flowStrength:1, flowRange:1, flowInertia:1,
    elasticStiffness:132, elasticDamping:1.02, elasticCoupling:1, elasticResolution:32, elasticSmoothing:52
  };

  class OpticalElasticPointer {
    constructor(host,onDirty) {
      this.host=host;
      this.onDirty=onDirty;
      this.settings={...defaults};
      this.width=0;
      this.height=0;
      this.data=new Float32Array(0);
      this.revision=0;
      this.events=new AbortController();
      this.clear();
      const options={capture:true,passive:true,signal:this.events.signal};
      window.addEventListener('pointermove',e=>this.move(e),options);
      window.addEventListener('pointerout',e=>{ if (!e.relatedTarget) this.endStroke(); },options);
      window.addEventListener('blur',()=>this.endStroke(),options);
    }

    get active() { return this.awake || this.head<this.points.length; }

    clear() {
      this.points=[];
      this.head=0;
      this.newStroke=true;
      this.latest=null;
      this.inputVX=0;
      this.inputVY=0;
      this.rawVX=0;
      this.rawVY=0;
      this.contactX=.5;
      this.contactY=.5;
      this.lastFrame=-Infinity;
      this.clock=NaN;
      this.awake=false;
      if (this.deformed) this.revision++;
      this.deformed=false;
      for (const a of [this.position,this.front,this.velocity,this.data]) a?.fill(0);
    }

    destroy() { this.events.abort(); this.clear(); }

    setSettings(options) {
      Object.assign(this.settings,options);
      if (!this.settings.enabled || this.settings.flowStrength===0) this.clear();
    }

    endStroke() {
      if (this.newStroke) return;
      this.newStroke=true;
      this.points.push({end:true,time:performance.now()*.001});
      this.onDirty();
    }

    move(event) {
      if (!this.settings.enabled || !this.settings.flowStrength || event.pointerType!=='mouse' || document.hidden) return;
      if (event.composedPath().some(n=>n.hasAttribute?.('data-optical-debug'))) {
        this.endStroke();
        return;
      }
      const box=this.host.getBoundingClientRect();
      if (!(box.width>0 && box.height>0)) return;
      const now=performance.now()*.001;
      const before=this.points.length-this.head;
      const append=p=>{
        const x=(p.clientX-box.left)/box.width, y=(p.clientY-box.top)/box.height;
        if (x<0 || x>1 || y<0 || y>1) {this.endStroke();return;}
        const stamp=p.timeStamp*.001;
        const time=Number.isFinite(stamp)&&Math.abs(stamp-now)<2 ? Math.min(stamp,now) : now;
        const last=this.points.at(-1) || this.latest;
        if (!this.newStroke && last && !last.end) {
          if (time<last.time || (last.x===x && last.y===y)) return;
          if (time===last.time && this.points.length>this.head) {
            last.x=x;last.y=y;return;
          }
        }
        this.points.push({x,y,time,start:this.newStroke});
        this.newStroke=false;
      };
      for (const p of event.getCoalescedEvents?.() || []) append(p);
      append(event);
      if (this.points.length-this.head>384) {
        this.head=this.points.length-384;
        this.points[this.head].start=true;
      }
      if (this.head>128) {this.points=this.points.slice(this.head);this.head=0;}
      if (this.points.length-this.head>before) this.onDirty();
    }

    resize(cssWidth,cssHeight) {
      if (!(cssWidth>0 && cssHeight>0)) return;
      const aspect=cssWidth/cssHeight;
      this.scaleX=Math.max(1,aspect);
      this.scaleY=Math.max(1,1/aspect);
      const n=Math.round(this.settings.elasticResolution)-1;
      const w=Math.min(144,Math.round(n*this.scaleX)+1);
      const h=Math.min(144,Math.round(n*this.scaleY)+1);
      if (w===this.width && h===this.height) return;

      const oldW=this.width, oldH=this.height;
      const resample=src=>{
        const dest=new Float32Array(w*h*2);
        if (!this.deformed || !src?.length) return dest;
        for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
          const u=x*(oldW-1)/(w-1), v=y*(oldH-1)/(h-1);
          const ix=Math.floor(u), iy=Math.floor(v), tx=u-ix, ty=v-iy;
          const a=2*(iy*oldW+ix), b=a+(ix<oldW-1?2:0);
          const c=a+(iy<oldH-1?2*oldW:0), d=c+b-a;
          for(let k=0;k<2;k++) dest[2*(y*w+x)+k]=
            (1-ty)*((1-tx)*src[a+k]+tx*src[b+k])+ty*((1-tx)*src[c+k]+tx*src[d+k]);
        }
        return dest;
      };
      this.velocity=resample(this.velocity);
      this.position=resample(this.position);
      this.front=resample(this.front);
      this.data=resample(this.data);
      this.width=w;
      this.height=h;
      this.revision++;
    }

    readContact(time) {
      const s=this.settings, oldX=this.contactX, oldY=this.contactY;
      let anchor=false;
      while (this.head<this.points.length && this.points[this.head].time<=time) {
        const p=this.points[this.head++], prev=this.latest;
        if (p.end || p.start || !prev) {
          this.latest=p.end ? null : p;
          this.rawVX=this.rawVY=0;
          this.inputVX=this.inputVY=0;
          this.cadence=dt;
          if (!p.end) {
            this.contactX=p.x;this.contactY=p.y;
            anchor=true;
          }
          continue;
        }
        const span=Math.max(.001,p.time-prev.time);
        this.cadence=Math.max(dt,Math.min(.066,span));
        this.rawVX=(p.x-prev.x)*this.scaleX/span;
        this.rawVY=(p.y-prev.y)*this.scaleY/span;
        this.latest=p;
      }
      const p=this.latest, next=this.points[this.head];
      let vx=0,vy=0,targetX=this.contactX,targetY=this.contactY;
      if (p) {
        vx=this.rawVX;vy=this.rawVY;targetX=p.x;targetY=p.y;
        if (next && !next.end && !next.start && next.time>p.time) {
          const span=next.time-p.time;
          const t=Math.max(0,Math.min(1,(time-p.time)/span));
          vx=(next.x-p.x)*this.scaleX/span;
          vy=(next.y-p.y)*this.scaleY/span;
          targetX+=(next.x-p.x)*t;targetY+=(next.y-p.y)*t;
        } else {
          const age=Math.max(0,time-p.time);
          const hold=this.cadence || dt;
          const retention=Math.max(0,1-Math.max(0,age-hold)/.020);
          vx*=retention;vy*=retention;
        }
      }
      const tracking=-Math.expm1(-dt/.016);
      this.contactX+=tracking*(targetX-this.contactX);
      this.contactY+=tracking*(targetY-this.contactY);
      this.fromX=anchor ? this.contactX : oldX;
      this.fromY=anchor ? this.contactY : oldY;
      const smoothing=-Math.expm1(-dt/(.001*s.elasticSmoothing));
      const magnitude=.73+Math.hypot(vx,vy);
      this.inputVX+=smoothing*(vx/magnitude-this.inputVX);
      this.inputVY+=smoothing*(vy/magnitude-this.inputVY);
    }

    step(milliseconds,cssWidth,cssHeight) {
      this.resize(cssWidth,cssHeight);
      if (!this.width || !this.active || milliseconds<=this.lastFrame) return;
      this.lastFrame=milliseconds;
      const now=milliseconds*.001;
      if (!Number.isFinite(this.clock)) this.clock=Math.min(now,this.points[this.head]?.time ?? now)-dt;
      const surplus=now-this.clock-dt*maxSteps;
      if (surplus>1e-7) this.skipStalledInterval(surplus);
      for(let n=0;n<maxSteps && this.clock+dt<=now+1e-9;n++) {
        this.clock+=dt;
        this.integrate(this.clock);
        if (!this.active) break;
      }
      if (!this.active) {
        if (this.deformed) {this.data.fill(0);this.revision++;}
        this.position.fill(0);this.front.fill(0);this.velocity.fill(0);
        this.deformed=false;this.clock=NaN;
        return;
      }
      const alpha=Math.max(0,Math.min(1,(now-this.clock)/dt));
      let nonzero=false;
      for(let i=0;i<this.data.length;i++) {
        const a=this.front[i];
        const value=a+alpha*(this.position[i]-a);
        this.data[i]=value;
        nonzero=nonzero || value!==0;
      }
      if (nonzero || this.deformed) this.revision++;
      this.deformed=nonzero;
    }
  }
  window.OpticalElasticPointer=OpticalElasticPointer;
})();

(() => {
  'use strict';

  const stepSeconds=1/120;

  class OpticalDistortionPointer extends window.OpticalElasticPointer {
    constructor(host,onDirty) {
      super(host,onDirty);
      Object.assign(this.settings,{wakeLength:1,wakeSmoothness:1,wakeDiffusion:1,wakeSaturation:1});
    }

    clear() {
      super.clear();
      this.drift?.fill(0);
      this.stroke=null;
      this.speed=0;
    }

    resize(width,height) {
      const oldWidth=this.width, oldHeight=this.height;
      super.resize(width,height);
      if (this.width!==oldWidth || this.height!==oldHeight) {
        this.drift=new Float32Array(this.data.length);
      }
    }


    follow(point) {
      const prev=this.latest;
      this.latest=point.end ? null : point;
      if (point.end || point.start || !prev) {
        this.flush();
        this.speed=0;
        return;
      }
      const dx=(point.x-prev.x)*this.scaleX, dy=(point.y-prev.y)*this.scaleY;
      const length=Math.hypot(dx,dy);
      if (length<1e-8) return;
      const duration=Math.max(.0001,Math.min(.08,point.time-prev.time));
      const instant=length/duration;
      const smoothing=.008+.023*this.settings.wakeSmoothness;
      this.speed+=(instant-this.speed)*(-Math.expm1(-duration/smoothing));
      const speedRatio=this.speed/(this.speed+.62*this.settings.wakeSaturation);
      const mass=length*(1.30-.54*speedRatio);
      const current=this.stroke;
      if (current && dx*current.tx+dy*current.ty>.96*length) {
        current.endX=point.x;
        current.endY=point.y;
        current.mass+=mass;
      } else {
        this.flush();
        this.stroke={x:prev.x,y:prev.y,endX:point.x,endY:point.y,tx:dx/length,ty:dy/length,mass};
      }
    }

    readStroke(time) {
      while (this.head<this.points.length && this.points[this.head].time<=time) {
        this.follow(this.points[this.head++]);
      }
      const p=this.latest, next=this.points[this.head];
      if (p && next && !next.start && !next.end && next.time>time && time>p.time) {
        const t=(time-p.time)/(next.time-p.time);
        this.follow({x:p.x+t*(next.x-p.x),y:p.y+t*(next.y-p.y),time});
      }
      this.flush();
    }

    flush() {
      const stroke=this.stroke;
      if (!stroke) return;
      this.stroke=null;
      const dx=(stroke.endX-stroke.x)*this.scaleX, dy=(stroke.endY-stroke.y)*this.scaleY;
      const length=Math.hypot(dx,dy);
      if (length<1e-8) return;
      const count=Math.max(1,Math.ceil(length/(.65*this.brushRadius())));
      const tx=dx/length, ty=dy/length;
      for (let i=0;i<count;i++) {
        const t=(i+.5)/count;
        this.deposit(stroke.x*this.scaleX+dx*t,stroke.y*this.scaleY+dy*t,tx,ty,stroke.mass/count);
      }
    }

    deposit(cx,cy,tx,ty,mass) {
      const s=this.settings, w=this.width, h=this.height;
      const cellX=this.scaleX/(w-1), cellY=this.scaleY/(h-1);
      const radius=this.brushRadius(), inverse=1/radius;
      const invFar=1/(.48+.31*s.flowRange), midRatio=.43;
      const amount=mass*s.flowStrength;
      const near=.275*amount, middle=.045*amount, far=.014*Math.sqrt(s.flowRange)*amount;
      const pending=this.velocity, drift=this.drift;
      const driftGain=Math.min(1,3.8*mass*inverse);
      for (let y=0;y<h;y++) {
        const dy=y*cellY-cy;
        for (let x=0;x<w;x++) {
          const dx=x*cellX-cx, tangent=dx*tx+dy*ty, normal=dy*tx-dx*ty;
          const along=tangent*inverse*1.19, across=normal*inverse;
          const radius2=along*along+across*across;
          const core=1/(1+radius2), shoulder=1/(1+radius2*midRatio*midRatio);
          const broad=1/(1+(tangent*tangent+normal*normal)*invFar*invFar);
          const local=near*core*core*core;
          const middleWeight=middle*midRatio*shoulder*shoulder;
          const broadWeight=far*invFar*broad*broad;
          const acrossShift=across*(local+middleWeight)+normal*broadWeight;
          const alongShift=along*(.18*local+.28*middleWeight)+.36*tangent*broadWeight;
          const i=2*(w*y+x);
          pending[i]+=tx*alongShift-ty*acrossShift;
          pending[i+1]+=ty*alongShift+tx*acrossShift;
          const blend=driftGain*shoulder*shoulder;
          drift[i]+=(.071*tx-drift[i])*blend;
          drift[i+1]+=(.071*ty-drift[i+1])*blend;
        }
      }
    }

    decayTime() {
      return .188*Math.pow(this.settings.wakeLength,.84)*(.94+.06*this.settings.wakeSmoothness);
    }

    limitSlope(field,a,b,maximum) {
      const dx=field[a]-field[b], dy=field[a+1]-field[b+1], squared=dx*dx+dy*dy;
      if (squared<=maximum*maximum) return false;
      const share=.5*(1-maximum/Math.sqrt(squared));
      field[a]-=share*dx;
      field[a+1]-=share*dy;
      field[b]+=share*dx;
      field[b+1]+=share*dy;
      return true;
    }

    integrate(time) {
      this.readStroke(time);
      const s=this.settings,w=this.width,h=this.height,stride=2*w;
      const gridX=(w-1)/this.scaleX, gridY=(h-1)/this.scaleY;
      const mixing=.0019*(.34+.66*s.wakeSmoothness)*s.wakeDiffusion*stepSeconds;
      let diffuseX=mixing*gridX*gridX, diffuseY=mixing*gridY*gridY;
      const safe=Math.min(1,.40/(diffuseX+diffuseY));
      diffuseX*=safe;
      diffuseY*=safe;
      const keep=Math.exp(-stepSeconds/this.decayTime());
      const driftKeep=Math.exp(-stepSeconds/(.12+.12*s.wakeLength));
      const release=-Math.expm1(-stepSeconds/(.009+.020*s.wakeSmoothness));
      const limit=this.displacementLimit();
      const maxSlopeX=this.gradientLimit/gridX,maxSlopeY=this.gradientLimit/gridY;
      const pos=this.position,out=this.front,pending=this.velocity,drift=this.drift;
      let peak=0;
      for (let y=0;y<h;y++) {
        const top=y ? -stride : 0, bottom=y<h-1 ? stride : 0;
        for (let x=0;x<w;x++) {
          const left=x ? -2 : 0, right=x<w-1 ? 2 : 0, i=2*(y*w+x);
          const vx=drift[i]*gridX*stepSeconds, vy=drift[i+1]*gridY*stepSeconds;
          const upX=vx>0 ? left : right, upY=vy>0 ? top : bottom;
          for (let k=i;k<i+2;k++) {
            const value=pos[k];
            const spread=diffuseX*(pos[k+left]+pos[k+right]-2*value)
              +diffuseY*(pos[k+top]+pos[k+bottom]-2*value);
            const transport=Math.abs(vx)*(pos[k+upX]-value)+Math.abs(vy)*(pos[k+upY]-value);
            out[k]=keep*(value+spread+transport)+pending[k]*release;
            pending[k]*=1-release;
            drift[k]*=driftKeep;
            peak=Math.max(peak,Math.abs(out[k]),Math.abs(pending[k]));
          }
          const length2=out[i]*out[i]+out[i+1]*out[i+1];
          if (length2>limit*limit) {
            const scale=limit/Math.sqrt(length2);
            out[i]*=scale;
            out[i+1]*=scale;
          }
          if (x) this.limitSlope(out,i,i-2,maxSlopeX);
          if (y) this.limitSlope(out,i,i-stride,maxSlopeY);
        }
      }
      this.front=pos;
      this.position=out;
      this.awake=peak>.0000015;
      if (!this.awake) drift.fill(0);
    }

    skipStalledInterval(seconds) {
      this.clock+=seconds;
      const keep=Math.exp(-seconds/this.decayTime());
      const driftKeep=Math.exp(-seconds/(.12+.12*this.settings.wakeLength));
      for (let i=0;i<this.position.length;i++) {
        this.position[i]=(this.position[i]+this.velocity[i])*keep;
        this.velocity[i]=0;
        this.drift[i]*=driftKeep;
      }
      this.front.set(this.position);
      while (this.head<this.points.length && this.points[this.head].time<=this.clock) {
        const p=this.points[this.head++];
        this.latest=p.end ? null : p;
      }
      const p=this.latest, next=this.points[this.head];
      if (p && next && !next.start && !next.end && p.time<this.clock) {
        const t=(this.clock-p.time)/(next.time-p.time);
        this.latest={x:p.x+t*(next.x-p.x),y:p.y+t*(next.y-p.y),time:this.clock};
      }
      this.speed=0;
    }
  }
  window.OpticalDistortionPointer=OpticalDistortionPointer;
})();

(() => {
  'use strict';

  const dt=1/120;
  function smooth(lo,hi,x) {
    const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));
    return t*t*(3-2*t);
  }

  class OpticalEnvelopePointer extends window.OpticalDistortionPointer {
    constructor(host,onDirty) {
      super(host,onDirty);
      this.settings.envelopeClarity=1;
    }

    clear() {
      super.clear();
      this.lens=null;
    }

    setSettings(options) {
      super.setSettings(options);
      if (this.lens) this.awake=true;
    }

    resize(width,height) {
      const oldW=this.width, oldH=this.height;
      super.resize(width,height);
      if (this.lens && (oldW!==this.width || oldH!==this.height)) this.awake=true;
    }

    startLens(point) {
      this.lens={x:point.x,y:point.y,previousX:point.x,previousY:point.y,vx:0,vy:0,opacity:0};
    }

    releaseLens() {
      if (!this.lens) return;
      this.applyLens(this.position);
      this.applyLens(this.front);
      this.lens=null;
    }

    follow(point) {
      if (point.end || point.start) this.releaseLens();
      super.follow(point);
      if (!point.end && !this.lens) this.startLens(point);
    }

    integrate(time) {
      super.integrate(time);
      const lens=this.lens, point=this.latest;
      if (!lens || !point) return;
      const smoothness=this.settings.wakeSmoothness;
      const tracking=-Math.expm1(-dt/(.010+.007*smoothness));
      const response=-Math.expm1(-dt/(.026+.016*smoothness));
      const vx=(point.x-lens.previousX)*this.scaleX/dt;
      const vy=(point.y-lens.previousY)*this.scaleY/dt;
      lens.vx+=response*(vx-lens.vx);
      lens.vy+=response*(vy-lens.vy);
      lens.previousX=point.x;
      lens.previousY=point.y;
      lens.x+=tracking*(point.x-lens.x);
      lens.y+=tracking*(point.y-lens.y);
      lens.opacity+=(1-lens.opacity)*(-Math.expm1(-dt/.070));
      const changing=1-lens.opacity>1e-4 || Math.abs(lens.vx)+Math.abs(lens.vy)>1e-4 ||
        Math.abs(lens.x-point.x)+Math.abs(lens.y-point.y)>1e-6;
      if (!changing) {
        lens.x=point.x; lens.y=point.y;
        lens.vx=lens.vy=0; lens.opacity=1;
      }
      this.awake=this.awake || changing;
    }

    skipStalledInterval(seconds) {
      const until=this.clock+seconds;
      let gap=false;
      for(let i=this.head;i<this.points.length && this.points[i].time<=until;i++) {
        if (this.points[i].end || this.points[i].start) gap=true;
      }
      if (gap) this.releaseLens();
      super.skipStalledInterval(seconds);
      const p=this.latest;
      if (!p) return;
      if (!this.lens) this.startLens(p);
      const lens=this.lens, damping=Math.exp(-seconds/.05);
      lens.x=lens.previousX=p.x; lens.y=lens.previousY=p.y;
      lens.vx*=damping; lens.vy*=damping;
    }

    step(milliseconds,width,height) {
      this.resize(width,height);
      if (!this.active || milliseconds<=this.lastFrame) return;
      super.step(milliseconds,width,height);
      if (!this.lens) return;
      this.applyLens(this.data);
      this.deformed=true;
      this.revision++;
    }
  }
  window.OpticalEnvelopePointer=OpticalEnvelopePointer;
})();

(() => {
  'use strict';

  const ease = x => {
    const t=Math.max(0,Math.min(1,x));
    return t*t*(3-2*t);
  };

  class OpticalSplitPointer extends window.OpticalEnvelopePointer {
    resize(width,height) {
      const shortSide=Math.max(1,Math.min(width,height));
      if (width!==this.cssWidth || height!==this.cssHeight) this.boundsRevision=-1;
      this.cssWidth=width;
      this.cssHeight=height;
      if (this.shortSide!==shortSide && this.lens) this.awake=true;
      this.shortSide=shortSide;
      super.resize(width,height);
    }

    brushRadius() {
      return Math.min(.28,(66+48*this.settings.flowRange)/this.shortSide);
    }

    displacementLimit() {
      const strength=this.settings.flowStrength;
      return Math.min(.265*this.brushRadius(),(19*Math.sqrt(strength)+3*strength)/this.shortSide);
    }

    get gradientLimit() { return .53; }

    step(milliseconds,width,height) {
      const revision=this.revision;
      super.step(milliseconds,width,height);
      if (this.revision===revision || !this.deformed) return;
      const w=this.width,h=this.height,field=this.data;
      const maxX=.60*this.scaleX/(w-1),maxY=.60*this.scaleY/(h-1);
      for(let pass=0;pass<6;pass++) {
        let changed=false;
        for(let n=0;n<w*h;n++) {
          const node=pass%2 ? w*h-1-n : n, i=2*node;
          if (node%w) changed=this.limitSlope(field,i,i-2,maxX) || changed;
          if (node>=w) changed=this.limitSlope(field,i,i-2*w,maxY) || changed;
        }
        if (!changed) break;
      }
    }

    deposit(cx,cy,tx,ty,mass) {
      super.deposit(cx,cy,tx,ty,mass*.19);
      const s=this.settings, radius=this.brushRadius();
      const pitchX=this.scaleX/(this.width-1), pitchY=this.scaleY/(this.height-1);
      const speed=this.speed*this.shortSide;
      const motion=speed/(speed+240*s.wakeSaturation);
      const alongRadius=radius*(.93+.16*motion), acrossRadius=radius;
      const reach=Math.max(alongRadius,acrossRadius);
      const x0=Math.max(0,Math.floor((cx-reach)/pitchX)), x1=Math.min(this.width-1,Math.ceil((cx+reach)/pitchX));
      const y0=Math.max(0,Math.floor((cy-reach)/pitchY)), y1=Math.min(this.height-1,Math.ceil((cy+reach)/pitchY));
      const pressure=ease((speed/s.wakeSaturation-110)/760);
      const gain=mass*s.flowStrength*(.29+.57*pressure), softCore=.22+.12*(1-.5*s.envelopeClarity);
      for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) {
        const dx=x*pitchX-cx, dy=y*pitchY-cy;
        const along=(dx*tx+dy*ty)/alongRadius, across=(dy*tx-dx*ty)/acrossRadius;
        const r2=along*along+across*across;
        if (r2>=1) continue;
        const fade=gain*(1-r2)*(1-r2);
        const lateral=fade*across/Math.sqrt(softCore*softCore+across*across);
        const forward=fade*.038*motion;
        const k=2*(y*this.width+x);
        this.velocity[k]+=tx*forward-ty*lateral;
        this.velocity[k+1]+=ty*forward+tx*lateral;
      }
    }

    applyLens(field) {
      const lens=this.lens;
      if (!field || !lens || !lens.opacity) return;
      const s=this.settings, radius=this.brushRadius();
      const speed=Math.hypot(lens.vx,lens.vy);
      const motion=speed/(speed+270*s.wakeSaturation/this.shortSide);
      const tx=speed>0 ? lens.vx/speed : 1, ty=speed>0 ? lens.vy/speed : 0;
      const stretch=1+.13*motion, reach=radius*stretch;
      const cx=lens.x*this.scaleX, cy=lens.y*this.scaleY;
      const pitchX=this.scaleX/(this.width-1), pitchY=this.scaleY/(this.height-1);
      const x0=Math.max(0,Math.floor((cx-reach)/pitchX)), x1=Math.min(this.width-1,Math.ceil((cx+reach)/pitchX));
      const y0=Math.max(0,Math.floor((cy-reach)/pitchY)), y1=Math.min(this.height-1,Math.ceil((cy+reach)/pitchY));
      const edge=.22+.20*s.envelopeClarity, gain=lens.opacity*s.flowStrength/this.shortSide;
      const limit=this.displacementLimit();
      for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) {
        const dx=(x*pitchX-cx)/radius, dy=(y*pitchY-cy)/radius;
        const along=(dx*tx+dy*ty)/stretch, across=dy*tx-dx*ty;
        const r=Math.sqrt(along*along+across*across);
        if (r>=1) continue;
        const mask=gain*(1-ease((r-edge)/(1-edge)));
        const forward=mask*((1.6+.45*motion)*along-.85*motion*across+.36*motion);
        const lateral=mask*((1.6+6.5*motion)*across+.85*motion*along);
        const k=2*(y*this.width+x);
        const sx=field[k]+tx*forward-ty*lateral, sy=field[k+1]+ty*forward+tx*lateral;
        const scale=Math.min(1,limit/Math.max(1e-12,Math.hypot(sx,sy)));
        field[k]=sx*scale;
        field[k+1]=sy*scale;
      }
    }
  }

  window.OpticalSplitPointer=OpticalSplitPointer;
})();

(() => {
  'use strict';
  const modules = ['substrate', 'ambient', 'geometry', 'transmission', 'caustics', 'texture'];
  const colorKeys = ['base', 'shadow', 'primary', 'secondary', 'highlight'];
  const defaults = () => ({
    x: 0, y: 0, coverage: 1, count: window.OpticalGeometry?.fields.length || 6, overlap: 1,
    ambient: 1, exposure: 1, caustic: 1, spread: 1, softness: 1, grain: 1, grainSize: 1,
    density: 1, angle: 45, noise: 1, dither: 1, seed: 317,
    colors: {base: '#080809', shadow: '#062540', primary: '#087fe8', secondary: '#13acff', highlight: '#c9f6ff'},
    modules: Object.fromEntries(modules.map(key => [key, true])), solo: '',
    fields: structuredClone(window.OpticalGeometry?.fields || [])
  });
  const vertex = `#version 300 es
  void main() {
    vec2 pos = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(pos*2.-1., 0., 1.);
  }`;
  function program(gl, fragment, synchronous=true) {
    const compiled = [];
    const result = gl.createProgram();
    try {
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type);
        compiled.push(shader);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (synchronous && !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
        gl.attachShader(result, shader);
      }
      gl.linkProgram(result);
      if (synchronous && !gl.getProgramParameter(result, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(result));
      return result;
    } catch (error) {
      gl.deleteProgram(result);
      throw error;
    } finally {
      for (const shader of compiled) gl.deleteShader(shader);
    }
  }
  function channels(hex) {
    return [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255);
  }
  const owner = document.currentScript;
  const fallbackURL = owner.dataset.fallback || new URL('phase-01.webp', owner.src || document.baseURI).href;
  const strengthUniforms = {
    morph:'uMorphStrength', flow:'uFlowStrength', caustic:'uCausticMotion',
    breathing:'uExposureMotion', transmission:'uTransmissionMotion', organic:'uOrganic'
  };
  const depthKeys = ['backMotion','backMotion','midMotion','frontMotion','midMotion','frontMotion'];
  const settingUniforms = ['coverage','overlap','ambient','exposure','caustic','spread','softness','grain','grainSize','density','angle','noise','dither'];
  const defaultMotion = () => ({
    enabled:true, playing:true, time:0, speed:1.4964, onset:2.1, organic:1.34,
    backMotion:1.3, midMotion:1.06, frontMotion:1.03,
    morph:1.52, flow:1.5, caustic:1.52, breathing:1.04, transmission:1.08,
    layers:[[.91,.99],[.93,.99],[1.02,1],[.94,1.04],[1.02,1.05],[1.01,1.02]].map(([speed,amplitude]) =>
      ({enabled:true, speed, amplitude, phaseAt:0, phaseValue:0}))
  });
  const defaultInteraction = enabled => ({
    enabled, mode:'split', strength:1.12, range:.3, wavelength:.085, propagation:.21, decay:.78,
    velocity:1, maxDisplacement:.009, exposure:.16, flowStrength:1.12, flowRange:1.14, flowInertia:1,
    rippleMix:0, elasticStiffness:132, elasticDamping:1.02, elasticCoupling:1, elasticResolution:32,
    elasticSmoothing:52, wakeLength:1, wakeSmoothness:1, wakeDiffusion:1, wakeSaturation:1,
    envelopeClarity:1.21, halftone:1, emulsion:1, grain:1
  });
  const noDrive = new Float32Array(24);
  function depthWeightedLayers(motion) {
    return motion.layers.map((layer,i) => ({...layer, amplitude:layer.amplitude*motion[depthKeys[i]]}));
  }
  function linkedPipeline(gl, shaderProgram) {
    const uniforms = {};
    const count = gl.getProgramParameter(shaderProgram,gl.ACTIVE_UNIFORMS);
    for (let i=0; i<count; i++) {
      const {name} = gl.getActiveUniform(shaderProgram,i);
      uniforms[name.replace(/\[0\]$/,'')] = gl.getUniformLocation(shaderProgram,name);
    }
    return {program:shaderProgram, uniforms, settingsVersion:-1, motionVersion:-1, interactionVersion:-1, width:0, height:0};
  }

  class OpticalExposure extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = '<style>:host{display:block;position:relative;overflow:hidden;background:#080809;pointer-events:none}canvas,img{display:block;position:absolute;inset:0;width:100%;height:100%}img{object-fit:cover;object-position:71% 78%}[hidden]{display:none}</style><img alt=""><canvas aria-hidden="true" hidden></canvas>';
      this.canvas = this.shadowRoot.querySelector('canvas');
      this.fallback = this.shadowRoot.querySelector('img');
      this.settings = defaults();
      this.motion = defaultMotion();
      this.interaction = defaultInteraction(true);
      this.sampleLayers = depthWeightedLayers(this.motion);
      this.settingsVersion = 0;
      this.motionVersion = 0;
      this.interactionVersion = 0;
      this.pointerVersion = -1;
      this.pointer = null;
      this.needsPointerRelease = false;
      this.hasMotion = true;
      this.canEvolve = true;
      this.pulse = new Float32Array(24);
      this.light = new Float32Array(24);
      this.pipelines = null;
      this.gridTexture = null;
      this.gridWidth = 0;
      this.gridHeight = 0;
      this.gridRevision = -1;
      this.frameId = null;
      this.lastFrame = null;
      this.framesDrawn = 0;
      this.occluded = false;
      this.inView = false;
      this.pageActive = true;
      this.quality = 1;
      this.foregroundPixelBudget = 0;
      this.foregroundFence = null;
      this.sampleStart = null;
      this.sampleFrames = 0;
      this.rippleFrames = 0;
      this.lastQualityChange = -Infinity;
      this.lastUpshift = -Infinity;
      this.recoveryDelay = 18000;
      this.prefersStatic = matchMedia('(prefers-reduced-motion: reduce)');
      this.finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
      this.coarsePointer = matchMedia('(pointer: coarse)');
      this.onPointerInput = () => {
        if (this.frameId===null && this.canRun()) this.frameId=requestAnimationFrame(this.tick);
      };
      this.tick = this.tick.bind(this);

    }
    connectedCallback() {
      if (this.events) return;
      this.events = new AbortController();
      const listen = (target, type, listener) => target.addEventListener(type, listener, {signal:this.events.signal});
      this.pageActive = true;
      this.inView = false;
      listen(this.canvas,'webglcontextlost',event => {
        event.preventDefault();
        this.cancelPaperCompile();
        this.releasePointer();
        this.stopLoop();
        this.pipelines = null;
        this.edges = null;
        this.gridTexture = null;
        this.showFallback();
      });
      listen(this.canvas,'webglcontextrestored',() => this.start());
      listen(this.prefersStatic,'change',() => this.refresh());
      listen(this.finePointer,'change',() => this.refresh());
      listen(this.coarsePointer,'change',() => this.refresh());
      listen(document,'visibilitychange',() => this.refresh());
      listen(window,'pagehide',() => { this.pageActive = false; this.refresh(); });
      listen(window,'pageshow',() => { this.pageActive = true; this.refresh(); });
      listen(window,'resize',() => this.measure());
      this.sizeObserver = new ResizeObserver(() => this.measure());
      this.sizeObserver.observe(this);
      this.viewObserver = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
        this.refresh();
      });
      this.viewObserver.observe(this);
      this.measure();
      this.start();
    }
    disconnectedCallback() {
      this.releasePointer();
      this.stopLoop();
      this.events?.abort();
      this.events = null;
      this.sizeObserver?.disconnect();
      this.viewObserver?.disconnect();
      if (this.hasAttribute('light-paper')) delete this.dataset.ready;
      this.releasePrograms();
    }
    releasePointer() {
      if (this.pointer) this.pointer.destroy();
      this.pointer=null;
      this.pointerVersion=-1;
      this.gridRevision=-1;
      this.needsPointerRelease=false;
    }
    syncPointer() {
      const Driver=window.OpticalSplitPointer;
      if (!this.isVisible() || !this.interaction.enabled || this.prefersStatic.matches ||
          !this.finePointer.matches || !Driver) {
        this.releasePointer();
        return;
      }
      if (this.pointer?.constructor!==Driver) {
        this.releasePointer();
        this.pointer=new Driver(this,this.onPointerInput);
      }
      if (this.pointerVersion!==this.interactionVersion) {
        this.pointer.setSettings(this.interaction);
        this.pointerVersion=this.interactionVersion;
      }
      this.pointer.resize?.(this.cssWidth,this.cssHeight);
    }
    cancelPaperCompile() {
      if (this.paperPoll) cancelAnimationFrame(this.paperPoll);
      if (this.paperProgram && !this.gl.isContextLost()) this.gl.deleteProgram(this.paperProgram);
      this.paperPoll=null;
      this.paperProgram=null;
    }
    releasePrograms() {
      this.cancelPaperCompile();
      if (this.pipelines) {
        for (const pipeline of new Set(Object.values(this.pipelines))) this.gl.deleteProgram(pipeline.program);
      }
      if (this.edges) this.gl.deleteTexture(this.edges);
      if (this.gridTexture) this.gl.deleteTexture(this.gridTexture);
      this.gridTexture=null;
      this.edges = null;
      this.pipelines = null;
    }
    showFallback() {
      if (!this.hasAttribute('light-paper') && !this.fallback.hasAttribute('src')) this.fallback.src = fallbackURL;
      this.fallback.hidden = false;
      this.canvas.hidden = true;
      this.dataset.ready = 'fallback';
    }
    start() {
      if (!this.isConnected || this.pipelines) return;
      try {
        const gl = this.gl = this.canvas.getContext('webgl2', {
          alpha:false, antialias:false, depth:false, stencil:false, powerPreference:'high-performance'
        });
        if (!gl || gl.isContextLost()) { this.showFallback(); return; }
        const debug=gl.getExtension('WEBGL_debug_renderer_info');
        const renderer=gl.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
        if (/swiftshader|llvmpipe|software rasterizer/i.test(renderer)) {
          this.showFallback();
          return;
        }
        this.tracePreparing ??= performance.now();
        const parallel=gl.getExtension('KHR_parallel_shader_compile');
        if (!this.paperProgram) {
          this.paperProgram=program(gl,window.makeOpticalFragment(this.hasAttribute('light-paper')),false);
          gl.flush();
          this.paperPoll=requestAnimationFrame(() => { this.paperPoll=null; this.start(); });
          return;
        }
        if (parallel && !gl.getProgramParameter(this.paperProgram,parallel.COMPLETION_STATUS_KHR)) {
          if (!this.paperPoll) this.paperPoll=requestAnimationFrame(() => { this.paperPoll=null; this.start(); });
          return;
        }
        if (!gl.getProgramParameter(this.paperProgram,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(this.paperProgram));
        this.pipelines={paper:linkedPipeline(gl,this.paperProgram)};
        this.paperProgram=null;
        this.gridTexture=gl.createTexture();
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D,this.gridTexture);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,1,1,0,gl.RG,gl.FLOAT,null);
        this.gridWidth=this.gridHeight=1;
        this.gridRevision=-1;
        this.edges = gl.createTexture();
        this.uploadGeometry();
        this.canvas.hidden = false;
        this.fallback.hidden = true;
        if (!this.pipelines.paper) this.dataset.ready = 'true';
        this.refresh();
      } catch (error) {
        this.releasePrograms();
        this.showFallback();
        console.error(error);
      }
    }
    measure() {
      const box = this.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1,2);
      if (box.width===this.cssWidth && box.height===this.cssHeight && ratio===this.dpr) return;
      this.cssWidth = box.width;
      this.cssHeight = box.height;
      this.dpr = ratio;
      this.refresh();
    }
    getSettings() { return structuredClone(this.settings); }
    setSettings(changes) {
      this.settings = {...this.settings, ...structuredClone(changes),
        colors:{...this.settings.colors,...changes.colors},
        modules:{...this.settings.modules,...changes.modules}};
      this.settingsVersion++;
      if (changes.fields) this.uploadGeometry();
      this.refresh();
      this.dispatchEvent(new Event('settingschange'));
    }
    uploadGrid(field) {
      if (!field.width || !field.height) return;
      const resized=field.width!==this.gridWidth || field.height!==this.gridHeight;
      if (!resized && (!field.deformed || field.revision===this.gridRevision)) return;
      const gl=this.gl;
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D,this.gridTexture);
      if (resized) {
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,field.width,field.height,0,gl.RG,gl.FLOAT,field.data);
        this.gridWidth=field.width;
        this.gridHeight=field.height;
      } else {
        gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,field.width,field.height,gl.RG,gl.FLOAT,field.data);
      }
      this.gridRevision=field.revision;
      gl.activeTexture(gl.TEXTURE0);
    }
    uploadGeometry() {
      if (!this.pipelines) return;
      const gl = this.gl, width = 1536, rows = 6;
      const data = new Float32Array(width*rows*2);
      this.settings.fields.slice(0,rows).forEach((field,row) => {
        for (let col=0;col<width;col++) {
          const x = -.35 + col/(width-1)*1.70;
          const index = 2*(row*width+col);
          data[index] = window.OpticalGeometry.evaluate(field.top,x);
          data[index+1] = window.OpticalGeometry.evaluate(field.bottom,x);
        }
      });
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,this.edges);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RG32F,width,rows,0,gl.RG,gl.FLOAT,data);
    }
    setOccluded(occluded) {
      if (this.occluded===occluded) return;
      this.occluded=occluded;
      this.refresh();
    }
    isVisible() {
      return this.pipelines && this.isConnected && this.inView && !this.occluded && this.pageActive && !document.hidden &&
        this.cssWidth>0 && this.cssHeight>0;
    }
    autonomousPlaying() {
      return this.motion.enabled && this.motion.playing && this.motion.speed>0 && this.canEvolve;
    }
    canRun() {
      return this.isVisible() && !this.prefersStatic.matches &&
        (this.autonomousPlaying() || this.pointer?.active || this.needsPointerRelease);
    }
    stopLoop() {
      if (this.frameId!==null) cancelAnimationFrame(this.frameId);
      this.clearForegroundFence();
      this.frameId=null;
      this.lastFrame=null;
      this.sampleStart=null;
      this.sampleFrames=0;
      this.rippleFrames=0;
    }
    refresh() {
      this.syncPointer();
      if (!this.canRun()) this.stopLoop();
      if (!this.autonomousPlaying()) this.lastFrame=null;
      if (this.isVisible()) this.render();
      if (this.canRun() && this.frameId===null) this.frameId=requestAnimationFrame(this.tick);
    }
    tick(now) {
      this.frameId=null;
      if (!this.canRun()) { this.stopLoop(); return; }
      if (this.autonomousPlaying()) {
        if (this.lastFrame!==null) this.motion.time+=Math.max(0,now-this.lastFrame)*.001*this.motion.speed;
        this.lastFrame=Math.max(this.lastFrame??now,now);
      } else {
        this.lastFrame=null;
      }
      if (this.introDrawn && !this.benchmarked && !this.foregroundPixelBudget) {
        this.benchmarkStart ??= now;
        this.benchmarkFrames=(this.benchmarkFrames ?? -1)+1;
        if (this.benchmarkFrames===3) {
          this.benchmarked=true;
          if (now-this.benchmarkStart>105) {
            this.stopLoop();
            this.releasePointer();
            this.releasePrograms();
            this.showFallback();
            return;
          }
        }
      }
      if (!this.foregroundPixelBudget && this.pointer?.active && this.pointer.step) {
        this.pointer.step(now,this.cssWidth,this.cssHeight);
      }
      this.adaptResolution(now);
      this.drawAnimationFrame(now);
      if (this.canRun()) this.frameId=requestAnimationFrame(this.tick);
      else this.stopLoop();
    }
    clearForegroundFence() {
      if (!this.foregroundFence) return;
      if (!this.gl.isContextLost()) this.gl.deleteSync(this.foregroundFence);
      this.foregroundFence=null;
    }
    drawAnimationFrame(now) {
      const gl=this.gl;
      if (this.foregroundFence) {
        if (this.foregroundPixelBudget && gl.clientWaitSync(this.foregroundFence,0,0)===gl.TIMEOUT_EXPIRED) {
          this.foregroundLimited=true;
          return;
        }
        this.clearForegroundFence();
      }
      this.render(now);
      if (this.foregroundPixelBudget) {
        this.foregroundFence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
        gl.flush();
      }
    }
    adaptResolution(now) {
      if (this.sampleStart===null) { this.sampleStart=now; return; }
      this.sampleFrames++;
      if (this.pointer?.active && this.autonomousPlaying()) this.rippleFrames++;
      const duration=now-this.sampleStart;
      if (duration<(this.firstSampleDone ? 1600 : 300)) return;
      this.firstSampleDone=true;
      const frameMs=duration/this.sampleFrames;
      const steps=[1,.85,.70,.55,.44,.35];
      const i=steps.indexOf(this.quality);
      const sustainedRipple=this.rippleFrames>this.sampleFrames*.70;
      const fluidMode=Boolean(this.pointer?.step);
      const slow=frameMs>(fluidMode || sustainedRipple ? 18.2 : 20) && i<steps.length-1;
      const recover=frameMs<17.7 && i>0 && now-this.lastQualityChange>this.recoveryDelay;
      if ((slow && now-this.lastQualityChange>3200) || recover) {
        const target=slow ? this.quality*Math.sqrt(15.8/frameMs) : steps[i-1];
        const next=slow ? (steps.find(level => level<=target) ?? steps[steps.length-1]) : target;
        this.quality=next;
        if (recover) this.lastUpshift=now;
        if (slow && now-this.lastUpshift<8000) this.recoveryDelay=Math.min(120000,this.recoveryDelay*2);
        this.lastQualityChange=now;
      }
      this.sampleStart=now;
      this.sampleFrames=0;
      this.rippleFrames=0;
    }
    uploadSettings(pipeline) {
      const {uniforms:u}=pipeline, gl=this.gl, s=this.settings;
      gl.uniform1i(u.uEdges??null,0);
      gl.uniform1i(u.uElasticGrid??null,1);
      gl.uniform2f(u.uOffset,s.x,s.y);
      for (const key of settingUniforms) {
        gl.uniform1f(u['u'+key[0].toUpperCase()+key.slice(1)]??null,s[key]);
      }
      gl.uniform1i(u.uSeed??null,s.seed);
      gl.uniform1i(u.uCount??null,Math.min(s.count,s.fields.length));
      gl.uniform1i(u.uSolo??null,modules.indexOf(s.solo)+1);
      gl.uniform1iv(u.uModules??null,modules.map(k=>Number(s.modules[k])));
      gl.uniform3fv(u.uColors??null,colorKeys.flatMap(k=>channels(s.colors[k])));
      pipeline.settingsVersion=this.settingsVersion;
    }
    drawBounds(width,height) {
      const insets=this.getDrawInsets?.();
      if (!insets) return {left:0, bottom:0, right:width, top:height};
      const scaleX=width/this.cssWidth, scaleY=height/this.cssHeight;
      return {
        left:Math.max(0,Math.floor(insets.left*scaleX)-1),
        bottom:Math.max(0,Math.floor(insets.bottom*scaleY)-1),
        right:Math.min(width,Math.ceil(width-insets.right*scaleX)+1),
        top:Math.min(height,Math.ceil(height-insets.top*scaleY)+1)
      };
    }
    render(now=performance.now()) {
      if (!this.pipelines || !this.cssWidth || !this.cssHeight) return;
      const m=this.motion;
      const live=m.enabled && this.hasMotion && !this.prefersStatic.matches && m.time>0;
      const grid=!this.foregroundPixelBudget && this.pointer?.step ? this.pointer : null;
      const pipeline=this.pipelines.paper;
      const adaptive=(live || (this.pipelines.paper && this.autonomousPlaying() && !this.prefersStatic.matches)) && m.playing && m.speed>0;
      const mobile=this.coarsePointer.matches && !this.finePointer.matches;
      const budget=mobile ? 1600000 : 5200000;
      const area=this.cssWidth*this.cssHeight;
      const liveDpr=Math.min(this.dpr, mobile ? 1.25 : 2, Math.sqrt(budget/area));
      const foregroundDpr=this.foregroundPixelBudget
        ? Math.sqrt(this.foregroundPixelBudget/area) : Infinity;
      const ratio=Math.min(adaptive ? liveDpr*this.quality : this.dpr,foregroundDpr);
      const width=Math.max(1,Math.floor(this.cssWidth*ratio));
      const height=Math.max(1,Math.floor(this.cssHeight*ratio));
      if (this.canvas.width!==width || this.canvas.height!==height) {
        this.canvas.width=width;
        this.canvas.height=height;
        this.gl.viewport(0,0,width,height);
      }
      const gl=this.gl;
      const clip=this.drawBounds(width,height);
      if (clip.right<=clip.left || clip.top<=clip.bottom) return;
      const drawRect=(left,bottom,right,top)=>{
        left=Math.max(clip.left,left);
        bottom=Math.max(clip.bottom,bottom);
        const w=Math.min(clip.right,right)-left, h=Math.min(clip.top,top)-bottom;
        if (w<=0 || h<=0) return;
        gl.scissor(left,bottom,w,h);
        gl.drawArrays(gl.TRIANGLES,0,3);
      };
      if (this.drawEpoch != null && !this.introDrawn && this.canRun()) {
        const elapsed=performance.now()-this.drawEpoch;
        if (this.coldTrace == null) this.coldTrace = elapsed>485 || performance.now()-this.tracePreparing>178;
        if (this.coldTrace && elapsed < 1670 && scrollY < 12 && !this.tracingTouch) return;
      }
      this.introDrawn=true;
      const frame={width,height,grid,live};
      if (grid) this.uploadGrid(grid);
      if (live) window.OpticalGeometry.sampleMotion(m.time,this.sampleLayers,this.pulse,this.light,m.onset);
      this.bindPipeline(pipeline,frame);
      gl.enable(gl.SCISSOR_TEST);
      drawRect(clip.left,clip.bottom,clip.right,clip.top);
      gl.disable(gl.SCISSOR_TEST);
      ++this.framesDrawn;
      if (this.pipelines.paper && this.dataset.ready!=='true') this.dataset.ready='true';
    }
    bindPipeline(pipeline,{width,height,grid,live}) {
      const gl=this.gl, u=pipeline.uniforms, m=this.motion;
      gl.useProgram(pipeline.program);
      if (grid || this.pipelines.paper) {
        gl.uniform1i(u.uElasticMoving,Number(Boolean(grid?.deformed)));
        if (u.uSplitReach) gl.uniform1f(u.uSplitReach,grid?.brushRadius() ?? 0);
      }
      if (pipeline.width!==width || pipeline.height!==height) {
        gl.uniform2f(u.uResolution,width,height);
        pipeline.width=width;
        pipeline.height=height;
      }
      if (pipeline.settingsVersion!==this.settingsVersion) this.uploadSettings(pipeline);
      if (pipeline.motionVersion!==this.motionVersion) {
        for (const [key,name] of Object.entries(strengthUniforms)) gl.uniform1f(u[name]??null,m[key]);
        gl.uniform3fv(u.uLayerMotion??null,m.layers.flatMap(l=>[Number(l.enabled),l.speed,l.amplitude]));
        pipeline.motionVersion=this.motionVersion;
      }
      if (pipeline.interactionVersion!==this.interactionVersion) {
        const state=this.interaction;
        gl.uniform1f(u.uEnvelopeOptics??null,3+22*state.envelopeClarity);
        gl.uniform1f(u.uRippleExposure??null,state.exposure);
        gl.uniform3f(u.uMaterialCoupling??null,state.halftone,state.emulsion,state.grain);
        pipeline.interactionVersion=this.interactionVersion;
      }
      gl.uniform1i(u.uMotionEnabled??null,Number(live));
      gl.uniform1f(u.uTime??null,live ? m.time : 0);
      if (live && window.OpticalGeometry.sampleMotion) {
        gl.uniform4fv(u.uLayerPulse??null,this.pulse);
        gl.uniform4fv(u.uLayerLight??null,this.light);
      } else if (grid) {
        gl.uniform4fv(u.uLayerPulse??null,noDrive);
        gl.uniform4fv(u.uLayerLight??null,noDrive);
      }
    }
  }
  if (!customElements.get('optical-exposure')) customElements.define('optical-exposure',OpticalExposure);
})();

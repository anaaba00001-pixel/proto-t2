"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Environment, Float, useGLTF } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function TrailModel() {
  const { scene } = useGLTF("/object_0.glb");
  const model = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!model.current) return;
    model.current.rotation.y += delta * 0.18;
    model.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.16} floatIntensity={0.35}>
      <group ref={model} scale={2.25}>
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </Float>
  );
}

useGLTF.preload("/object_0.glb");

const essentials = [
  { icon: "⌁", title: "خطّط للمسار", text: "اختر مسارًا يناسب لياقتك، وراجع الطقس ووقت الغروب قبل الانطلاق." },
  { icon: "◒", title: "احمل الأساسيات", text: "ماء كافٍ، وجبة خفيفة، واقي شمس، إسعافات أولية وخريطة دون اتصال." },
  { icon: "♧", title: "اترك المكان أجمل", text: "التزم بالمسار، لا تترك أثرًا خلفك، واحترم الحياة الفطرية." },
];

export default function Home() {
  return (
    <div dir="rtl" className="site-shell">
      <section className="hero" id="home">
        <div className="topo topo-one" />
        <div className="topo topo-two" />
        <div className="hero-copy">
          <span className="eyebrow">دليلك للمشي في الطبيعة</span>
          <h1>كل درب<br /><em>يحكي قصة</em></h1>
          <p>اخرج من ضجيج المدينة، تنفّس بعمق، واكتشف جمال المسارات خطوة بخطوة.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#routes">اكتشف المسارات</a>
            <a className="text-link" href="#guide">جهّز رحلتك <span>↙</span></a>
          </div>
          <div className="trail-note"><b>01</b><span>ابدأ بخطوة<br />والقمة أقرب مما تظن</span></div>
        </div>
        <div className="model-wrap" aria-label="مجسم ثلاثي الأبعاد لمعدات الهايكنق">
          <Canvas camera={{ position: [0, 0.1, 7], fov: 32 }} dpr={[1, 1.6]}>
            <ambientLight intensity={1.8} />
            <directionalLight position={[4, 6, 5]} intensity={4} color="#ffffff" />
            <directionalLight position={[-4, 1, -3]} intensity={2} color="#00B7B5" />
            <TrailModel />
            <Environment preset="park" environmentIntensity={0.7} />
          </Canvas>
        </div>
        <div className="scroll-cue"><span /> مرّر للاستكشاف</div>
      </section>

      <section className="intro" id="routes">
        <span className="section-kicker">لماذا الهايكنق؟</span>
        <div className="intro-grid">
          <h2>الطبيعة<br />تعيدك إليك</h2>
          <div>
            <p>الهايكنق ليس سباقًا للوصول إلى القمة. هو مساحة تستعيد فيها هدوءك، تختبر قدرتك، وترى العالم من زاوية جديدة.</p>
            <div className="stats">
              <div><strong>01</strong><span>اختر وجهتك</span></div>
              <div><strong>02</strong><span>جهّز حقيبتك</span></div>
              <div><strong>03</strong><span>امشِ بوعي</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="guide" id="guide">
        <div className="guide-heading">
          <span className="section-kicker light">قبل أن تنطلق</span>
          <h2>استعدّ للدرب</h2>
          <p>رحلة آمنة تبدأ بتحضير بسيط وقرار واعٍ.</p>
        </div>
        <div className="cards">
          {essentials.map((item, index) => (
            <article key={item.title}>
              <span className="card-number">0{index + 1}</span>
              <i>{item.icon}</i>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="quote">
        <span>على مهل</span>
        <blockquote>“ليس الهدف أن تصل أولًا،<br />بل أن تعود <em>أكثر حياة.</em>”</blockquote>
        <a href="#home">ابدأ رحلتك اليوم</a>
      </section>
    </div>
  );
}

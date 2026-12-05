export const destination = "https://msr.anaaba00001.workers.dev/";
const text = (text:string) => [{type:"paragraph" as const,text,spans:[],direction:"rtl" as const}];
export const copy = {
 hero: {
  heading:text("وين دربك؟"), subheading:text("وراء الجبل وش فيه؟"),
  body:text("شِعب هادئ، أو مطلّ على حائل؟"),
  button_link:{link_type:"Web",url:destination}, button_text:"افتح خريطة حائل",
  second_heading:text("تخيّل أول خطوة"),
  second_body:text("لو طلعت مع أول ضوء، تفضّل تمشي بين صخور أجا أو تترك أول أثر على رمل النفود؟")
 },
 sky_dive:{sentence:"كل درب له حكاية",flavor:"blackCherry"},
 carousel:{heading:text("وش ودّك تشوف؟"),price_copy:text("استكشف الأماكن على الخريطة")},
 alternating_text:{text_group:[
  {heading:text("من فوق أجا"),body:text("من تحت تشوف الجبل. من فوق، كيف بتشوف حائل؟ دور على مطلّ يستاهل وقفة.")},
  {heading:text("بين صخرتين"),body:text("أحيانًا أجمل ما في المشوار منعطف ما تشوفه من بعيد. قرّب الخريطة وتتبّع الشِّعاب بين الجبال.")},
  {heading:text("على طرف النفود"),body:text("مع آخر ضوء، يطول ظلّ كل كثيب. أيّ جهة تختار عشان تشوف الغروب؟")}
 ]},
 big_text:{}
};

/* ============================================================
   Joy Family Learning · 数学核心概念数据索引
   统一维护：专题列表、专题颜色、分数学习地图（4 阶段 · 10 模块 · 56 概念）
   status: 'ready' = 已有教学内容；'planned' = 建设中
   href  : 相对于 concepts/fractions/ 目录的教学页面或锚点
   ============================================================ */

const MATH_TOPICS = [
  { id:'number-sense', zh:'数感与位值',     en:'Number Sense & Place Value',     color:'#397AB5', text:'#2D6291', status:'soon',
    desc:'十进制结构、数的读写与比较、估算与四舍五入——一切运算的地基。' },
  { id:'operations',   zh:'整数四则运算',   en:'Whole Number Operations',        color:'#699D38', text:'#4A7127', status:'soon',
    desc:'加减乘除的意义、算法与运算关系，竖式背后的道理。' },
  { id:'factors',      zh:'因数与倍数',     en:'Factors & Multiples',            color:'#8561BE', text:'#6A4B9E', status:'soon',
    desc:'因数、倍数、质数与分解质因数，为分数运算做好准备。' },
  { id:'fractions',    zh:'分数',           en:'Fractions',                      color:'#D69C14', text:'#8F6A00', status:'ready', href:'fractions/index.html',
    desc:'分数的意义、等值与比较、加减、乘除——4 个阶段、10 个模块、56 个核心概念。' },
  { id:'decimals',     zh:'小数',           en:'Decimals',                       color:'#DF7850', text:'#B34A24', status:'soon',
    desc:'小数与分数、位值的联系，小数的比较与四则运算。' },
  { id:'ratio',        zh:'比、比例与百分数', en:'Ratios, Proportions & Percents', color:'#168E91', text:'#116F72', status:'soon',
    desc:'比值、单位率、比例推理与百分数的生活应用。' },
  { id:'integers',     zh:'整数与实数',     en:'Integers & Real Numbers',        color:'#497DA8', text:'#3A6587', status:'soon',
    desc:'负数、绝对值、有理数与实数，数轴上的大小与运算。' },
  { id:'algebra',      zh:'代数式与运算律', en:'Expressions & Properties',       color:'#8270B2', text:'#675694', status:'soon',
    desc:'用字母表示数、代数式求值与化简、运算律的推广。' },
  { id:'equations',    zh:'方程与不等式',   en:'Equations & Inequalities',       color:'#B45D85', text:'#9C456D', status:'soon',
    desc:'等号的意义、天平模型、解方程与不等式。' },
  { id:'functions',    zh:'函数与图像',     en:'Functions & Graphs',             color:'#278D9D', text:'#1E717E', status:'soon',
    desc:'变量关系、坐标系、线性函数与图像解读。' },
  { id:'geometry',     zh:'几何与测量',     en:'Geometry & Measurement',         color:'#AF783A', text:'#8F5F27', status:'soon',
    desc:'图形性质、周长面积体积、角度与测量单位。' },
  { id:'data',         zh:'数据与概率',     en:'Data & Probability',             color:'#638B57', text:'#4E7244', status:'soon',
    desc:'统计图表、数据分析与简单概率。' },
];

/* ---------- 分数学习地图 ---------- */
const FRACTIONS_MAP = {
  topicId: 'fractions',
  stages: [
    { no:1, zh:'认识分数', en:'Understanding Fractions', grades:'建议 3-4 年级',
      modules:[
        { no:1, zh:'分数的意义', en:'Meaning of Fractions', grade:'3 年级', concepts:[
          { code:'1.1', zh:'平均分与公平分享',       en:'Equal Sharing',                    status:'planned' },
          { code:'1.2', zh:'认识单位分数',           en:'Unit Fractions',                   status:'planned' },
          { code:'1.3', zh:'分数的读法与写法',       en:'Reading & Writing Fractions',      status:'ready', href:'meaning.html#understand' },
          { code:'1.4', zh:'分子与分母的含义',       en:'Numerator & Denominator',          status:'ready', href:'meaning.html#understand' },
          { code:'1.5', zh:'用面积模型认识分数',     en:'Fractions with Area Models',       status:'ready', href:'f1-5.html', isNew:true },
          { code:'1.6', zh:'用集合模型认识分数',     en:'Fractions of a Set',               status:'planned' },
          { code:'1.7', zh:'数轴上的分数',           en:'Fractions on the Number Line',     status:'ready', href:'meaning.html#see' },
        ]},
        { no:2, zh:'分数与整体', en:'Fractions & the Whole', grade:'3-4 年级', concepts:[
          { code:'2.1', zh:'同样的分数，不同的整体', en:'Same Fraction, Different Wholes',  status:'planned' },
          { code:'2.2', zh:'求整体的几分之几',       en:'Fraction of a Quantity',           status:'planned' },
          { code:'2.3', zh:'由部分求整体',           en:'Finding the Whole',                status:'planned' },
          { code:'2.4', zh:'分数与除法的关系',       en:'Fractions as Division',            status:'ready', href:'meaning.html#understand' },
        ]},
        { no:3, zh:'真分数、假分数与带分数', en:'Proper, Improper & Mixed', grade:'4 年级', concepts:[
          { code:'3.1', zh:'真分数与假分数',         en:'Proper & Improper Fractions',      status:'ready', href:'meaning.html#understand' },
          { code:'3.2', zh:'认识带分数',             en:'Mixed Numbers',                    status:'ready', href:'meaning.html#understand' },
          { code:'3.3', zh:'假分数化带分数',         en:'Improper to Mixed',                status:'ready', href:'meaning.html#understand' },
          { code:'3.4', zh:'带分数化假分数',         en:'Mixed to Improper',                status:'planned' },
          { code:'3.5', zh:'数轴上的假分数与带分数', en:'Improper & Mixed on Number Lines', status:'ready', href:'meaning.html#see' },
        ]},
      ]},
    { no:2, zh:'等值与比较', en:'Equivalence & Comparison', grades:'建议 4-5 年级',
      modules:[
        { no:4, zh:'等值分数', en:'Equivalent Fractions', grade:'4 年级', concepts:[
          { code:'4.1', zh:'用图形发现等值分数',     en:'Seeing Equivalent Fractions',      status:'ready', href:'equivalence.html#see' },
          { code:'4.2', zh:'等值分数：分子分母同乘', en:'Generating Equivalents (×)',       status:'ready', href:'equivalence.html#understand' },
          { code:'4.3', zh:'等值分数：分子分母同除', en:'Generating Equivalents (÷)',       status:'ready', href:'equivalence.html#understand' },
          { code:'4.4', zh:'最大公因数',             en:'Greatest Common Factor',           status:'ready', href:'equivalence.html#understand' },
          { code:'4.5', zh:'约分与最简分数',         en:'Simplest Form',                    status:'ready', href:'equivalence.html#understand' },
          { code:'4.6', zh:'最小公倍数',             en:'Least Common Multiple',            status:'planned' },
          { code:'4.7', zh:'通分与最小公分母',       en:'Common Denominators & the LCD',    status:'ready', href:'equivalence.html#understand' },
        ]},
        { no:5, zh:'分数的比较与排序', en:'Comparing & Ordering', grade:'4-5 年级', concepts:[
          { code:'5.1', zh:'同分母分数比较',         en:'Compare: Same Denominator',        status:'ready', href:'equivalence.html#understand' },
          { code:'5.2', zh:'同分子分数比较',         en:'Compare: Same Numerator',          status:'ready', href:'equivalence.html#understand' },
          { code:'5.3', zh:'用基准数比较',           en:'Compare with Benchmarks',          status:'ready', href:'equivalence.html#understand' },
          { code:'5.4', zh:'通分比较任意分数',       en:'Compare with Common Denominators', status:'ready', href:'equivalence.html#understand' },
          { code:'5.5', zh:'分数的排序与数轴定位',   en:'Ordering Fractions',               status:'planned' },
        ]},
      ]},
    { no:3, zh:'分数加减', en:'Addition & Subtraction', grades:'建议 4-5 年级',
      modules:[
        { no:6, zh:'同分母加减', en:'Like Denominators', grade:'4 年级', concepts:[
          { code:'6.1', zh:'用单位分数理解加减',     en:'Adding Unit Fractions',            status:'ready', href:'add-subtract.html#see' },
          { code:'6.2', zh:'同分母分数加法',         en:'Add: Like Denominators',           status:'ready', href:'add-subtract.html#understand' },
          { code:'6.3', zh:'同分母分数减法',         en:'Subtract: Like Denominators',      status:'ready', href:'add-subtract.html#understand' },
          { code:'6.4', zh:'结果的化简与检验',       en:'Simplify & Check Results',         status:'ready', href:'add-subtract.html#understand' },
        ]},
        { no:7, zh:'异分母与带分数加减', en:'Unlike Denominators & Mixed Numbers', grade:'5 年级', concepts:[
          { code:'7.1', zh:'为什么要通分',           en:'Why Common Denominators',          status:'ready', href:'add-subtract.html#see' },
          { code:'7.2', zh:'异分母分数加法',         en:'Add: Unlike Denominators',         status:'ready', href:'add-subtract.html#see' },
          { code:'7.3', zh:'异分母分数减法',         en:'Subtract: Unlike Denominators',    status:'ready', href:'add-subtract.html#see' },
          { code:'7.4', zh:'带分数加法',             en:'Add Mixed Numbers',                status:'ready', href:'add-subtract.html#understand' },
          { code:'7.5', zh:'带分数减法与借 1',       en:'Subtract Mixed Numbers',           status:'ready', href:'add-subtract.html#understand' },
          { code:'7.6', zh:'分数加减的估算',         en:'Estimating Sums & Differences',    status:'planned' },
          { code:'7.7', zh:'分数加减应用题',         en:'Word Problems',                    status:'ready', href:'add-subtract.html#apply' },
          { code:'7.8', zh:'加法运算律在分数中的应用', en:'Properties of Addition',         status:'planned' },
        ]},
      ]},
    { no:4, zh:'分数乘除与应用', en:'Multiplication, Division & Applications', grades:'建议 5-6 年级及以上',
      modules:[
        { no:8, zh:'分数乘法', en:'Multiplying Fractions', grade:'5 年级', concepts:[
          { code:'8.1', zh:'整数乘分数的意义',       en:'Meaning of Multiplying by a Fraction', status:'planned' },
          { code:'8.2', zh:'分数乘整数',             en:'Multiply by Whole Numbers',        status:'planned' },
          { code:'8.3', zh:'分数乘分数与面积模型',   en:'Multiply with Area Models',        status:'ready', href:'multiply-divide.html#see' },
          { code:'8.4', zh:'乘法法则与先约分',       en:'The Rule & Simplifying First',     status:'ready', href:'multiply-divide.html#understand' },
          { code:'8.5', zh:'带分数乘法',             en:'Multiply Mixed Numbers',           status:'planned' },
          { code:'8.6', zh:'乘积大小的判断',         en:'Estimating the Product',           status:'ready', href:'multiply-divide.html#understand' },
          { code:'8.7', zh:'求一个数的几分之几',     en:'Fraction of a Number',             status:'planned' },
        ]},
        { no:9, zh:'分数除法', en:'Dividing Fractions', grade:'5-6 年级', concepts:[
          { code:'9.1', zh:'除法的意义：里面有几个', en:'Division as "How Many Fit"',       status:'ready', href:'multiply-divide.html#see' },
          { code:'9.2', zh:'倒数',                   en:'Reciprocals',                      status:'ready', href:'multiply-divide.html#understand' },
          { code:'9.3', zh:'整数除以单位分数',       en:'Divide by Unit Fractions',         status:'ready', href:'multiply-divide.html#see' },
          { code:'9.4', zh:'分数除以分数',           en:'Divide Fractions by Fractions',    status:'planned' },
          { code:'9.5', zh:'为什么除以分数等于乘倒数', en:'Why Invert & Multiply',          status:'ready', href:'multiply-divide.html#understand' },
          { code:'9.6', zh:'带分数除法',             en:'Divide Mixed Numbers',             status:'planned' },
        ]},
        { no:10, zh:'分数的综合应用', en:'Putting It All Together', grade:'6 年级及以上', concepts:[
          { code:'10.1', zh:'分数四则混合运算',      en:'Mixed Operations',                 status:'planned' },
          { code:'10.2', zh:'分数、小数与百分数的联系', en:'Fractions, Decimals & Percents', status:'planned' },
          { code:'10.3', zh:'分数综合应用题',        en:'Multi-step Word Problems',         status:'planned' },
        ]},
      ]},
  ],
};

/* ---------- 工具函数 ---------- */
function topicById(id){ return MATH_TOPICS.find(t => t.id === id); }

function fractionsConceptList(){
  const list = [];
  FRACTIONS_MAP.stages.forEach(s => s.modules.forEach(m => m.concepts.forEach(c =>
    list.push(Object.assign({ stage:s, module:m }, c)))));
  return list;
}

function fractionsStats(){
  const all = fractionsConceptList();
  return {
    stages: FRACTIONS_MAP.stages.length,
    modules: FRACTIONS_MAP.stages.reduce((n,s) => n + s.modules.length, 0),
    concepts: all.length,
    ready: all.filter(c => c.status === 'ready').length,
  };
}

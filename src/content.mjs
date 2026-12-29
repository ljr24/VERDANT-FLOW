export const github = 'https://github.com/ljr24/VERDANT-FLOW';
export const brand = 'VERDANT FLOW';
export const slogan = 'Like water, where life flourishes.';

// Personal portfolio chapters split into Study (学业) and Life (生活).
const chapters = [
  ['YUEWEI', 'c8b496', 'Life', '阅微书录 · 百本阅读计划。「走出许久，回头看，我的根终究是中国文化。」', 'https://bookself-myself-share-d6gkzhkj092770ddb.webapps.tcloudbase.com/#archive'],
  ['SOCIAL MEMORY', '9ab08e', 'Life', '爱人如爱花，让关系自然生长。一本陪你珍藏重要之人的水彩立体花册——轻轻收存日常里的只言片语、照片与纪念日，在需要时给你贴心的关怀提醒与回复灵感，让每一段珍贵关系都有迹可循。（网盘提取码：epf8）', 'https://pan.baidu.com/s/1uA1CMqgvnqNI2vJ3l9FK7g?pwd=epf8', '/assets/videos/social-memory.mp4'],
  ['LIVE2D AUTORIG', 'c9533e', 'Study', '一张插画，如何变成能回应你的 Live2D 角色？基于开源项目 Live2D AutoRig，我用 AI 拆分图层、补绘遮挡区域，再用脚本自动生成网格和动作绑定，逐帧校正表情与姿态。打开示例《红叶·水镜》，按 M 让角色的目光跟随指针，双击画面收伞或撑伞。', 'https://verdant-flow-myself-share-d6gkzhkj092770ddb.webapps.tcloudbase.com/momiji/index.html', '/assets/videos/momiji.mp4'],
  ['The Dream', 'b7c6a6', 'Life', 'What if pain could be kept outside a dream? Imagining a refuge and understanding the tenderness and cost behind every wish.'],
  ['The Subjects', '9cbbc1', 'Study', 'Beyond the promise of peace, responsibility begins when we see the people and stories inside every number.'],
  ['Awakening', 'c1b49f', 'Life', 'A future cannot be given without the freedom to choose it. Waking returns uncertainty and possibility to the people who live with them.'],
  ['Horizon', '95afc4', 'Study', 'Another question remains overhead. Beyond the boundaries we know, the sky persists as an unfinished experiment.'],
  ['Intersection', 'b4a7bd', 'Life', 'Paths that separated meet again. Shared history survives disagreement and shapes the next decision.'],
  ['Ascent', 'b7c4d1', 'Study', 'All eyes turn toward the same sky. Progress rises on accumulated labor, curiosity, and belief.'],
  ['Parting', 'b2afc8', 'Life', 'To have travelled together is not to share the final destination. At the threshold, devotion and refusal are two sides of care.'],
  ['Daybreak', 'd6b990', 'Study', 'A pause in the ascent: morning returns us to the world below and asks what remains worth protecting.'],
  ['Farewell', 'a3b8d5', 'Life', 'At last, the imagined distance becomes a view. Discovery opens a world and leaves another behind.'],
  ['Belonging', 'b5c8bc', 'Life', 'Those who remain must also find a way forward. Belonging is the possibility of being understood by another person.'],
  ['The Way Forward', 'c7bba6', 'Study', 'The future begins with a hand offered to someone beside you: care, consequence, and the work that continues.']
];
const files = ['Avg_38_i04.png','Avg_38_i09.png','Avg_38_i03.png','Avg_29_i06.png','Avg_29_i03.png','Avg_29_i07.png','Avg_29_i10.png','Avg_38_i06.png','Avg_38_i10.png','Avg_38_i08.png','Avg_29_i12.png','Avg_38_i12.png','Avg_38_i05.png','Avg_38_i13.png'];
export const studies = chapters.map(([name, uiColor, tags, description, projectURL, demoVideo], index) => {
  const number = String(index + 1).padStart(2, '0');
  const slug = name === 'LIVE2D AUTORIG' ? 'momiji' : name.toLowerCase().replaceAll(' ', '-');
  const thumbnail = `/assets/rhine/${number}.png`;
  return {
    id: `work-${number}`, name, slug, description, uiColor, tags,
    clientName: 'VERDANT FLOW', completionDate: '2026-10-14T00:00:00.000Z',
    priority: index + 1, projectURL: projectURL || github, demoVideo: demoVideo || '',
    projectLogo: { url: '/assets/daily/wordmark.png', width: 400, height: 200 },
    video: { url: thumbnail, thumbnail }
  };
});

export default function Skills() {
  const technicalSkills = [
    { name: 'C/C++', level: 95, color: 'from-blue-500 to-blue-600' },
    { name: 'Python', level: 90, color: 'from-green-500 to-green-600' },
    { name: 'Android驱动', level: 95, color: 'from-purple-500 to-purple-600' },
    { name: 'Linux内核', level: 90, color: 'from-yellow-500 to-yellow-600' },
    { name: 'AI编程', level: 85, color: 'from-pink-500 to-pink-600' },
  ];

  const businessSkills = [
    { icon: '✍️', title: '文案写作', desc: '10万+阅读量爆款经验' },
    { icon: '🎬', title: '短视频制作', desc: '百万级播放量作品' },
    { icon: '📊', title: 'PPT制作', desc: '专业级演示设计' },
    { icon: '📝', title: '简历优化', desc: '简历美化与优化' },
    { icon: '📱', title: '公众号运营', desc: '自媒体内容创作' },
    { icon: '💡', title: 'AI技术变现', desc: '技术商业化落地' },
  ];

  const managementSkills = [
    '技术团队管理',
    '项目风险评估',
    '技术方向规划',
    '团队创新推动',
    '技术分享培训',
    '应届生培养',
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            专业技能
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            深入研究AI与技术融合,专注自媒体变现路径
          </p>
        </div>

        {/* 技术技能 */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <span className="text-3xl">💻</span>
            技术能力
          </h3>
          <div className="space-y-6">
            {technicalSkills.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                  <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 商业技能 */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <span className="text-3xl">🚀</span>
            商业技能
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessSkills.map((skill, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{skill.icon}</div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{skill.title}</h4>
                <p className="text-gray-600 dark:text-gray-400">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 管理技能 */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <span className="text-3xl">👥</span>
            管理能力
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {managementSkills.map((skill, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-800 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-900 dark:text-white font-medium">{skill}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

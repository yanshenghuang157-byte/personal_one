import Image from 'next/image';

export default function Contact() {
  const contactMethods = [
    {
      icon: '💬',
      title: '微信',
      value: 'Ys_hzb',
      link: null,
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '📝',
      title: 'CSDN',
      value: 'rj_ys',
      link: 'https://blog.csdn.net/rj_ys',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: '💻',
      title: 'Github',
      value: 'yanshenghuang157-byte',
      link: 'https://github.com/yanshenghuang157-byte',
      color: 'from-gray-600 to-gray-800',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            联系方式
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            期待与您交流合作
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 联系方式卡片 */}
          <div className="space-y-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                {method.link ? (
                  <a
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {method.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {method.value}
                      </p>
                    </div>
                    <svg
                      className="w-6 h-6 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-2 transition-all"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-3xl`}>
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {method.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">{method.value}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 公众号二维码 */}
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    关注我的公众号
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    获取更多技术分享与干货
                  </p>
                </div>
                <div className="relative w-64 h-64 bg-gray-100 dark:bg-gray-700 rounded-2xl overflow-hidden flex items-center justify-center">
                  <Image
                    src="/qrcode.jpg"
                    alt="公众号二维码"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full">
                    <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                      <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      扫码关注
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 额外信息 */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              服务内容
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">📝</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">简历优化</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">PPT制作</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">✍️</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">文案写作</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🎬</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">短视频制作</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

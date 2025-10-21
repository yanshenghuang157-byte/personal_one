export default function Experience() {
  const experiences = [
    {
      period: '2023.02 - 2025.09',
      company: '优博讯科技有限公司',
      position: '高级安卓驱动工程师 & 驱动经理',
      products: 'PDA(扫码机)、POS机(金融支付)',
      responsibilities: [
        '负责 pogo 和 typec 接口功能及逻辑处理,charge、电量计、keypad、otg 等外设疑难问题解决',
        '负责评估项目风险,制定难点验证和解决方案,跟进项目状态,及时规避风险点',
        '负责驱动团队管理工作:团队技术分享、跟进驱动团队任务情况、项目进展跟踪和风险识别、规避',
      ],
      color: 'from-blue-500 to-purple-500',
    },
    {
      period: '2022.06 - 2022.12',
      company: '霍尼韦尔 (Honeywell)',
      position: 'Senior Embedded Software Engineer',
      products: 'PDA(扫码机)',
      responsibilities: [
        '解决电量计不准、charge、高低温充电异常分析、冷链设备加热功能及电量问题',
        '实现电池热插拔功能及应用通知,pogo 插拔事件通知',
        '负责 usb 及 pogo 功能实现,实现 usb otg 模式下的充电功能',
      ],
      color: 'from-green-500 to-teal-500',
    },
    {
      period: '2021.09 - 2022.06',
      company: '京东方 (BOE)',
      position: 'BSP 工程师',
      products: '平板',
      responsibilities: [
        '负责 tp 驱动及主动笔调试,解决跳点、断线等相关问题',
        '负责 lcd 驱动移植及功能实现,分析并解决花屏、闪屏、抖动等现象',
        '负责 charge 及 usb 相关问题调试,实现主副充功能,解决关机充电问题',
      ],
      color: 'from-orange-500 to-red-500',
    },
    {
      period: '2019.12 - 2021.09',
      company: '深圳小辣椒科技有限责任公司',
      position: '安卓驱动工程师',
      products: '手机',
      responsibilities: [
        '负责 tp、lcd 驱动调试,包括:敦泰、汇顶、联咏、集创等 IC 的驱动调试',
        '负责 sensor 驱动调试,包括:光感、距感、加速度、陀螺仪、指南针、气压计等',
        '负责 usb、charge、电量计问题分析定位并解决,调试马达震动功能',
      ],
      color: 'from-pink-500 to-rose-500',
    },
    {
      period: '2016.06 - 2019.10',
      company: '厦门康彤电子科技有限公司',
      position: 'Linux 驱动工程师',
      products: '早教机、平板',
      responsibilities: [
        '负责 tp、lcd 驱动移植调试,解决 tp 跳点、断线,lcd 花屏、抖动',
        '负责传感器驱动移植调试,负责指纹模块驱动移植',
        '负责步进电机功能调试、adc 实时读取电池电压模拟电量计',
      ],
      color: 'from-indigo-500 to-blue-500',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            工作经历
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            10年+嵌入式产品研发经验,服务多家知名企业
          </p>
        </div>

        <div className="relative">
          {/* 时间线 */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* 时间线圆点 */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white dark:bg-gray-900 border-4 border-blue-500 rounded-full z-10"></div>

                {/* 内容卡片 */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                    {/* 渐变顶部 */}
                    <div className={`h-2 bg-gradient-to-r ${exp.color}`}></div>

                    <div className="p-6">
                      {/* 时间标签 */}
                      <div className="inline-block mb-3 px-4 py-1 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full">
                        <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                          {exp.period}
                        </span>
                      </div>

                      {/* 公司和职位 */}
                      <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                        {exp.company}
                      </h3>
                      <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3">
                        {exp.position}
                      </div>

                      {/* 产品 */}
                      <div className="mb-4 px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg border-l-4 border-blue-500">
                        <span className="text-sm text-gray-600 dark:text-gray-400">主要产品:</span>
                        <span className="ml-2 text-sm font-medium text-gray-900 dark:text-white">
                          {exp.products}
                        </span>
                      </div>

                      {/* 职责 */}
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                            <svg
                              className="w-5 h-5 text-green-500 mt-1 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-sm">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

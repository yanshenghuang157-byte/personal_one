'use client';

import { useState } from 'react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('overview');

  const projectOverview = {
    products: ['PDA(扫码机)', 'POS机(金融支付)', '手机', '平板', '早教机'],
    platforms: [
      { name: '高通', models: 'SDM450, SDM660, SM6225, SM4350' },
      { name: '联发科', models: 'MT6761, MT6853, MT8195, MT6765' },
    ],
  };

  const moduleExperience = [
    {
      title: 'USB & Charge & 电量计',
      icon: '🔋',
      items: [
        '负责 charge 相关功能调试,实现主副充功能、关机充电功能、充电动画功能等',
        '负责电量计调试,电量跳变、曲线不平滑、充不满等问题处理',
        '解决充电类型识别异常,解决 pogo 充电电流小,快速插拔无法充电',
        '负责 pogo 和 typec 接口功能实现,充电和 usb 状态切换逻辑处理,编写测试用例',
        '实现 usb 强切 host 或 device 模式,实现保持 pogo usb 连接的状态下,插拔 typec 不断连 pogo',
        '固定 usb 转串口节点,避免客户 app 使用过程断连导致 app 访问异常',
        '定制充电停复充温度,可通过系统属性配置,方便满足客户需求',
      ],
    },
    {
      title: 'Keypad (键盘和按键)',
      icon: '⌨️',
      items: [
        '解决 gpio 按键使用过程中突然失效;硬件消抖导致 gpio 中断失效,通过软件消抖解决',
        '解决键盘快速按压,导致漏报、多报等异常,解决键盘使用过程中突然失效问题',
      ],
    },
    {
      title: 'LCD & TP (显示触摸屏)',
      icon: '📱',
      items: [
        '移植 spi 或者 i2c 触摸屏驱动,解决 tp 跳点、断线、失效、触摸边界异常等问题',
        '移植 lcd 驱动,分析和解决显示花屏、黑屏、显示抖动、重叠等异常问题',
        '解决硬测打静电后显示异常或触摸失效问题,客制化背光最大亮度',
      ],
    },
    {
      title: 'Sensor (手机传感器)',
      icon: '📡',
      items: [
        '移植调试包括光感、距感、加速度、陀螺仪、地磁等手机传感器',
        '解决距感导致通话中不灭屏、实现计步器、抬手唤醒功能,通过算法实现气压计校准',
        '解决 gms 测试项中的 sensor 相关问题',
      ],
    },
    {
      title: '其他模块',
      icon: '🛠️',
      items: [
        '豆荚 TEE 移植,实现不需要加密狗、云写 key 功能',
        'Bootloader 实现插电自动开机、不进入 recovery 模式,实现客制化定制将 cmdline 传入 kernel',
        '配置进入 recovery 暗码,去掉 recovery 中某些设置选项',
        '设备休眠功耗异常分析,搭建 battery historian 环境',
        '冷链设备加热功能实现、电池热插拔功能实现',
        'Pmic 输出能力调试、指纹模块驱动调试、设备死机问题定位',
      ],
    },
  ];

  const managementWork = [
    '负责评估项目风险,制定难点验证和解决方案,跟进项目状态,及时规避风险点',
    '组织团队内部技术分享、培训,总结复盘疑难问题解决方案,培养应届生',
    '制定团队年度、季度目标,指导组员分解季度及年度目标,跟进各成员目标完成情况',
    '规范驱动代码,制定外设驱动模块添加规范,提高驱动代码一致性、降低应用移植工作量',
    '负责任务分配及跟进,敦促、指导组员按时完成任务,带领团队攻克疑难问题',
    '评估客户新需求或定制功能的可实行性和风险,定制验证方案',
    '撰写软件产品需求文档(PRD)、驱动工作分解文档(WBS),制定测试验收标准和白盒测试用例',
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            项目与技术经验
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            深耕嵌入式领域,掌握多个核心模块开发
          </p>
        </div>

        {/* Tab 导航 */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            项目概览
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'modules'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            软件调试经验
          </button>
          <button
            onClick={() => setActiveTab('management')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'management'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            管理工作
          </button>
        </div>

        {/* Tab 内容 */}
        <div className="transition-all duration-300">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* 产品经验 */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                  <span className="text-3xl">🎯</span>
                  开发产品
                </h3>
                <div className="flex flex-wrap gap-3">
                  {projectOverview.products.map((product, index) => (
                    <div
                      key={index}
                      className="px-6 py-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-blue-200 dark:border-blue-700"
                    >
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 开发平台 */}
              <div className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                  <span className="text-3xl">⚙️</span>
                  开发平台
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projectOverview.platforms.map((platform, index) => (
                    <div
                      key={index}
                      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                    >
                      <h4 className="text-xl font-bold mb-3 text-green-600 dark:text-green-400">{platform.name}</h4>
                      <p className="text-gray-700 dark:text-gray-300">{platform.models}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'modules' && (
            <div className="space-y-6">
              {moduleExperience.map((module, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
                >
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-3">
                      <span className="text-3xl">{module.icon}</span>
                      {module.title}
                    </h3>
                    <ul className="space-y-3">
                      {module.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'management' && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                <span className="text-3xl">👥</span>
                管理职责
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {managementWork.map((work, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-start gap-3"
                  >
                    <svg
                      className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">{work}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// pages/index/index.js - 故宫文创风格
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 作品图片列表 - 按文件名自然顺序排列
    worksList: [
      { id: 1, url: '/images/微信图片_20260111155512_11568_3.jpg', type: 'vertical' },
      { id: 2, url: '/images/微信图片_20260111155513_11569_3.jpg', type: 'vertical' },
      { id: 3, url: '/images/微信图片_20260111155515_11570_3.jpg', type: 'vertical' },
      { id: 4, url: '/images/微信图片_20260111155516_11571_3.jpg', type: 'vertical' },
      { id: 5, url: '/images/微信图片_20260111155517_11572_3.jpg', type: 'vertical' },
      { id: 6, url: '/images/微信图片_20260111155518_11573_3.jpg', type: 'vertical' },
      { id: 7, url: '/images/微信图片_20260111155519_11575_3.jpg', type: 'horizontal' },
      { id: 8, url: '/images/微信图片_20260111155520_11576_3.jpg', type: 'horizontal' },
      { id: 9, url: '/images/微信图片_20260111155522_11577_3.jpg', type: 'horizontal' },
      { id: 10, url: '/images/微信图片_20260111155523_11578_3.jpg', type: 'horizontal' },
      { id: 11, url: '/images/微信图片_20260111155524_11579_3.jpg', type: 'horizontal' },
      { id: 12, url: '/images/微信图片_20260111155525_11581_3.jpg', type: 'vertical' },
      { id: 13, url: '/images/微信图片_20260111155526_11582_3.jpg', type: 'horizontal' },
      { id: 14, url: '/images/微信图片_20260111155528_11583_3.jpg', type: 'vertical' },
      { id: 15, url: '/images/微信图片_20260111155529_11584_3.jpg', type: 'vertical' },
      { id: 16, url: '/images/微信图片_20260111155530_11585_3.jpg', type: 'horizontal' },
      { id: 17, url: '/images/微信图片_20260111155531_11586_3.jpg', type: 'vertical' },
      { id: 18, url: '/images/微信图片_20260111155532_11587_3.jpg', type: 'horizontal' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    // 故宫文创风格使用单列布局，无需瀑布流计算
  }
})

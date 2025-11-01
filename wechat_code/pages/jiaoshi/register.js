
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     jiaoshigonghao:'',
     jiaoshimima:'',
     jiaoshixingming:'',
    touxiang:'',
    tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     lianxidianhua:'',
     jianjie:'',

    registerContainerClass: "",

},

async onLoad() {










},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })





},







async  register(){
if (this.data.jiaoshigonghao == "") {
wx.showToast({
title: '请输入教师工号',
icon: "none"
})
return;
}
if (this.data.jiaoshimima == "") {
wx.showToast({
title: '请输入教师密码',
icon: "none"
})
return;
}
if (this.data.jiaoshimima2=="") {
wx.showToast({
title: '请输入确认教师密码',
icon: "none"
})
return;
}
if (this.data.jiaoshimima !== this.data.jiaoshimima2) {
wx.showToast({
title: '教师密码与确认教师密码不一致!!',
icon: "none"
})
return;
}









    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        jiaoshigonghao:this.data.jiaoshigonghao,
        jiaoshimima:this.data.jiaoshimima,
        jiaoshixingming:this.data.jiaoshixingming,
        touxiang:this.data.touxiang.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        lianxidianhua:this.data.lianxidianhua,
        jianjie:this.data.jianjie,
  }
    const name="jiaoshigonghao"
    const password="jiaoshimima"
    const res = await register("jiaoshi", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});
// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

kechengmingcheng:"",
shangkeshijian:"请选择时间",
showshangkeshijian:false,
yuyueshijian:"请选择时间",
showyuyueshijian:false,
xuehao:"",
xingming:"",
banji:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='kechengmingcheng'){
            this.setData({
                            kechengmingcheng: obj[o],
        })
        ro.kechengmingcheng = true;
    continue;
}else{
    }


if(o=='shangkeshijian'){
            this.setData({
                            shangkeshijian: obj[o],
        })
        ro.shangkeshijian = true;
    continue;
}else{
    }


if(o=='yuyueshijian'){
            this.setData({
                            yuyueshijian: obj[o],
        })
        ro.yuyueshijian = true;
    continue;
}else{
    }


if(o=='xuehao'){
            this.setData({
                            xuehao: obj[o],
        })
        ro.xuehao = true;
    continue;
}else{
    }


if(o=='xingming'){
            this.setData({
                            xingming: obj[o],
        })
        ro.xingming = true;
    continue;
}else{
    }


if(o=='banji'){
            this.setData({
                            banji: obj[o],
        })
        ro.banji = true;
    continue;
}else{
    }


if(o=='crossuserid'){
            this.setData({
                            crossuserid: obj[o],
        })
        ro.crossuserid = true;
    continue;
}else{
    }


if(o=='crossrefid'){
            this.setData({
                            crossrefid: obj[o],
        })
        ro.crossrefid = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        kechengmingcheng: data.kechengmingcheng,
        shangkeshijian:utils.getCurrentDate("yMDhms"),
        yuyueshijian:utils.getCurrentDate("yMDhms"),
        xuehao: data.xuehao,
        xingming: data.xingming,
        banji: data.banji,
        crossuserid: data.crossuserid,
        crossrefid: data.crossrefid,
}
this.setData(objtemp);

//ss读取
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let xuehao= getApp().globalData.userInfo.xuehao
ro.xuehao=true
this.setData({
        xuehao,
})
sessionReadArr.push('xuehao')
let xingming= getApp().globalData.userInfo.xingming
ro.xingming=true
this.setData({
        xingming,
})
sessionReadArr.push('xingming')
let banji= getApp().globalData.userInfo.banji
ro.banji=true
this.setData({
        banji,
})
sessionReadArr.push('banji')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {



this.setData({
    yuyueshijian:utils.getCurrentDate("yMDhms")
})






},





















onshangkeshijianTap(){
this.setData({
showshangkeshijian: true,
})
},
shangkeshijianTap(e) {
this.setData({
shangkeshijian: e.detail.data
})

},








onyuyueshijianTap(){
this.setData({
showyuyueshijian: true,
})
},
yuyueshijianTap(e) {
this.setData({
yuyueshijian: e.detail.data
})

},














































async submit() {
let that = this
var query = wx.createSelectorQuery();


if(this.data.shangkeshijian?.includes("请选择") || this.data.shangkeshijian==""){
wx.showToast({
icon: "none",
title: `上课时间不能为空`,
})
return
}

if(this.data.yuyueshijian?.includes("请选择") || this.data.yuyueshijian==""){
wx.showToast({
icon: "none",
title: `预约时间不能为空`,
})
return
}






const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
kechengmingcheng: this.data. kechengmingcheng,
shangkeshijian: this.data. shangkeshijian,
yuyueshijian: this.data. yuyueshijian,
xuehao: this.data. xuehao,
xingming: this.data. xingming,
banji: this.data. banji,
crossuserid: this.data. crossuserid,
crossrefid: this.data. crossrefid,
}
const detailId= getApp().globalData.detailId
const tableName= `yixuankecheng`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;












































































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`yixuankecheng`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算









if (ruleForm.id ) {
await update(`yixuankecheng`, ruleForm)
}
else {
await add(`yixuankecheng`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yixuankecheng`, ruleForm)
}
else {
await add(`yixuankecheng`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})
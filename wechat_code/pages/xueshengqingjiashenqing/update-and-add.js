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

xuehao:"",
xingming:"",
banji:"",
qingjiariqi:"请选择日期",
    qingjiakechengList:"${column.customize}".split(','),
    qingjiakechengIndex:null,
    qingjiayuanyinList:"事假,病假".split(','),
    qingjiayuanyinIndex:null,
sfsh: '待审核',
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
const qingjiakechengres = await option('kechengxinxi/kechengmingcheng')
    qingjiakechengres.data.unshift('请选择请假课程')
this.setData({
    qingjiakechengList: qingjiakechengres.data
})
this.setData({
    qingjiayuanyinList:  "事假,病假".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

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


if(o=='qingjiariqi'){
            this.setData({
                            qingjiariqi: obj[o],
        })
        ro.qingjiariqi = true;
    continue;
}else{
    }


if(o=='qingjiakecheng'){
            this.setData({
                            qingjiakecheng: obj[o],
        })
        ro.qingjiakecheng = true;
    continue;
}else{
    }


if(o=='qingjiayuanyin'){
            this.setData({
                            qingjiayuanyin: obj[o],
        })
        ro.qingjiayuanyin = true;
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
    qingjiakechengres.data.map((item, index) => {
    if (item == data.qingjiakecheng) {
        this.setData({
                qingjiakechengIndex: index,
                qingjiakecheng: item
        })
                                                                                                                                                                            }else if (this.data.qingjiakechengList.length == 1) {
        this.setData({
                qingjiakechengIndex: 0,
                qingjiakecheng: v
        })
    }
})


const  def_6= null  ;
this.data.qingjiayuanyinList.map((v, index) => {
    if (v == data.qingjiayuanyin|| (v == def_6 && def_6 !=null)) {
        this.setData({
                qingjiayuanyinIndex: index,
                qingjiayuanyin: v
        })
    }else if (this.data.qingjiayuanyinList.length == 1) {
        this.setData({
                qingjiayuanyinIndex: 0,
                qingjiayuanyin: v,
                qingjiayuanyinList:[def_6]
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        xuehao: data.xuehao,
        xingming: data.xingming,
        banji: data.banji,
        qingjiariqi: data.qingjiariqi,
        sfsh: '待审核',

        shhf: data.shhf,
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








},





































qingjiariqiChange(e) {
this.setData({
qingjiariqi: e.detail.value
})
},








async qingjiakechengChange(e) {
const selectedIndex = e.detail.value;
let  qingjiakecheng=this.data.qingjiakechengList[selectedIndex]
this.setData({
    qingjiakechengIndex: selectedIndex,
    qingjiakecheng
});
},








async qingjiayuanyinChange(e) {
const selectedIndex = e.detail.value;
let  qingjiayuanyin=this.data.qingjiayuanyinList[selectedIndex]
this.setData({
    qingjiayuanyinIndex: selectedIndex,
    qingjiayuanyin
});
},
















shhfInput(e) {
this.setData({
    shhf: e.detail.value // 每次输入变化时更新文本框的值
});
},







async submit() {
let that = this
var query = wx.createSelectorQuery();




if(this.data.qingjiariqi?.includes("请选择") || this.data.qingjiariqi==""){
wx.showToast({
icon: "none",
title: `请假日期不能为空`,
})
return
}





const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
xuehao: this.data. xuehao,
xingming: this.data. xingming,
banji: this.data. banji,
qingjiariqi: this.data. qingjiariqi,
qingjiakecheng: this.data. qingjiakecheng,
qingjiayuanyin: this.data. qingjiayuanyin,
sfsh:"是",
}
const detailId= getApp().globalData.detailId
const tableName= `xueshengqingjiashenqing`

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




























if(!this.data.qingjiariqi ){
wx.showToast({
    icon: "none",
    title: `请假日期不能为空`,
})
return
}










if(!this.data.qingjiakecheng ){
wx.showToast({
    icon: "none",
    title: `请假课程不能为空`,
})
return
}






if(this.data.qingjiakechengList[this.data.qingjiakechengIndex]==undefined ){
wx.showToast({
icon: "none",
title: `请假课程不能为空`,
})
return
}




if(!this.data.qingjiayuanyin ){
wx.showToast({
    icon: "none",
    title: `请假原因不能为空`,
})
return
}






if(this.data.qingjiayuanyinList[this.data.qingjiayuanyinIndex]==undefined ){
wx.showToast({
icon: "none",
title: `请假原因不能为空`,
})
return
}

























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
let corssRes = await list(`xueshengqingjiashenqing`, params)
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
await update(`xueshengqingjiashenqing`, ruleForm)
}
else {
await add(`xueshengqingjiashenqing`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`xueshengqingjiashenqing`, ruleForm)
}
else {
await add(`xueshengqingjiashenqing`, ruleForm)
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
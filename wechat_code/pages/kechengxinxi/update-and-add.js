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
kechengfengmian:"",
    kechengfenleiList:"${column.customize}".split(','),
    kechengfenleiIndex:null,
kechengshipin:"",
shangkeshijian:"请选择时间",
showshangkeshijian:false,
jiaoshigonghao:"",
jiaoshixingming:"",
fabushijian:"请选择时间",
showfabushijian:false,
storeupnum: '0',
    kechengzhuangtaiList:"已开始,未开始".split(','),
    kechengzhuangtaiIndex:null,
kechengjianjie:"",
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
const kechengfenleires = await option('kechengfenlei/kechengfenlei')
    kechengfenleires.data.unshift('请选择课程分类')
this.setData({
    kechengfenleiList: kechengfenleires.data
})
this.setData({
    kechengzhuangtaiList:  "已开始,未开始".split(',')
})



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


if(o=='kechengfengmian'){
            this.setData({
                kechengfengmianPath :baseURL+ obj[o].split(",")[0],
        })

        ro.kechengfengmian = true;
    continue;
}else{
    }


if(o=='kechengfenlei'){
            this.setData({
                            kechengfenlei: obj[o],
        })
        ro.kechengfenlei = true;
    continue;
}else{
    }


if(o=='kechengjianjie'){
            this.setData({
                            kechengjianjie: obj[o],
        })
        ro.kechengjianjie = true;
    continue;
}else{
    }


if(o=='kechengshipin'){
            this.setData({
                            kechengshipin: obj[o],
        })
        ro.kechengshipin = true;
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


if(o=='jiaoshigonghao'){
            this.setData({
                            jiaoshigonghao: obj[o],
        })
        ro.jiaoshigonghao = true;
    continue;
}else{
    }


if(o=='jiaoshixingming'){
            this.setData({
                            jiaoshixingming: obj[o],
        })
        ro.jiaoshixingming = true;
    continue;
}else{
    }


if(o=='fabushijian'){
            this.setData({
                            fabushijian: obj[o],
        })
        ro.fabushijian = true;
    continue;
}else{
    }


if(o=='storeupnum'){
            this.setData({
                            storeupnum: obj[o],
        })
        ro.storeupnum = true;
    continue;
}else{
    }


if(o=='clicktime'){
            this.setData({
                            clicktime: obj[o],
        })
        ro.clicktime = true;
    continue;
}else{
    }


if(o=='kechengzhuangtai'){
            this.setData({
                            kechengzhuangtai: obj[o],
        })
        ro.kechengzhuangtai = true;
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
    kechengfenleires.data.map((item, index) => {
    if (item == data.kechengfenlei) {
        this.setData({
                kechengfenleiIndex: index,
                kechengfenlei: item
        })
                                                                                                                                                                                                                                                            }else if (this.data.kechengfenleiList.length == 1) {
        this.setData({
                kechengfenleiIndex: 0,
                kechengfenlei: v
        })
    }
})


const  def_12= null  ;
this.data.kechengzhuangtaiList.map((v, index) => {
    if (v == data.kechengzhuangtai|| (v == def_12 && def_12 !=null)) {
        this.setData({
                kechengzhuangtaiIndex: index,
                kechengzhuangtai: v
        })
    }else if (this.data.kechengzhuangtaiList.length == 1) {
        this.setData({
                kechengzhuangtaiIndex: 0,
                kechengzhuangtai: v,
                kechengzhuangtaiList:[def_12]
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        kechengmingcheng: data.kechengmingcheng,
        kechengfengmian:data?.kechengfengmian?.split(',')[0],
        kechengfengmianPath:baseURL+data?.kechengfengmian?.split(',')[0],
        kechengjianjie: data.kechengjianjie,
        kechengshipin: data.kechengshipin,
        shangkeshijian:utils.getCurrentDate("yMDhms"),
        jiaoshigonghao: data.jiaoshigonghao,
        jiaoshixingming: data.jiaoshixingming,
        fabushijian:utils.getCurrentDate("yMDhms"),
        storeupnum: '0',

        clicktime:utils.getCurrentDate("yMDhms"),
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
let jiaoshigonghao= getApp().globalData.userInfo.jiaoshigonghao
ro.jiaoshigonghao=true
this.setData({
        jiaoshigonghao,
})
sessionReadArr.push('jiaoshigonghao')
let jiaoshixingming= getApp().globalData.userInfo.jiaoshixingming
ro.jiaoshixingming=true
this.setData({
        jiaoshixingming,
})
sessionReadArr.push('jiaoshixingming')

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
    fabushijian:utils.getCurrentDate("yMDhms")
})




},





















uploadkechengfengmian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        kechengfengmianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    kechengfengmian: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
})
},








async kechengfenleiChange(e) {
const selectedIndex = e.detail.value;
let  kechengfenlei=this.data.kechengfenleiList[selectedIndex]
this.setData({
    kechengfenleiIndex: selectedIndex,
    kechengfenlei
});
},








kechengjianjieInput(e) {
this.setData({
    kechengjianjie: e.detail.value // 每次输入变化时更新文本框的值
});
},









uploadkechengshipin() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        kechengshipinPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    kechengshipin: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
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
























onfabushijianTap(){
this.setData({
showfabushijian: true,
})
},
fabushijianTap(e) {
this.setData({
fabushijian: e.detail.data
})

},
















onclicktimeTap(){
this.setData({
showclicktime: true,
})
},
clicktimeTap(e) {
this.setData({
clicktime: e.detail.data
})

},








async kechengzhuangtaiChange(e) {
const selectedIndex = e.detail.value;
let  kechengzhuangtai=this.data.kechengzhuangtaiList[selectedIndex]
this.setData({
    kechengzhuangtaiIndex: selectedIndex,
    kechengzhuangtai
});
},






async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#kechengjianjie').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    kechengjianjie: res[0].dataset.info
})
})






if(this.data.shangkeshijian?.includes("请选择") || this.data.shangkeshijian==""){
wx.showToast({
icon: "none",
title: `上课时间不能为空`,
})
return
}



if(this.data.fabushijian?.includes("请选择") || this.data.fabushijian==""){
wx.showToast({
icon: "none",
title: `发布时间不能为空`,
})
return
}


if(this.data.clicktime?.includes("请选择") || this.data.clicktime==""){
wx.showToast({
icon: "none",
title: `最近点击时间不能为空`,
})
return
}


const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
kechengmingcheng: this.data. kechengmingcheng,
kechengfengmian:this.data.kechengfengmian?.replace(regex, ""),
kechengfenlei: this.data. kechengfenlei,
kechengshipin: this.data. kechengshipin,
shangkeshijian: this.data. shangkeshijian,
jiaoshigonghao: this.data. jiaoshigonghao,
jiaoshixingming: this.data. jiaoshixingming,
fabushijian: this.data. fabushijian,
storeupnum: this.data. storeupnum,
kechengzhuangtai: this.data. kechengzhuangtai,
kechengjianjie:this.data. kechengjianjie,
}
const detailId= getApp().globalData.detailId
const tableName= `kechengxinxi`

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

if(!this.data.kechengmingcheng ){
wx.showToast({
    icon: "none",
    title: `课程名称不能为空`,
})
return
}
























if(this.data.kechengfenleiList[this.data.kechengfenleiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `课程分类不能为空`,
})
return
}

















































































if(this.data.kechengzhuangtaiList[this.data.kechengzhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `课程状态不能为空`,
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
let corssRes = await list(`kechengxinxi`, params)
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
await update(`kechengxinxi`, ruleForm)
}
else {
await add(`kechengxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`kechengxinxi`, ruleForm)
}
else {
await add(`kechengxinxi`, ruleForm)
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
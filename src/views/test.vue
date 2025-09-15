<template>
    <div>
        <!-- 使用my-top组件，简写也可以<my-top/> -->
        <my-top></my-top>

        <p>用户名：{{name}}</p>
        <p>密码：{{password}}</p>
        <p>年龄：{{age}}</p>

        <input type="button" value="年龄+1" @click="updateAge"/>
    </div>
</template>

<script>
export default {
    data(){
        return{
            name:"张三",
            password:"zhangsan",
            age:20
        }
    },
    created(){
        console.log("我是test.vue的创建阶段，调用created方法")
        //调用methods中的方法，实现数据的初始化
        this.getList()
    },
    methods:{
        updateAge:function(){
            this.age=this.age+1
        },
        getList:function(){
            console.log("发出请求到后台，查询所有用户信息")
        }
    }
}
</script>

<style lang="less">

</style>

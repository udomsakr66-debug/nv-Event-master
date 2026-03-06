<template>
  <div>

```
<h2>Create Book</h2>

<form @submit.prevent="createBook">

  <label>Title</label>
  <input v-model="book.title">

  <br><br>

  <button type="submit">Save</button>

</form>
```

  </div>
</template>

<script>
import axios from 'axios'

export default{

  data(){
    return{
      book:{
        title:''
      }
    }
  },

  methods:{
    async createBook(){

      await axios.post("http://localhost:3000/books",this.book)

      this.$router.push({name:'books'})

    }
  }

}
</script>

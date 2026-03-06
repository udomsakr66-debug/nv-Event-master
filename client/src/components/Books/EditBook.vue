<template>
  <div>

```
<h2>Edit Book</h2>

<form @submit.prevent="updateBook">

  <label>Title</label>
  <input v-model="book.title">

  <br><br>

  <button type="submit">Update</button>

</form>
```

  </div>
</template>

<script>
import axios from 'axios'

export default{

  data(){
    return{
      book:{}
    }
  },

  mounted(){
    this.getBook()
  },

  methods:{

    async getBook(){

      const id = this.$route.params.bookId

      const res = await axios.get("http://localhost:3000/books/"+id)

      this.book = res.data

    },

    async updateBook(){

      const id = this.$route.params.bookId

      await axios.put("http://localhost:3000/books/"+id,this.book)

      this.$router.push({name:'books'})

    }

  }

}
</script>

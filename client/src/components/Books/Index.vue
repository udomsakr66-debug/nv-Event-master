<template>
  <div>
    <h2>Books</h2>

```
<router-link :to="{name:'books-create'}">
  <button>Create Book</button>
</router-link>

<table border="1" width="100%">
  <tr>
    <th>ID</th>
    <th>Title</th>
    <th>Action</th>
  </tr>

  <tr v-for="book in books" :key="book._id">
    <td>{{ book._id }}</td>
    <td>{{ book.title }}</td>
    <td>

      <router-link :to="{name:'book',params:{bookId:book._id}}">
        View
      </router-link>

      |

      <router-link :to="{name:'book-edit',params:{bookId:book._id}}">
        Edit
      </router-link>

      |

      <button @click="deleteBook(book._id)">Delete</button>

    </td>
  </tr>
</table>
```

  </div>
</template>

<script>
import axios from 'axios'

export default {

  data(){
    return{
      books:[]
    }
  },

  mounted(){
    this.getBooks()
  },

  methods:{
    async getBooks(){
      const res = await axios.get("http://localhost:3000/books")
      this.books = res.data
    },

    async deleteBook(id){

      if(confirm("Want to delete?")){

        await axios.delete("http://localhost:3000/books/"+id)

        this.getBooks()
      }

    }
  }

}
</script>

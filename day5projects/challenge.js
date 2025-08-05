const books = require("./books.json");
function priceOfBook(bookname) {
  for (let i = 0; i < books.length; i++) {
    if (books[i].title === bookname) {
      return books[i].price;
    }

  }
}

// console.log(priceOfBook("Frankenstein"))

function affordableBooks(budget) {
  let listofbooks = []
  for (i = 0; i < books.length; i++) {
    if (books[i].price === budget) {
      listofbooks.push(books[i].title);
    }
  }
  return listofbooks;
}

// console.log(affordableBooks(8.99))







function findBookByGenre(genre) {
  let listofbooks = []
  for (let i = 0; i < books.length; i++) {
    for (let j = 0; j < books[i].genres.length; j++) {
      if (books[i].genres[j] === genre)
        listofbooks.push(books[i].title);
    }
  }
  return listofbooks;
}
// console.log(findBookByGenre("Fiction"))  


function extractGenres() {
  // create a table to store the distinct genres
  let genres = [];
  // looping through the books
  for (let i of books) {
    // looping through the genres of each book
    for (let j of i.genres) {
      // check if the genre already exists in the genres array
      if (!genres.includes(j)) {
        genres.push(j);
      }
    }
  }
  return genres;
}

// custom function !!!!!!
function extractGenres() {
  let genres = []
  // looping trough the books
  // create a table to store the dinstinct genres
  for (let i of books) {
    // looping trough the genres of each book
    for (let j of i.genres) {
      // looping trough the genres table to check if the new genre(j) exists or not 
      let exists = false // let's be optimistique and say that the new genre doesn't exist in the genres table

      for (let k of genres) {
        if (j == k) {
          exists = true
          break;
        }
      }
      if (exists == false) {
        genres.push(j)
      }
    }
  }
  return genres

}
function groupByGenre() {
  const distinctGenres = extractGenres();
  console.log(distinctGenres)
}
groupByGenre()

// function sortBooksByPrice() {
//   // write your code here
// }

// (function main() {
//   try {
//     if (priceOfBook("The Alchemist") !== 9.49) {
//       throw new Error("priceOfBook is not working properly.");
//     }
//     if (affordableBooks(10).length !== 6) {
//       throw new Error("affordableBooks is not working properly.");
//     }
//     if (findBookByGenre("Fiction").length !== 7) {
//       throw new Error("findBookByGenre is not working properly.");
//     }
//     if (Object.keys(groupByGenre()).length !== 30) {
//       throw new Error("groupByGenre is not working properly.");
//     }
//     if (sortBooksByPrice()[0].price !== 5.99) {
//       throw new Error("sortBooksByPrice is not working properly.");
//     }
//     console.log("All tests passed successfully.");
//   } catch (error) {
//     console.log(error);
//   }
// })();

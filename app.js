console.log("Hello World");


function filterTable() {
   const input = document.getElementById("myInput");
   const filter = input.value.toUpperCase();
   const table = document.getElementById("myTable");
   const rows = table.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
     const firstCell = rows[i].getElementsByTagName("td")[0];
     if (firstCell) {
       const text = firstCell.textContent || firstCell.innerText;
       if (text.toUpperCase().includes(filter)) {
         rows[i].style.display = "";
       } else {
         rows[i].style.display = "none";
       }
     }
    }
}
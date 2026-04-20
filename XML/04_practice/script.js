$(document).ready(function(){

    $.ajax({
        url: "data.json",
        type: "GET",
        dataType: "json",

        success: function(data){

            let output = "";

            data.forEach(function(item){

                output += `
                    <tr>
                        <td>${item._id}</td>
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.phone}</td>
                    </tr>
                `;
            });

            $(".tableBody").html(output);
        }
    });

});

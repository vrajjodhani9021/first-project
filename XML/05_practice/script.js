$(document).ready(function(){

    $.ajax({
        url: "Emp.xml",
        type: "GET",
        dataType: "xml",

        success: function(xml){

            let output = "";

            $(xml).find("emp").each(function(){

                let empno = $(this).find("empno").text();
                let name = $(this).find("name").text();
                let age = $(this).find("age").text();
                let des = $(this).find("des").text();
                let dept = $(this).find("dept").text();
                let sal = $(this).find("sal").text() || "N/A";

                output += `
                    <tr>
                        <td>${empno}</td>
                        <td>${name}</td>
                        <td>${age}</td>
                        <td>${des}</td>
                        <td>${dept}</td>
                        <td>${sal}</td>
                    </tr>
                `;
            });

            $("#tableBody").html(output);
        }
    });

});
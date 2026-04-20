fetch("Emp.xml")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.text();
  })
  .then((data) => {
    const parser = new DOMParser();
    const xml = parser.parseFromString(data, "text/xml");

    const employees = xml.getElementsByTagName("emp");
    let output = "";

    for (let i = 0; i < employees.length; i++) {
      const empno = employees[i].getElementsByTagName("empno")[0]?.textContent || "";
      const name = employees[i].getElementsByTagName("name")[0]?.textContent || "";
      const age = employees[i].getElementsByTagName("age")[0]?.textContent || "";
      const des = employees[i].getElementsByTagName("des")[0]?.textContent || "";
      const dept = employees[i].getElementsByTagName("dept")[0]?.textContent || "";
      const sal = employees[i].getElementsByTagName("sal")[0]?.textContent || "N/A";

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
    }

    document.getElementById("tableBody").innerHTML = output;
  })
  .catch((error) => {
    console.error("Error fetching XML:", error);
  });

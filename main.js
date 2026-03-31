 const users = [
      {"id":1,"name":"Leanne Graham","username":"Bret","email":"Sincere@april.biz","phone":"1-770-736-8031","city":"Gwenborough","company":"Romaguera-Crona"},
      {"id":2,"name":"Ervin Howell","username":"Antonette","email":"Shanna@melissa.tv","phone":"010-692-6593","city":"Wisokyburgh","company":"Deckow-Crist"},
      {"id":3,"name":"Clementine Bauch","username":"Samantha","email":"Nathan@yesenia.net","phone":"1-463-123-4447","city":"McKenziehaven","company":"Romaguera-Jacobson"},
      {"id":4,"name":"Patricia Lebsack","username":"Karianne","email":"Julianne.OConner@kory.org","phone":"493-170-9623","city":"South Elvis","company":"Robel-Corkery"},
      {"id":5,"name":"Chelsey Dietrich","username":"Kamren","email":"Lucio_Hettinger@annie.ca","phone":"(254)954-1289","city":"Roscoeview","company":"Keebler LLC"},
      {"id":6,"name":"Mrs. Dennis Schulist","username":"Leopoldo_Corkery","email":"Karley_Dach@jasper.info","phone":"1-477-935-8478","city":"South Christy","company":"Considine-Lockman"},
      {"id":7,"name":"Kurtis Weissnat","username":"Elwyn.Skiles","email":"Telly.Hoeger@billy.biz","phone":"210.067.6132","city":"Howemouth","company":"Johns Group"},
      {"id":8,"name":"Nicholas Runolfsdottir V","username":"Maxime_Nienow","email":"Sherwood@rosamond.me","phone":"586.493.6943","city":"Aliyaview","company":"Abernathy Group"},
      {"id":9,"name":"Glenna Reichert","username":"Delphine","email":"Chaim_McDermott@dana.io","phone":"(775)976-6794","city":"Bartholomebury","company":"Yost and Sons"},
      {"id":10,"name":"Clementina DuBuque","username":"Moriah.Stanton","email":"Rey.Padberg@karina.biz","phone":"024-648-3804","city":"Lebsackbury","company":"Hoeger LLC"}
    ];

    const container = document.getElementById('cards');

    users.forEach(user => {
      container.innerHTML += `
        <div class="card">
          <h2>${user.name}</h2>
          <p><span>Username:</span> @${user.username}</p>
          <p><span>Email:</span> ${user.email}</p>
          <p><span>Phone:</span> ${user.phone}</p>
          <p><span>City:</span> ${user.city}</p>
          <p><span>Company:</span> ${user.company}</p>
        </div>
      `;
    });
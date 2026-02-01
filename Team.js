let teamContainer = document.getElementById("teamContainer");
let team = ['Yusif','Murad','Niyazi','Aslan','Zakir','Elbrus'];
let teamJob = ['Manager','Assistant Manager','Sales Consultant','Cashier','Customer Service Representative','Technician'];

for (let i = 0; i < team.length; i++) {
    teamContainer.innerHTML += `
      <div class="bg-gray-800 p-3 border rounded-lg">
        <div class="bg-gray-50 aspect-square rounded-lg overflow-hidden">
          <img src="https://readymadeui.com/team-1.webp" class="w-full h-full object-cover object-top" />
        </div>
        <div class="text-center mt-4 mb-1">
          <h4 class="text-[15px] font-medium text-white">${team[i]}</h4>
          <p class="text-[13px] mt-1 text-slate-300 font-medium">${teamJob[i]}</p>
        </div>
      </div>
    `;
}

export const Navbar = () => {
  return `
  <nav class="bg-slate-900 text-white flex justify-between items-center relative">
    <a href="../index.html">
      <img src="../logo.png" width="200" class="absolute top-0 left-1"  >
    </a>

    <ul class="flex gap-6 items-center text-center ">
      <li>Team</li>
      <li><a href="../pages/about.html">About</a></li>
    </ul>
  </nav>
  `;
};
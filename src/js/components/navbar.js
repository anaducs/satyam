export const Navbar = () => {
  return `
  <nav class="bg-gray-100 px-6 py-3 flex justify-between items-center">

    <a href="../index.html">
      <img src="../assests/satyam logo .png" class="h-16 object-contain">
    </a>

    <ul class="hidden md:flex gap-6 items-center list-none">
      <li>Team</li>
      <li><a href="../pages/about.html">About</a></li>
    </ul>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" 
      fill="currentColor" 
      class="size-6 md:hidden">
      <path fill-rule="evenodd"
        d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
        clip-rule="evenodd" />
    </svg>

  </nav>
  `;
};
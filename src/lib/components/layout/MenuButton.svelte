<script>
	let { menuOpen, ontoggle } = $props();
</script>

<button
	class="relative z-[70] -mr-2 flex h-11 w-11 items-center justify-center text-white lg:hidden"
	onclick={ontoggle}
	aria-label={menuOpen ? 'Close menu' : 'Open menu'}
	aria-expanded={menuOpen}
	aria-controls="mobile-menu"
>
	<span class="relative block h-3.5 w-6">
		<span class="absolute left-0 top-0 h-[1.5px] w-full bg-current transition-all duration-300 {menuOpen ? 'top-[6px] rotate-45' : ''}"></span>
		<span class="absolute left-0 top-[12px] h-[1.5px] w-full bg-current transition-all duration-300 {menuOpen ? 'top-[6px] -rotate-45' : ''}"></span>
	</span>
</button>

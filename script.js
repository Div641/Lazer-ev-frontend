function navAnimation(){
    var nav= document.querySelector("nav")

nav.addEventListener("mouseleave",function(){
    var tl=gsap.timeline()
    tl.to(".drop-child",{
        height: "21vh"
        
    });
    tl.to(".drop-child h5", {
        display:"block"
})
    tl.to(".drop-child h5", {
        y:20,
        duration:0.3,
        stagger :{
            amount:0.2
        }
    })
})
}
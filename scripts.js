window.addEventListener('resize', movecontent());

async function movecontent() {
    let topnavheight;
    topnavheight = document.getElementById('topnav').getBoundingClientRect().height;
    document.getElementById('content').style.marginTop = topnavheight+10 + "px";
    console.log(topnavheight + "px");
}
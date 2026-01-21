let btn = document.querySelector("button")
let supper = document.querySelector(".supper")
    // let body = document.querySelector("body")



btn.addEventListener("click", function() {

    let t = document.querySelector("#title")
    let c = document.querySelector("#chainal")
    let v = document.querySelector("#views")
    let d = document.querySelector("#dureation")
    let tim = document.querySelector("#time")
    let img = document.querySelector("#image")

    let title = t.value;
    let chainal = c.value;
    let views = v.value;
    let dureation = d.value;
    let time = tim.value;
    let image = img.value;



    createVideo(image, time, title, chainal, views, dureation);

})

const element = (tag, clas) => Object.assign(document.createElement(tag), { className: clas });




const createVideo = (image, tim, tit, ch, vi, du) => {
    let container = element("div", "container");
    supper.prepend(container);

    let chard = element("div", "chard")
    container.prepend(chard)

    let thamnel = element("div", "thamnel")
    chard.prepend(thamnel)
    let img = element("img", "img")
    thamnel.prepend(img)
    img.setAttribute("src", image)
    let time = element("p", "time")
    thamnel.append(time)
    time.innerText = tim

    let info = element("div", "info")
    chard.append(info)

    let title = element("p", "title")
    info.prepend(title)
    title.innerText = tit

    let aboutChainal = element("p", "about-chainal")
    info.append(aboutChainal)
    aboutChainal.innerText = `${ch}  *  ${vi} views  *  ${du}`

}
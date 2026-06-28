let obj = {
    x: 10,
    y: 20,
    fn: function () {
        let x = 100;
        let y = 200;
            const arrow = () => {
            console.log(this.x, this.y);
            }
            arrow();    }
}

obj.fn();
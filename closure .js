function main(name) {

    function myname() {
        console.log(name);
    }

    return myname;
}

 let fn=main("Mayank");

fn();
fn();

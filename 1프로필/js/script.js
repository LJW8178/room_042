$(document).ready(function() {
    $(".web-btn").click(function() {
        $(".project-popup").addClass("active")
    });
    $(".project-popup__close").click(function() {
        $(this).closest(".project-popup").removeClass("active");
    });

    let num = 0;
    $(".popup-img").click(function() {
        if (num % 2 === 0) {
            $().메서드();
        }
        else {
            $().메서드();
        }

        num++;
    });
});

$(function () {
    CallServiceMenuAjax("ALL");
    callTipoCambio(1, "CRC");

    $("#menu-flters .filmenu").on("click", function () {
        $("#menu-flters .filmenu").removeClass("filter-active").attr("aria-pressed", "false");
        $(this).addClass("filter-active").attr("aria-pressed", "true");
        CargaMenu($(this).data("tipo"));
    });

    $("#tipoCambio").on("change", function () {
        callTipoCambio(2, this.value);
    });
});

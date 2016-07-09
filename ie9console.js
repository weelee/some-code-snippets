/* handle IE9 console problem */
if (!window.console) { 
  window.console = {
    log: function () {},
    debug: function () {},
    info: function () {},
    warn: function () {},
    error: function () {}
  }; 
}

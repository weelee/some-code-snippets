/* get the current browser window width */

/* screen widths as defined in bootstrap */
var windowidth_xs = 480;
var windowidth_sm = 768;
var windowidth_md = 992;
var windowidth_lg = 1200;

function get_windowidth ()
{
  return window.width || document.documentElement.clientWidth || document.body.clientWidth;
}

function is_xs ()
{
  return (get_windowidth () < windowidth_sm);
}

function is_sm ()
{
  return (get_windowidth () >= windowidth_sm && get_windowidth () < windowidth_md);
}

function is_atleast_sm ()
{
  return (get_windowidth () >= windowidth_sm);
}

function is_md ()
{
  return (get_windowidth () >= windowidth_md && get_windowidth () < windowidth_lg);
}

function is_atleast_md ()
{
  return (get_windowidth () >= windowidth_md);
}

function is_lg ()
{
  return (get_windowidth () >= windowidth_lg);
}

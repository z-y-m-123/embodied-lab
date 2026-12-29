// SPDX-License-Identifier: GPL-2.0
#include <linux/init.h>
#include <linux/module.h>

static int __init edusoc_hello_init(void)
{
    pr_info("edusoc_hello: init\n");
    return 0;
}
static void __exit edusoc_hello_exit(void)
{
    pr_info("edusoc_hello: exit\n");
}
module_init(edusoc_hello_init);
module_exit(edusoc_hello_exit);
MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("Electronics study club: isolated VM hello module");

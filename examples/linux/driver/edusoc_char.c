// SPDX-License-Identifier: GPL-2.0
/* Teaching device only: 64-byte RAM mailbox, no real hardware or GPIO. */
#include <linux/init.h>
#include <linux/errno.h>
#include <linux/module.h>
#include <linux/fs.h>
#include <linux/miscdevice.h>
#include <linux/mutex.h>
#include <linux/uaccess.h>
#include <linux/string.h>

#define EDUSOC_CAP 64
static char mailbox[EDUSOC_CAP] = "ready\n";
static size_t used = 6;
static DEFINE_MUTEX(mailbox_lock);

/* Each open has its own file offset. Reopen to read from the start. */
static ssize_t edu_read(struct file *file, char __user *dst,
                        size_t count, loff_t *pos)
{
    ssize_t ret;
    mutex_lock(&mailbox_lock);
    ret = simple_read_from_buffer(dst, count, pos, mailbox, used);
    mutex_unlock(&mailbox_lock);
    return ret;
}

/* A successful write replaces the message and resets THIS descriptor's offset.
 * Oversized or faulty writes leave the previous message untouched.
 * Userspace copy can sleep; never call this from hard IRQ context. */
static ssize_t edu_write(struct file *file, const char __user *src,
                         size_t count, loff_t *pos)
{
    char tmp[EDUSOC_CAP];

    if (!count)
        return 0;
    if (count > EDUSOC_CAP)
        return -EMSGSIZE;
    if (copy_from_user(tmp, src, count))
        return -EFAULT;

    mutex_lock(&mailbox_lock);
    memcpy(mailbox, tmp, count);
    used = count;
    *pos = 0;
    mutex_unlock(&mailbox_lock);
    return count;
}

static const struct file_operations edu_fops = {
    .owner = THIS_MODULE,
    .read = edu_read,
    .write = edu_write,
};

static struct miscdevice edu_dev = {
    .minor = MISC_DYNAMIC_MINOR,
    .name = "edusoc_lab",
    .fops = &edu_fops,
    .mode = 0600,
};

static int __init edu_init(void)
{
    int ret = misc_register(&edu_dev);
    if (ret)
        return ret;
    pr_info("edusoc_lab: registered\n");
    return 0;
}
static void __exit edu_exit(void)
{
    misc_deregister(&edu_dev);
    pr_info("edusoc_lab: removed\n");
}
module_init(edu_init);
module_exit(edu_exit);
MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("Electronics study club: RAM mailbox misc device");

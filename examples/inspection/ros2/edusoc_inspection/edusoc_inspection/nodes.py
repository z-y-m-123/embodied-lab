"""ROS 2 Humble example. Publishes ONLY isolated teaching topics, never /cmd_vel."""
import time
import rclpy
from rclpy.node import Node
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy
from std_msgs.msg import Int64MultiArray, String

def profile():
    return QoSProfile(depth=1,reliability=ReliabilityPolicy.BEST_EFFORT,
                      durability=DurabilityPolicy.VOLATILE)

class Source(Node):
    def __init__(self):
        super().__init__('edusoc_source')
        self.pub=self.create_publisher(Int64MultiArray,'/edusoc_inspection/frame',profile())
        self.seq=0
        self.timer=self.create_timer(.04,self.tick)
    def tick(self):
        msg=Int64MultiArray()
        # Same-host monotonic time only; not a cross-machine or ROS time stamp.
        msg.data=[self.seq,time.monotonic_ns()//1_000_000,850]
        self.seq+=1
        self.pub.publish(msg)

class Monitor(Node):
    def __init__(self):
        super().__init__('edusoc_monitor')
        self.latest=None
        self.pub=self.create_publisher(String,'/edusoc_inspection/status',10)
        self.sub=self.create_subscription(Int64MultiArray,'/edusoc_inspection/frame',self.receive,profile())
        self.timer=self.create_timer(.02,self.tick)
    def receive(self,msg):
        if len(msg.data)==3:
            seq,stamp,rng=msg.data
            if 0<=rng<=2000 and (self.latest is None or stamp>=self.latest[1]):
                self.latest=(seq,stamp,rng)
    def tick(self):
        now=time.monotonic_ns()//1_000_000
        age=now-self.latest[1] if self.latest else -1
        status=String()
        status.data='FRESH' if 0<=age<=120 else 'STALE'
        self.pub.publish(status)

def run(cls):
    rclpy.init()
    node=cls()
    try:rclpy.spin(node)
    except KeyboardInterrupt:pass
    finally:node.destroy_node();rclpy.try_shutdown()

def source_main():run(Source)
def monitor_main():run(Monitor)

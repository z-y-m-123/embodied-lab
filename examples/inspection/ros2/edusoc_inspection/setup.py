from setuptools import setup
package_name='edusoc_inspection'
setup(name=package_name,version='0.1.0',packages=[package_name],
      data_files=[('share/ament_index/resource_index/packages',['resource/'+package_name]),
                  ('share/'+package_name,['package.xml'])],
      install_requires=['setuptools'],zip_safe=True,
      maintainer='Electronics study club',maintainer_email='example@example.invalid',
      description='Isolated deadline monitor for teaching',license='Apache-2.0',
      entry_points={'console_scripts':['source = edusoc_inspection.nodes:source_main',
                                      'monitor = edusoc_inspection.nodes:monitor_main']})

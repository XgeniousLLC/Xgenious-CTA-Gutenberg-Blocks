import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    SelectControl,
    __experimentalBoxControl as BoxControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-text-link', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            title,
            titleColor,
            showIcon,
            icon,
            description,
            descriptionColor,
            highlightColor,
            links,
            linkColor,
            linkHoverColor,
            showArrows,
            backgroundColor,
            borderColor,
            borderWidth,
            borderPosition,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft,
            marginTop,
            marginBottom,
            linksLayout,
            linksGap,
            fontSize,
            titleFontSize
        } = attributes;
        
        const blockProps = useBlockProps();

        const addLink = () => {
            const newLinks = [...links, {
                text: 'New Link',
                url: '#',
                id: Date.now()
            }];
            setAttributes({ links: newLinks });
        };

        const removeLink = (index) => {
            const newLinks = links.filter((_, i) => i !== index);
            setAttributes({ links: newLinks });
        };

        const updateLink = (index, field, value) => {
            const newLinks = [...links];
            newLinks[index][field] = value;
            setAttributes({ links: newLinks });
        };

        const containerStyle = {
            backgroundColor,
            [`border-${borderPosition}`]: `${borderWidth}px solid ${borderColor}`,
            padding: `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`,
            margin: `${marginTop}px 0 ${marginBottom}px 0`,
            '--highlight-color': highlightColor,
            '--link-color': linkColor,
            '--link-hover-color': linkHoverColor,
            '--links-gap': `${linksGap}px`,
            fontSize: `${fontSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Content Settings', 'xgcta')} initialOpen={true}>
                        <ToggleControl
                            label={__('Show Icon', 'xgcta')}
                            checked={showIcon}
                            onChange={(value) => setAttributes({ showIcon: value })}
                        />
                        {showIcon && (
                            <TextControl
                                label={__('Icon (Emoji or Text)', 'xgcta')}
                                value={icon}
                                onChange={(value) => setAttributes({ icon: value })}
                                placeholder="💡"
                            />
                        )}
                        <RangeControl
                            label={__('Title Font Size', 'xgcta')}
                            value={titleFontSize}
                            onChange={(value) => setAttributes({ titleFontSize: value })}
                            min={12}
                            max={32}
                        />
                        <RangeControl
                            label={__('Content Font Size', 'xgcta')}
                            value={fontSize}
                            onChange={(value) => setAttributes({ fontSize: value })}
                            min={12}
                            max={24}
                        />
                    </PanelBody>

                    <PanelBody title={__('Colors', 'xgcta')} initialOpen={false}>
                        <p>{__('Title Color', 'xgcta')}</p>
                        <ColorPalette
                            value={titleColor}
                            onChange={(value) => setAttributes({ titleColor: value })}
                        />
                        <p>{__('Description Color', 'xgcta')}</p>
                        <ColorPalette
                            value={descriptionColor}
                            onChange={(value) => setAttributes({ descriptionColor: value })}
                        />
                        <p>{__('Highlight Color (for amounts, etc.)', 'xgcta')}</p>
                        <ColorPalette
                            value={highlightColor}
                            onChange={(value) => setAttributes({ highlightColor: value })}
                        />
                        <p>{__('Link Color', 'xgcta')}</p>
                        <ColorPalette
                            value={linkColor}
                            onChange={(value) => setAttributes({ linkColor: value })}
                        />
                        <p>{__('Link Hover Color', 'xgcta')}</p>
                        <ColorPalette
                            value={linkHoverColor}
                            onChange={(value) => setAttributes({ linkHoverColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Links Management', 'xgcta')} initialOpen={false}>
                        <SelectControl
                            label={__('Links Layout', 'xgcta')}
                            value={linksLayout}
                            options={[
                                { label: 'Horizontal', value: 'horizontal' },
                                { label: 'Vertical', value: 'vertical' }
                            ]}
                            onChange={(value) => setAttributes({ linksLayout: value })}
                        />
                        <RangeControl
                            label={__('Links Gap', 'xgcta')}
                            value={linksGap}
                            onChange={(value) => setAttributes({ linksGap: value })}
                            min={5}
                            max={50}
                        />
                        <ToggleControl
                            label={__('Show Arrow Icons', 'xgcta')}
                            checked={showArrows}
                            onChange={(value) => setAttributes({ showArrows: value })}
                        />
                        {links.map((link, index) => (
                            <div key={link.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                <h4>{__('Link', 'xgcta')} {index + 1}</h4>
                                <TextControl
                                    label={__('Link Text', 'xgcta')}
                                    value={link.text}
                                    onChange={(value) => updateLink(index, 'text', value)}
                                />
                                <TextControl
                                    label={__('Link URL', 'xgcta')}
                                    value={link.url}
                                    onChange={(value) => updateLink(index, 'url', value)}
                                />
                                {links.length > 1 && (
                                    <Button
                                        isDestructive
                                        onClick={() => removeLink(index)}
                                        style={{ marginTop: '5px' }}
                                    >
                                        {__('Remove Link', 'xgcta')}
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button isPrimary onClick={addLink}>
                            {__('Add Link', 'xgcta')}
                        </Button>
                    </PanelBody>

                    <PanelBody title={__('Background & Border', 'xgcta')} initialOpen={false}>
                        <p>{__('Background Color', 'xgcta')}</p>
                        <ColorPalette
                            value={backgroundColor}
                            onChange={(value) => setAttributes({ backgroundColor: value })}
                        />
                        <p>{__('Border Color', 'xgcta')}</p>
                        <ColorPalette
                            value={borderColor}
                            onChange={(value) => setAttributes({ borderColor: value })}
                        />
                        <SelectControl
                            label={__('Border Position', 'xgcta')}
                            value={borderPosition}
                            options={[
                                { label: 'Left', value: 'left' },
                                { label: 'Right', value: 'right' },
                                { label: 'Top', value: 'top' },
                                { label: 'Bottom', value: 'bottom' }
                            ]}
                            onChange={(value) => setAttributes({ borderPosition: value })}
                        />
                        <RangeControl
                            label={__('Border Width', 'xgcta')}
                            value={borderWidth}
                            onChange={(value) => setAttributes({ borderWidth: value })}
                            min={1}
                            max={20}
                        />
                    </PanelBody>

                    <PanelBody title={__('Spacing', 'xgcta')} initialOpen={false}>
                        <h4>{__('Padding', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={paddingTop}
                            onChange={(value) => setAttributes({ paddingTop: value })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Right', 'xgcta')}
                            value={paddingRight}
                            onChange={(value) => setAttributes({ paddingRight: value })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={paddingBottom}
                            onChange={(value) => setAttributes({ paddingBottom: value })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Left', 'xgcta')}
                            value={paddingLeft}
                            onChange={(value) => setAttributes({ paddingLeft: value })}
                            min={0}
                            max={100}
                        />
                        <h4>{__('Margin', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={marginTop}
                            onChange={(value) => setAttributes({ marginTop: value })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={marginBottom}
                            onChange={(value) => setAttributes({ marginBottom: value })}
                            min={0}
                            max={100}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <div {...blockProps}>
                    <div className="xgcta-textlink-container" style={containerStyle}>
                        <RichText
                            tagName="h4"
                            className="xgcta-textlink-title"
                            style={titleStyle}
                            value={showIcon ? `${icon} ${title.replace(icon, '').trim()}` : title.replace(/^[^\w\s]+\s*/, '')}
                            onChange={(value) => {
                                if (showIcon) {
                                    const withoutIcon = value.replace(icon, '').trim();
                                    setAttributes({ title: withoutIcon });
                                } else {
                                    setAttributes({ title: value });
                                }
                            }}
                            placeholder={__('Enter title...', 'xgcta')}
                            allowedFormats={[]}
                        />
                        <RichText
                            tagName="div"
                            className="xgcta-textlink-description"
                            style={descriptionStyle}
                            value={description}
                            onChange={(value) => setAttributes({ description: value })}
                            placeholder={__('Enter description...', 'xgcta')}
                            multiline="p"
                            allowedFormats={['core/bold', 'core/italic']}
                        />
                        <div className={`xgcta-textlink-links xgcta-textlink-links--${linksLayout}`}>
                            {links.map((link, index) => (
                                <a 
                                    key={link.id} 
                                    href={link.url}
                                    className="xgcta-textlink-link"
                                    onClick={(e) => e.preventDefault()}
                                >
                                    {link.text}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { 
            title,
            titleColor,
            showIcon,
            icon,
            description,
            descriptionColor,
            highlightColor,
            links,
            linkColor,
            linkHoverColor,
            showArrows,
            backgroundColor,
            borderColor,
            borderWidth,
            borderPosition,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft,
            marginTop,
            marginBottom,
            linksLayout,
            linksGap,
            fontSize,
            titleFontSize
        } = attributes;
        
        const blockProps = useBlockProps.save();

        const containerStyle = {
            backgroundColor,
            [`border-${borderPosition}`]: `${borderWidth}px solid ${borderColor}`,
            padding: `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`,
            margin: `${marginTop}px 0 ${marginBottom}px 0`,
            '--highlight-color': highlightColor,
            '--link-color': linkColor,
            '--link-hover-color': linkHoverColor,
            '--links-gap': `${linksGap}px`,
            fontSize: `${fontSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor
        };

        const displayTitle = showIcon ? `${icon} ${title}` : title;

        return (
            <div {...blockProps}>
                <div className="xgcta-textlink-container" style={containerStyle}>
                    <h4 className="xgcta-textlink-title" style={titleStyle}>
                        {displayTitle}
                    </h4>
                    <RichText.Content 
                        tagName="div"
                        className="xgcta-textlink-description"
                        style={descriptionStyle}
                        value={description || "<p>Enter your description here...</p>"}
                    />
                    <div className={`xgcta-textlink-links xgcta-textlink-links--${linksLayout} ${showArrows ? 'xgcta-textlink-links--with-arrows' : ''}`}>
                        {links.map((link) => (
                            <a 
                                key={link.id} 
                                href={link.url}
                                className="xgcta-textlink-link"
                            >
                                {link.text}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        );
    }
});
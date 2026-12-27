# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,379、ページの関数の一番上の関数 1,808、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24790 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32967 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31985 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26210 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5770 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33884 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24534 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27664 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29788 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14859 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36742 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18242 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26879 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23619 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9744 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20925 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35034 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22612 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21697 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18465 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12262 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23411 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31578 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28093 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19029 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34729 | 146 | tools | 0480-tools-1.js |
| revShells | 17721 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17985 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5066 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15563 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12432 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1894 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2889 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1715 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11486 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1901 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2394 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28274 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8859 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2856 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28387 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31857 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1898 | 57 | 2 | keepLine, releaseKept |
| histSel | 1875 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1903 | 8 | 2 | liveCell, liveCellOff |
| page | 2185 | 8 | 2 | setPage, settingsChanged |
| sugData | 13601 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1877 | 5 | 2 | memAdd, memOp |
| backupTip | 38941 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1875 | 4 | 2 | closeNews, showNews |
| fromBand | 1904 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5692 | 4 | 2 | commit, commitWork |
| stopping | 5692 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39006 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1875 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1903 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1974 | 2 | 2 | autoFold, foldKeys |
| refitT | 869 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 955 | 1 | 2 | openSettings, saveSettings |
| livePending | 1902 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3611 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5692 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12921 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13601 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37635 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38249 | 1 | 2 | fileSaved, saveText |
| S | 920 | 81 | 1 | openSettings |
| NF | 987 | 46 | 1 | applyNumFmt |
| commaMode | 987 | 30 | 1 | applyNumFmt |
| engineReady | 3611 | 11 | 1 | startEngine |
| ansNos | 1733 | 10 | 1 | setAnsNos |
| PRO | 1273 | 6 | 1 | proChanged |
| dualKeys | 2394 | 6 | 1 | applyDualKeys |
| keysFolded | 2438 | 6 | 1 | foldKeys |
| rpnKeys | 2349 | 5 | 1 | buildKeypad |
| histTouching | 1917 | 4 | 1 | histTouchEnd |
| digitsSeen | 29204 | 4 | 1 | digitsMark |
| histReveal | 1907 | 3 | 1 | revealHistLine |
| pinch | 2034 | 3 | 1 | bindPinch |
| engineName | 37147 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1902 | 2 | 1 | showPreview |
| progEl | 2566 | 2 | 1 | progBand |
| rpnEl | 2766 | 2 | 1 | rpnPaint |
| previewTimer | 3611 | 2 | 1 | exprChanged |
| busyTimer | 5692 | 2 | 1 | commitWork |
| flashTimer | 6063 | 2 | 1 | flashRecorded |
| iRad | 15974 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 847 | 1 | — | 0040-settings.js |
| clampText | 848 | 1 | — | 0040-settings.js |
| textFactor | 849 | 1 | — | 0040-settings.js |
| textScale | 850 | 1 | — | 0040-settings.js |
| histScale | 851 | 1 | — | 0040-settings.js |
| wrapMode | 859 | 1 | — | 0040-settings.js |
| wrapChars | 860 | 1 | — | 0040-settings.js |
| applyWrap | 861 | 5 | — | 0040-settings.js |
| applyTextSize | 872 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 888 | 5 | refitT | 0040-settings.js |
| setTextFactor | 895 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 969 | 4 | — | 0050-number-format.js |
| localeFormat | 976 | 11 | — | 0050-number-format.js |
| groupLike | 994 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1009 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1048 | 14 | — | 0050-number-format.js |
| isDigit | 1062 | 1 | — | 0050-number-format.js |
| ungroupDots | 1068 | 5 | — | 0050-number-format.js |
| unApart | 1076 | 1 | — | 0050-number-format.js |
| toInternal | 1077 | 12 | — | 0050-number-format.js |
| basedPoint | 1090 | 1 | — | 0050-number-format.js |
| toDisplay | 1095 | 1 | — | 0050-number-format.js |
| answerDisplay | 1097 | 1 | — | 0050-number-format.js |
| withSigns | 1098 | 7 | — | 0050-number-format.js |
| displayed | 1105 | 8 | — | 0050-number-format.js |
| mathSource | 1130 | 13 | — | 0050-number-format.js |
| commaMath | 1144 | 17 | — | 0050-number-format.js |
| decSign | 1162 | 1 | — | 0050-number-format.js |
| digitSpaces | 1174 | 27 | — | 0050-number-format.js |
| groupedRun | 1204 | 11 | — | 0050-number-format.js |
| barsProblem | 1218 | 5 | — | 0050-number-format.js |
| formatProblem | 1224 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1274 | 8 | — | 0060-pro.js |
| proOffered | 1282 | 1 | — | 0060-pro.js |
| hasPro | 1283 | 1 | — | 0060-pro.js |
| proGate | 1354 | 6 | — | 0060-pro.js |
| maxPrecision | 1360 | 1 | — | 0060-pro.js |
| try3dLeft | 1370 | 4 | — | 0060-pro.js |
| can3d | 1374 | 1 | — | 0060-pro.js |
| may3d | 1376 | 1 | — | 0060-pro.js |
| open3dOk | 1378 | 6 | — | 0060-pro.js |
| startTry3d | 1384 | 6 | — | 0060-pro.js |
| endTry3d | 1391 | 7 | — | 0060-pro.js |
| showTry3d | 1398 | 1 | — | 0060-pro.js |
| trycadLeft | 1403 | 1 | — | 0060-pro.js |
| trycadMark | 1407 | 1 | — | 0060-pro.js |
| trycadWasOn | 1408 | 1 | — | 0060-pro.js |
| cadOk | 1409 | 12 | — | 0060-pro.js |
| endTrycad | 1421 | 6 | — | 0060-pro.js |
| left3d | 1429 | 6 | — | 0060-pro.js |
| reviewApi | 1459 | 4 | — | 0060-pro.js |
| reviewRec | 1463 | 1 | — | 0060-pro.js |
| installTime | 1471 | 6 | — | 0060-pro.js |
| reviewWhy | 1478 | 22 | — | 0060-pro.js |
| reviewMoment | 1501 | 6 | — | 0060-pro.js |
| askReview | 1507 | 6 | — | 0060-pro.js |
| reviewNote | 1513 | 1 | — | 0060-pro.js |
| noteUse | 1519 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1524 | 9 | — | 0060-pro.js |
| reviewDone | 1534 | 7 | — | 0060-pro.js |
| decimalsOnly | 1548 | 1 | — | 0060-pro.js |
| withFraction | 1550 | 1 | — | 0060-pro.js |
| optsFor | 1551 | 4 | — | 0060-pro.js |
| addNotes | 1558 | 4 | — | 0060-pro.js |
| exactBeside | 1565 | 4 | — | 0060-pro.js |
| plainerForms | 1569 | 19 | — | 0060-pro.js |
| engineOpts | 1588 | 7 | — | 0060-pro.js |
| timeLimit | 1620 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1638 | 14 | — | 0070-history.js |
| histLineCheck | 1680 | 16 | — | 0070-history.js |
| validAnsNo | 1696 | 1 | — | 0070-history.js |
| histNoOf | 1714 | 1 | — | 0070-history.js |
| numberLines | 1717 | 6 | histNo | 0070-history.js |
| ansSkip | 1732 | 1 | — | 0070-history.js |
| setAnsNos | 1741 | 4 | ansNos | 0070-history.js |
| ansOf | 1747 | 13 | — | 0070-history.js |
| ansFollowHistory | 1762 | 9 | — | 0070-history.js |
| ansOfNow | 1772 | 7 | — | 0070-history.js |
| keepAsAns | 1781 | 15 | — | 0070-history.js |
| ansAgain | 1796 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1819 | 6 | — | 0070-history.js |
| ansNowAt | 1826 | 6 | — | 0070-history.js |
| toAsk | 1847 | 1 | — | 0070-history.js |
| askUses | 1848 | 16 | — | 0070-history.js |
| saveHistoryNow | 1865 | 1 | — | 0070-history.js |
| trimHistory | 1868 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1928 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1934 | 1 | — | 0080-elements-1.js |
| histUser | 1935 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1936 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1962 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1977 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1988 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2010 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2016 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2035 | 1 | — | 0080-elements-1.js |
| pinchApply | 2038 | 9 | — | 0080-elements-1.js |
| freezeLong | 2051 | 9 | — | 0080-elements-1.js |
| thawLong | 2060 | 1 | — | 0080-elements-1.js |
| bindPinch | 2061 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2171 | 1 | — | 0080-elements-1.js |
| makeKey | 2210 | 46 | — | 0080-elements-1.js |
| bindPress | 2259 | 25 | — | 0080-elements-1.js |
| openVarPop | 2287 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2299 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2305 | 1 | — | 0080-elements-1.js |
| symPage | 2309 | 23 | — | 0080-elements-1.js |
| symFields | 2333 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2350 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2396 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2419 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2420 | 12 | — | 0080-elements-1.js |
| foldKeys | 2439 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2455 | 35 | — | 0080-elements-1.js |
| setPage | 2490 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2503 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2516 | 9 | — | 0080-elements-1.js |
| progOn | 2536 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2537 | 4 | — | 0080-elements-1.js |
| progType | 2542 | 7 | — | 0080-elements-1.js |
| progInt | 2550 | 5 | — | 0080-elements-1.js |
| progParts | 2555 | 11 | — | 0080-elements-1.js |
| progBand | 2567 | 10 | progEl | 0080-elements-1.js |
| progSave | 2577 | 1 | — | 0080-elements-1.js |
| rpnClean | 2593 | 10 | — | 0080-elements-1.js |
| rpnItem | 2604 | 8 | — | 0080-elements-1.js |
| rpnLine | 2613 | 1 | — | 0080-elements-1.js |
| rpnFill | 2615 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2622 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2629 | 1 | — | 0080-elements-1.js |
| rpnSave | 2631 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2632 | 1 | — | 0080-elements-1.js |
| rpnKey | 2636 | 7 | — | 0080-elements-1.js |
| rpnArg | 2646 | 14 | — | 0080-elements-1.js |
| rpnWork | 2663 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2673 | 1 | — | 0080-elements-1.js |
| rpnTake | 2674 | 16 | — | 0080-elements-1.js |
| rpnOp | 2690 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2715 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2726 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2737 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2743 | 7 | — | 0080-elements-1.js |
| rpnShown | 2754 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2767 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2796 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2799 | 6 | — | 0080-elements-1.js |
| progRefresh | 2806 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2811 | 37 | — | 0080-elements-1.js |
| offerUndo | 2857 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2862 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2880 | 6 | — | 0080-elements-1.js |
| nfOpts | 2890 | 1 | — | 0080-elements-1.js |
| tgt | 2894 | 1 | — | 0080-elements-1.js |
| boxed | 2894 | 1 | — | 0080-elements-1.js |
| targetChanged | 2897 | 1 | — | 0080-elements-1.js |
| boxSelected | 2899 | 1 | — | 0080-elements-1.js |
| stepOver | 2901 | 1 | — | 0080-elements-1.js |
| insert | 2902 | 34 | — | 0080-elements-1.js |
| naturalKey | 2941 | 17 | — | 0080-elements-1.js |
| naturalMove | 2960 | 11 | — | 0080-elements-1.js |
| mlOn | 2979 | 1 | — | 0080-elements-1.js |
| mlSetup | 2990 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3021 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3023 | 1 | — | 0080-elements-1.js |
| mlFromField | 3027 | 22 | — | 0080-elements-1.js |
| mlPlain | 3049 | 5 | — | 0080-elements-1.js |
| mlChanged | 3056 | 9 | — | 0080-elements-1.js |
| mlText | 3065 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3066 | 2 | — | 0080-elements-1.js |
| mlWords | 3069 | 5 | — | 0080-elements-1.js |
| mlInsert | 3075 | 14 | — | 0080-elements-1.js |
| mlAction | 3090 | 8 | — | 0080-elements-1.js |
| action | 3098 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3188 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3307 | 14 | — | 0080-elements-1.js |
| autosize | 3321 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3343 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3350 | 15 | — | 0080-elements-1.js |
| revealX | 3365 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3388 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3423 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3424 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3460 | 1 | — | 0086-key-modes.js |
| kmParen | 3462 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3468 | 5 | — | 0086-key-modes.js |
| kmBuild | 3473 | 12 | — | 0086-key-modes.js |
| firstModes | 3486 | 5 | — | 0086-key-modes.js |
| kmTitle | 3491 | 1 | — | 0086-key-modes.js |
| kmChoose | 3492 | 5 | — | 0086-key-modes.js |
| kmSet | 3497 | 4 | — | 0086-key-modes.js |
| kmSync | 3502 | 23 | — | 0086-key-modes.js |
| kmLeave | 3526 | 1 | — | 0086-key-modes.js |
| focusExpr | 3527 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3541 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3560 | 9 | — | 0090-elements-2.js |
| givenExpr | 3576 | 25 | — | 0090-elements-2.js |
| normalizeField | 3601 | 7 | — | 0090-elements-2.js |
| noteField | 3618 | 9 | — | 0090-elements-2.js |
| stepField | 3627 | 13 | — | 0090-elements-2.js |
| syncTyping | 3642 | 1 | — | 0090-elements-2.js |
| exprChanged | 3643 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3664 | 1 | — | 0090-elements-2.js |
| asRead | 3665 | 1 | — | 0090-elements-2.js |
| treeProblem | 3667 | 23 | — | 0090-elements-2.js |
| isOpen | 3691 | 1 | — | 0090-elements-2.js |
| updateMathView | 3695 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3728 | 9 | — | 0090-elements-2.js |
| mathMarks | 3740 | 9 | — | 0090-elements-2.js |
| naturalSource | 3755 | 8 | — | 0090-elements-2.js |
| revealAt | 3763 | 10 | — | 0090-elements-2.js |
| revealIn | 3774 | 5 | — | 0090-elements-2.js |
| inputNotes | 3825 | 72 | — | 0090-elements-2.js |
| withNotes | 3899 | 10 | — | 0090-elements-2.js |
| previewFor | 3911 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3936 | 9 | — | 0090-elements-2.js |
| previewRefs | 3948 | 9 | — | 0090-elements-2.js |
| stopPreview | 3959 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3960 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3999 | 17 | — | 0090-elements-2.js |
| resultOf | 4018 | 1 | — | 0090-elements-2.js |
| shownText | 4019 | 6 | — | 0090-elements-2.js |
| displayResult | 4025 | 7 | — | 0090-elements-2.js |
| typedAgain | 4036 | 5 | — | 0090-elements-2.js |
| copyResultText | 4041 | 5 | — | 0090-elements-2.js |
| latexOf | 4049 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4083 | 20 | — | 0090-elements-2.js |
| ungroupText | 4105 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4111 | 4 | — | 0090-elements-2.js |
| resultText | 4115 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4126 | 40 | — | 0090-elements-2.js |
| supText | 4179 | 1 | — | 0090-elements-2.js |
| topApprox | 4181 | 13 | — | 0090-elements-2.js |
| answerWords | 4197 | 6 | — | 0090-elements-2.js |
| resultLines | 4204 | 7 | — | 0090-elements-2.js |
| hasUnits | 4212 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4220 | 7 | — | 0090-elements-2.js |
| numberNodes | 4230 | 41 | — | 0090-elements-2.js |
| plainInto | 4272 | 14 | — | 0090-elements-2.js |
| groupText | 4292 | 14 | — | 0090-elements-2.js |
| mathWords | 4310 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4374 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4405 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4442 | 7 | — | 0090-elements-2.js |
| showResult | 4449 | 20 | — | 0090-elements-2.js |
| showReply | 4469 | 1 | — | 0090-elements-2.js |
| fitLines | 4472 | 34 | — | 0090-elements-2.js |
| isMathWord | 4509 | 1 | — | 0090-elements-2.js |
| mathResult | 4512 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4723 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4724 | 6 | — | 0090-elements-2.js |
| argName | 4810 | 8 | — | 0090-elements-2.js |
| argNames | 4818 | 1 | — | 0090-elements-2.js |
| kindText | 4819 | 7 | — | 0090-elements-2.js |
| localMessage | 4828 | 16 | — | 0090-elements-2.js |
| sayable | 4852 | 1 | — | 0090-elements-2.js |
| POLE | 4853 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4854 | 1 | — | 0090-elements-2.js |
| typedCall | 4856 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4860 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4871 | 1 | — | 0100-giac-1.js |
| casKind | 4875 | 4 | — | 0100-giac-1.js |
| lateReply | 4879 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4881 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4894 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4895 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4905 | 7 | — | 0100-giac-1.js |
| casHint | 4913 | 13 | — | 0100-giac-1.js |
| casLoad | 4929 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4933 | 9 | — | 0100-giac-1.js |
| casFailText | 4944 | 1 | — | 0100-giac-1.js |
| casPlain | 4951 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4952 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4957 | 6 | — | 0100-giac-1.js |
| casChecks | 4966 | 1 | — | 0100-giac-1.js |
| casSame | 4967 | 1 | — | 0100-giac-1.js |
| casClose | 4967 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4968 | 1 | — | 0100-giac-1.js |
| casCheck | 4968 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4975 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5005 | 21 | — | 0100-giac-1.js |
| casAngled | 5031 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5037 | 16 | — | 0100-giac-1.js |
| casSigned | 5056 | 9 | — | 0100-giac-1.js |
| casTry | 5066 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5214 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5237 | 65 | — | 0100-giac-1.js |
| whyNone | 5303 | 6 | — | 0100-giac-1.js |
| topArgs | 5310 | 10 | — | 0100-giac-1.js |
| orderNote | 5322 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5325 | 1 | — | 0100-giac-1.js |
| engineForm | 5326 | 1 | — | 0100-giac-1.js |
| exactAgain | 5337 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5348 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5386 | 15 | — | 0100-giac-1.js |
| quantityName | 5401 | 1 | — | 0100-giac-1.js |
| dimText | 5403 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5415 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5425 | 11 | — | 0100-giac-1.js |
| targetOf | 5437 | 19 | — | 0100-giac-1.js |
| dimSum | 5457 | 1 | — | 0100-giac-1.js |
| powersOf | 5458 | 1 | — | 0100-giac-1.js |
| sourceOf | 5460 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5479 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5480 | 1 | — | 0100-giac-1.js |
| otherKind | 5481 | 1 | — | 0100-giac-1.js |
| nearKind | 5484 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5542 | 25 | — | 0100-giac-1.js |
| showPreview | 5575 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5587 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5588 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5589 | 39 | — | 0100-giac-1.js |
| inchHint | 5631 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5645 | 1 | — | 0100-giac-1.js |
| symbolNote | 5648 | 21 | — | 0100-giac-1.js |
| inNote | 5670 | 4 | — | 0100-giac-1.js |
| inchNote | 5674 | 10 | — | 0100-giac-1.js |
| cutMessage | 5685 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5707 | 1 | — | 0100-giac-1.js |
| fieldStep | 5708 | 1 | — | 0100-giac-1.js |
| later | 5709 | 1 | — | 0100-giac-1.js |
| waits | 5710 | 1 | — | 0100-giac-1.js |
| commit | 5731 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5750 | 5 | — | 0100-giac-1.js |
| unanswered | 5757 | 7 | — | 0100-giac-1.js |
| exactCame | 5767 | 3 | — | 0100-giac-1.js |
| commitWork | 5770 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6055 | 1 | — | 0100-giac-1.js |
| keptStale | 6056 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6060 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6064 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6074 | 12 | — | 0100-giac-1.js |
| keepLine | 6086 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6127 | 20 | — | 0100-giac-1.js |
| releaseKept | 6149 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6181 | 1 | — | 0100-giac-1.js |
| keptCut | 6188 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6239 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6264 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6297 | 16 | — | 0100-giac-1.js |
| definitionKept | 6315 | 23 | — | 0100-giac-1.js |
| definitionMade | 6338 | 11 | — | 0100-giac-1.js |
| setInput | 6349 | 12 | — | 0100-giac-1.js |
| hasAns | 6367 | 1 | — | 0110-giac-2.js |
| ansResolved | 6368 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6389 | 7 | — | 0110-giac-2.js |
| announce | 6421 | 7 | — | 0110-giac-2.js |
| formBoxes | 6454 | 1 | — | 0110-giac-2.js |
| cfRow | 6456 | 1 | — | 0110-giac-2.js |
| cfCol | 6457 | 1 | — | 0110-giac-2.js |
| cfOp | 6458 | 1 | — | 0110-giac-2.js |
| cfBig | 6459 | 1 | — | 0110-giac-2.js |
| cfT | 6460 | 1 | — | 0110-giac-2.js |
| cfLbl | 6461 | 1 | — | 0110-giac-2.js |
| textWidth | 6561 | 1 | — | 0110-giac-2.js |
| cfTeX | 6563 | 1 | — | 0110-giac-2.js |
| renderTeX | 6564 | 4 | — | 0110-giac-2.js |
| scanBox | 6572 | 11 | — | 0110-giac-2.js |
| boxText | 6584 | 5 | — | 0110-giac-2.js |
| asUnknown | 6592 | 5 | — | 0110-giac-2.js |
| formUnknown | 6600 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6602 | 9 | — | 0110-giac-2.js |
| formVar | 6612 | 5 | — | 0110-giac-2.js |
| formValue | 6617 | 10 | — | 0110-giac-2.js |
| eqNames | 6628 | 4 | — | 0110-giac-2.js |
| countEq | 6632 | 1 | — | 0110-giac-2.js |
| formProblems | 6634 | 36 | — | 0110-giac-2.js |
| formMissing | 6671 | 9 | — | 0110-giac-2.js |
| openForm | 6681 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6804 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6866 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6890 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6940 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6944 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6979 | 7 | — | 0110-giac-2.js |
| showCellPos | 6986 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6991 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7020 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7030 | 1 | — | 0110-giac-2.js |
| buildEquations | 7031 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7065 | 2 | — | 0110-giac-2.js |
| removeEquation | 7067 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7078 | 6 | — | 0110-giac-2.js |
| eqSide | 7085 | 5 | — | 0110-giac-2.js |
| solveExpr | 7090 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7104 | 4 | — | 0110-giac-2.js |
| closeForm | 7108 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7120 | 4 | — | 0110-giac-2.js |
| focusBox | 7127 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7136 | 11 | — | 0110-giac-2.js |
| formEnter | 7150 | 17 | — | 0110-giac-2.js |
| formChanged | 7167 | 68 | — | 0110-giac-2.js |
| revealResult | 7239 | 14 | — | 0110-giac-2.js |
| formInsert | 7254 | 17 | — | 0110-giac-2.js |
| formCalculate | 7271 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7304 | 8 | — | 0110-giac-2.js |
| formRestore | 7312 | 8 | — | 0110-giac-2.js |
| formRemember | 7321 | 19 | — | 0110-giac-2.js |
| keepDraft | 7343 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7348 | 5 | — | 0110-giac-2.js |
| formStep | 7354 | 14 | — | 0110-giac-2.js |
| formClear | 7368 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7379 | 23 | — | 0110-giac-2.js |
| matrixCells | 7403 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7413 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7426 | 8 | — | 0110-giac-2.js |
| tableIn | 7443 | 18 | — | 0110-giac-2.js |
| splitRow | 7461 | 1 | — | 0110-giac-2.js |
| pasteValue | 7477 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7485 | 10 | — | 0110-giac-2.js |
| pastedValues | 7496 | 7 | — | 0110-giac-2.js |
| pastedCells | 7504 | 8 | — | 0110-giac-2.js |
| pasteText | 7514 | 6 | — | 0110-giac-2.js |
| clipApi | 7523 | 1 | — | 0110-giac-2.js |
| clipShow | 7526 | 4 | — | 0110-giac-2.js |
| clipLook | 7530 | 8 | — | 0110-giac-2.js |
| clipPaste | 7538 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7551 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7620 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7629 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7658 | 27 | — | 0110-giac-2.js |
| parseBlock | 7686 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7700 | 21 | — | 0110-giac-2.js |
| formPaste | 7721 | 28 | — | 0110-giac-2.js |
| splitTop | 7751 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7762 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7805 | 9 | — | 0110-giac-2.js |
| hasX | 7820 | 1 | — | 0110-giac-2.js |
| r6 | 7821 | 1 | — | 0110-giac-2.js |
| eqVars | 7822 | 4 | — | 0110-giac-2.js |
| formGraphable | 7826 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7846 | 12 | — | 0110-giac-2.js |
| around | 7858 | 1 | — | 0110-giac-2.js |
| pairText | 7860 | 1 | — | 0110-giac-2.js |
| formGraph | 7861 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7945 | 11 | — | 0120-giac-3.js |
| plotSystem | 7957 | 15 | — | 0120-giac-3.js |
| matrixRows | 7983 | 15 | — | 0120-giac-3.js |
| graphRoute | 7998 | 39 | — | 0120-giac-3.js |
| graphOf | 8037 | 23 | — | 0120-giac-3.js |
| graphLabel | 8061 | 2 | — | 0120-giac-3.js |
| plottable | 8068 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8077 | 1 | — | 0120-giac-3.js |
| beforeClose | 8079 | 4 | — | 0120-giac-3.js |
| selectBox | 8085 | 17 | — | 0120-giac-3.js |
| firstPart | 8104 | 1 | — | 0120-giac-3.js |
| referenceParts | 8118 | 1 | — | 0120-giac-3.js |
| referenceText | 8119 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8120 | 1 | — | 0120-giac-3.js |
| lineRefs | 8122 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8123 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8150 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8172 | 1 | — | 0120-giac-3.js |
| asValue | 8175 | 1 | — | 0120-giac-3.js |
| refsPut | 8177 | 23 | — | 0120-giac-3.js |
| putAns | 8206 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8217 | 1 | — | 0120-giac-3.js |
| isOwnName | 8228 | 1 | — | 0120-giac-3.js |
| ansApart | 8229 | 1 | — | 0120-giac-3.js |
| ansFixed | 8230 | 12 | — | 0120-giac-3.js |
| ansNot | 8242 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8256 | 1 | — | 0120-giac-3.js |
| hasConstant | 8289 | 4 | — | 0120-giac-3.js |
| rowValue | 8294 | 9 | — | 0120-giac-3.js |
| insertText | 8307 | 1 | — | 0120-giac-3.js |
| wrapValue | 8308 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8311 | 7 | — | 0120-giac-3.js |
| roundHowText | 8319 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8325 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8331 | 1 | — | 0120-giac-3.js |
| sureZeros | 8336 | 5 | — | 0120-giac-3.js |
| farFrom | 8342 | 8 | — | 0120-giac-3.js |
| halfUlp | 8351 | 1 | — | 0120-giac-3.js |
| keptValue | 8359 | 11 | — | 0120-giac-3.js |
| applyUnc | 8372 | 1 | — | 0120-giac-3.js |
| settlePM | 8377 | 1 | — | 0120-giac-3.js |
| settleUnc | 8382 | 24 | — | 0120-giac-3.js |
| pmRight | 8423 | 1 | — | 0120-giac-3.js |
| lossKind | 8424 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8439 | 1 | — | 0120-giac-3.js |
| lossFound | 8443 | 18 | — | 0120-giac-3.js |
| settleLoss | 8463 | 35 | — | 0120-giac-3.js |
| lossPreview | 8500 | 6 | — | 0120-giac-3.js |
| decParts | 8508 | 1 | — | 0120-giac-3.js |
| sigDigits | 8510 | 1 | — | 0120-giac-3.js |
| roundSig | 8512 | 1 | — | 0120-giac-3.js |
| decAgree | 8514 | 1 | — | 0120-giac-3.js |
| curPrecision | 8516 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8520 | 1 | — | 0120-giac-3.js |
| ansBack | 8536 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8554 | 1 | — | 0120-giac-3.js |
| bigGet | 8560 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8563 | 1 | — | 0120-giac-3.js |
| bigTried | 8564 | 1 | — | 0120-giac-3.js |
| hpGet | 8565 | 1 | — | 0120-giac-3.js |
| selUnc | 8569 | 5 | — | 0120-giac-3.js |
| lineUsable | 8575 | 1 | — | 0120-giac-3.js |
| refApprox | 8577 | 7 | — | 0120-giac-3.js |
| refineRefs | 8588 | 36 | — | 0120-giac-3.js |
| askExact | 8634 | 8 | — | 0120-giac-3.js |
| askValue | 8642 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8658 | 23 | — | 0120-giac-3.js |
| knowSure | 8683 | 26 | — | 0120-giac-3.js |
| sureRefs | 8710 | 6 | — | 0120-giac-3.js |
| lineAgain | 8721 | 1 | — | 0120-giac-3.js |
| ungrouped | 8722 | 1 | — | 0120-giac-3.js |
| bigExact | 8723 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8764 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8776 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8782 | 4 | — | 0120-giac-3.js |
| insertResult | 8787 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8826 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8835 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8837 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8843 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8844 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8852 | 1 | — | 0120-giac-3.js |
| renderHistory | 8860 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8899 | 4 | — | 0120-giac-3.js |
| drawOlder | 8903 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8918 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8922 | 12 | — | 0120-giac-3.js |
| historyItem | 8935 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8998 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9024 | 16 | — | 0120-giac-3.js |
| oneItems | 9047 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9048 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9049 | 11 | — | 0120-giac-3.js |
| oneLines | 9060 | 14 | — | 0120-giac-3.js |
| edgeFade | 9076 | 6 | — | 0120-giac-3.js |
| fadeSel | 9086 | 1 | — | 0120-giac-3.js |
| fadesIn | 9087 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9100 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9112 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9143 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9195 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9196 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9204 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9239 | 1 | — | 0120-giac-3.js |
| historyMenu | 9240 | 93 | — | 0120-giac-3.js |
| functionOfX | 9336 | 8 | — | 0120-giac-3.js |
| outerParens | 9345 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9364 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9423 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9433 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9443 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9456 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9461 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9473 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9475 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9488 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9491 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9517 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9525 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9555 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9556 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9560 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9578 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9696 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9744 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9935 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9997 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10032 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10053 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11167 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11181 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11184 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11190 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11191 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11212 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11213 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11225 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11235 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11297 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11337 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11470 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11512 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11519 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11520 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11532 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11533 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11534 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11535 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11541 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11567 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11581 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11588 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11604 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11673 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11715 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11724 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11733 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11742 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11752 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11768 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11776 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11782 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11798 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11803 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11815 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11816 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11818 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11821 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11827 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11840 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11841 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11843 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11850 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11871 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11882 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11887 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11908 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11918 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11928 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11935 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11943 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11944 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11993 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11997 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12007 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12056 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12074 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12075 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12076 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12077 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12080 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12085 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12092 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12095 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12108 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12110 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12121 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12129 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12157 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12159 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12173 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12189 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12223 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12237 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12244 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12245 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12257 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12262 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12424 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12434 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12452 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12461 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12482 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12488 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12509 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12515 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12525 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12540 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12572 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12577 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12616 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12646 | 4 | — | 0150-a-line-of-the.js |
| layers | 12650 | 17 | — | 0150-a-line-of-the.js |
| panel | 12669 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12714 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12789 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12797 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12814 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12865 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12895 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12922 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12927 | 14 | — | 0160-examples.js |
| runStarter | 12941 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12951 | 1 | — | 0160-examples.js |
| useExample | 13093 | 4 | — | 0160-examples.js |
| openExamples | 13097 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13133 | 8 | — | 0170-catalogs.js |
| readCatalog | 13148 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13214 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13222 | 7 | — | 0170-catalogs.js |
| catName | 13270 | 1 | — | 0170-catalogs.js |
| openCatalog | 13440 | 68 | — | 0170-catalogs.js |
| localName | 13513 | 8 | — | 0170-catalogs.js |
| catalogRow | 13521 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13561 | 6 | — | 0170-catalogs.js |
| argSep | 13569 | 1 | — | 0170-catalogs.js |
| syntaxText | 13570 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13581 | 4 | — | 0170-catalogs.js |
| useItem | 13585 | 5 | — | 0170-catalogs.js |
| unitText | 13628 | 5 | — | 0170-catalogs.js |
| loadSugData | 13633 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13640 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13668 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13684 | 15 | — | 0170-catalogs.js |
| unitsIn | 13701 | 14 | — | 0170-catalogs.js |
| unitNote | 13715 | 1 | — | 0170-catalogs.js |
| conversionChips | 13753 | 13 | — | 0170-catalogs.js |
| nameChips | 13768 | 40 | — | 0170-catalogs.js |
| unitCategory | 13809 | 4 | — | 0170-catalogs.js |
| showSuggest | 13813 | 11 | — | 0170-catalogs.js |
| applySuggest | 13825 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13852 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13894 | 62 | — | 0170-catalogs.js |
| argContext | 13962 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13980 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14017 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14049 | 1 | — | 0180-plot.js |
| topParts | 14051 | 12 | — | 0180-plot.js |
| topEquals | 14064 | 9 | — | 0180-plot.js |
| polarText | 14074 | 1 | — | 0180-plot.js |
| lineItems | 14076 | 28 | — | 0180-plot.js |
| equal2dKey | 14108 | 1 | — | 0180-plot.js |
| equal2dFor | 14109 | 9 | — | 0180-plot.js |
| plotItems | 14118 | 7 | — | 0180-plot.js |
| itemDefines | 14128 | 1 | — | 0180-plot.js |
| boxKind | 14143 | 1 | — | 0180-plot.js |
| tRange | 14145 | 1 | — | 0180-plot.js |
| sampleCurve | 14147 | 28 | — | 0180-plot.js |
| marchCells | 14177 | 48 | — | 0180-plot.js |
| gridAxis | 14225 | 1 | — | 0180-plot.js |
| computeImplicit | 14227 | 50 | — | 0180-plot.js |
| implicitWindow | 14278 | 8 | — | 0180-plot.js |
| shownExpr | 14289 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14301 | 1 | — | 0190-sliders.js |
| fkLetters | 14304 | 4 | — | 0190-sliders.js |
| sliderLetters | 14308 | 10 | — | 0190-sliders.js |
| withSliders | 14319 | 4 | — | 0190-sliders.js |
| sliderOf | 14326 | 9 | — | 0190-sliders.js |
| sliderSet | 14335 | 5 | — | 0190-sliders.js |
| sliderValues | 14340 | 5 | — | 0190-sliders.js |
| sliderShown | 14345 | 1 | — | 0190-sliders.js |
| sliderBox | 14348 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14476 | 22 | — | 0190-sliders.js |
| sliderGif | 14500 | 39 | — | 0190-sliders.js |
| frameWithBand | 14540 | 12 | — | 0190-sliders.js |
| closedCurve | 14554 | 6 | — | 0190-sliders.js |
| selfCrossings | 14566 | 35 | — | 0190-sliders.js |
| crossesItself | 14601 | 40 | — | 0190-sliders.js |
| polarCover | 14650 | 42 | — | 0190-sliders.js |
| overlapShare | 14692 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14732 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14763 | 1 | — | 0190-sliders.js |
| curveValue | 14764 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14785 | 23 | — | 0190-sliders.js |
| computeCurves | 14808 | 12 | — | 0190-sliders.js |
| curvesBox | 14821 | 8 | — | 0190-sliders.js |
| drawCurves | 14829 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14849 | 10 | — | 0190-sliders.js |
| openPlot | 14859 | 213 | — | 0190-sliders.js |
| openPlotWith | 15080 | 30 | — | 0190-sliders.js |
| askEngine | 15115 | 4 | — | 0190-sliders.js |
| askNumber | 15124 | 4 | — | 0190-sliders.js |
| askText | 15130 | 1 | — | 0190-sliders.js |
| withoutC | 15134 | 8 | — | 0190-sliders.js |
| applyPending | 15143 | 45 | — | 0190-sliders.js |
| compute | 15188 | 98 | — | 0190-sliders.js |
| autoView | 15286 | 50 | — | 0190-sliders.js |
| ctlRoom | 15337 | 4 | — | 0190-sliders.js |
| withoutRoom | 15342 | 5 | — | 0190-sliders.js |
| gifRoom | 15348 | 5 | — | 0190-sliders.js |
| niceStep | 15353 | 6 | — | 0190-sliders.js |
| fmt | 15360 | 7 | — | 0190-sliders.js |
| gridValues | 15369 | 8 | — | 0190-sliders.js |
| viewOk | 15378 | 4 | — | 0190-sliders.js |
| draw | 15382 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15493 | 27 | — | 0190-sliders.js |
| shortValue | 15522 | 10 | — | 0190-sliders.js |
| zoom | 15532 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15563 | 134 | — | 0190-sliders.js |
| showPoint | 15697 | 22 | — | 0190-sliders.js |
| setItems | 15720 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15752 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15800 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15801 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15806 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15822 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15826 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15827 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15842 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15871 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15885 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15910 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15972 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15977 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15980 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15984 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15996 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16010 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16016 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16025 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16051 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16069 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16093 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16105 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16117 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16127 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16147 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16170 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16178 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16180 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16194 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16222 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16228 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16253 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16273 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16296 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16302 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16309 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16331 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16362 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16368 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16378 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16410 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16430 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16432 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16442 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16460 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16468 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16475 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16492 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16504 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16517 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16519 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16524 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16530 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16531 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16533 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16534 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16541 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16551 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16559 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16611 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16632 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16637 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16645 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16660 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16692 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16761 | 65 | — | 0230-area.js |
| syncAreaBox | 16827 | 8 | — | 0230-area.js |
| setAreaOpen | 16837 | 11 | — | 0230-area.js |
| revToggled | 16850 | 11 | — | 0230-area.js |
| revFailed | 16869 | 6 | — | 0230-area.js |
| revLit | 16875 | 1 | — | 0230-area.js |
| revTo3d | 16876 | 25 | — | 0230-area.js |
| revHint | 16903 | 13 | — | 0230-area.js |
| revReady | 16918 | 7 | — | 0230-area.js |
| buildShapes | 16929 | 27 | — | 0230-area.js |
| buildShapes2d | 16956 | 1 | — | 0230-area.js |
| drawShape2d | 16959 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16971 | 23 | — | 0230-area.js |
| areaG | 16994 | 1 | — | 0230-area.js |
| areaTyped | 16998 | 1 | — | 0230-area.js |
| areaPairChanged | 16999 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17071 | 16 | — | 0230-area.js |
| findCrossings | 17091 | 44 | — | 0230-area.js |
| crossingsOver | 17138 | 12 | — | 0230-area.js |
| short | 17151 | 1 | — | 0230-area.js |
| splitRoots | 17153 | 8 | — | 0230-area.js |
| computeArea | 17164 | 12 | — | 0230-area.js |
| areaNotDrawn | 17177 | 10 | — | 0230-area.js |
| areaKey | 17188 | 4 | — | 0230-area.js |
| showAreaMode | 17192 | 7 | — | 0230-area.js |
| setAreaMode | 17199 | 11 | — | 0230-area.js |
| revealArea | 17211 | 9 | — | 0230-area.js |
| computeAreaOnly | 17221 | 95 | — | 0230-area.js |
| seriesY | 17318 | 11 | — | 0230-area.js |
| drawArea | 17329 | 88 | — | 0230-area.js |
| fmtK | 17418 | 5 | — | 0230-area.js |
| revState | 17424 | 4 | — | 0230-area.js |
| revUndoable | 17428 | 12 | — | 0230-area.js |
| revRestore | 17440 | 7 | — | 0230-area.js |
| revOpen | 17448 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17467 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17468 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17475 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17487 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17490 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17503 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17518 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17567 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17574 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17581 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17592 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17615 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17636 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17650 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17660 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17664 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17719 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17721 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17867 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17894 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17985 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18131 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18163 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18176 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18192 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18193 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18195 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18207 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18220 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18227 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18231 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18242 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18448 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18465 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18631 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18649 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18652 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18676 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18696 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18703 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18728 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18741 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18807 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18920 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18955 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18968 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18998 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19020 | 1 | — | 0260-volume.js |
| shapeTo3d | 19022 | 7 | — | 0260-volume.js |
| buildVolume3d | 19029 | 146 | — | 0260-volume.js |
| volumeAuto | 19177 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19189 | 7 | — | 0260-volume.js |
| drawSphere | 19198 | 26 | — | 0260-volume.js |
| clearVolume | 19225 | 8 | — | 0260-volume.js |
| setVolumeShade | 19235 | 15 | — | 0260-volume.js |
| solidNow | 19258 | 7 | — | 0260-volume.js |
| showSolidValues | 19265 | 17 | — | 0260-volume.js |
| solidRefresh | 19283 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19288 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19295 | 30 | — | 0260-volume.js |
| volumeSetup | 19326 | 10 | — | 0260-volume.js |
| realRegion | 19346 | 10 | — | 0260-volume.js |
| findRealRegion | 19356 | 58 | — | 0260-volume.js |
| signChanges | 19415 | 9 | — | 0260-volume.js |
| polar | 19424 | 1 | — | 0260-volume.js |
| regionExpr | 19427 | 6 | — | 0260-volume.js |
| regionNumeric | 19435 | 10 | — | 0260-volume.js |
| regionDigits | 19446 | 1 | — | 0260-volume.js |
| regionExact | 19452 | 1 | — | 0260-volume.js |
| regionIntegral | 19455 | 8 | — | 0260-volume.js |
| aboutValue | 19464 | 1 | — | 0260-volume.js |
| computeVolume | 19467 | 32 | — | 0260-volume.js |
| encOffer | 19502 | 9 | — | 0260-volume.js |
| computeSurface | 19513 | 71 | — | 0260-volume.js |
| encD | 19607 | 1 | — | 0260-volume.js |
| encGrid | 19609 | 5 | — | 0260-volume.js |
| encParts | 19615 | 22 | — | 0260-volume.js |
| encEdge | 19639 | 14 | — | 0260-volume.js |
| nearSimples | 19654 | 12 | — | 0260-volume.js |
| nearSimple | 19666 | 1 | — | 0260-volume.js |
| shiftSq | 19668 | 1 | — | 0260-volume.js |
| encValues | 19670 | 1 | — | 0260-volume.js |
| encRound | 19672 | 39 | — | 0260-volume.js |
| encRect | 19713 | 33 | — | 0260-volume.js |
| encSum | 19748 | 28 | — | 0260-volume.js |
| encNumeric | 19778 | 6 | — | 0260-volume.js |
| encText | 19785 | 12 | — | 0260-volume.js |
| encExpr | 19799 | 13 | — | 0260-volume.js |
| encIntegral | 19814 | 20 | — | 0260-volume.js |
| encRegion | 19837 | 34 | — | 0260-volume.js |
| computeEnclosed | 19872 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19962 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19963 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19976 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19988 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20009 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20011 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20111 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20184 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20203 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20211 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20226 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20234 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20240 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20275 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20285 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20297 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20381 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20387 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20396 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20475 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20477 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20486 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20511 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20542 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20608 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20628 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20641 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20653 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20719 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20722 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20759 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20774 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20780 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20804 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20813 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20848 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20855 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20858 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20865 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20883 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20890 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20918 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20924 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20925 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21115 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21128 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21178 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21186 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21202 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21236 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21254 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21255 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21262 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21268 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21280 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21285 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21300 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21319 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21340 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21390 | 10 | — | 0290-3d-plot-1.js |
| labText | 21401 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21404 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21405 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21416 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21431 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21436 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21455 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21470 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21499 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21501 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21503 | 1 | — | 0290-3d-plot-1.js |
| digits | 21505 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21515 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21519 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21526 | 29 | — | 0290-3d-plot-1.js |
| digText | 21556 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21565 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21567 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21569 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21573 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21585 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21665 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21674 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21690 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21697 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21870 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21897 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21926 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21947 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21959 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21972 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21985 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22043 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22046 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22075 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22153 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22184 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22225 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22270 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22277 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22283 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22292 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22297 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22303 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22304 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22305 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22309 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22310 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22311 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22319 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22371 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22395 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22452 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22482 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22515 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22539 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22546 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22605 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22612 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22823 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22842 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22885 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22888 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22889 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22891 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22895 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22901 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23016 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23065 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23085 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23220 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23233 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23290 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23411 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23576 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23619 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23820 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23841 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23843 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23854 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23873 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23904 | 1 | — | 0310-3d-plot-3.js |
| pp | 23906 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23909 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23916 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23926 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23933 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23971 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24011 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24019 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24026 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24056 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24058 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24065 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24082 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24096 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24171 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24286 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24356 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24385 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24438 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24463 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24522 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24534 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24786 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24790 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25577 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25590 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25611 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25642 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25865 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25881 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25887 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25899 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25912 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25945 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25959 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25979 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26002 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26026 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26046 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26063 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26068 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26074 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26088 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26089 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26106 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26132 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26146 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26170 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26183 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26210 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26753 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26759 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26763 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26764 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26765 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26771 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26790 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26848 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26852 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26858 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26866 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26879 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27084 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27141 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27144 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27147 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27148 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27149 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27175 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27182 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27194 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27203 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27223 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27246 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27252 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27256 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27275 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27313 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27357 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27391 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27393 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27394 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27400 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27402 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27414 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27427 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27439 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27450 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27469 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27482 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27504 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27511 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27523 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27528 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27573 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27601 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27616 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27664 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27912 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27937 | 14 | — | 0380-user-definitions.js |
| noteNames | 27952 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27971 | 8 | — | 0380-user-definitions.js |
| noArgument | 27980 | 1 | — | 0380-user-definitions.js |
| savedForm | 27982 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27987 | 30 | — | 0380-user-definitions.js |
| renameDef | 28021 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28032 | 5 | — | 0380-user-definitions.js |
| defsNow | 28070 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28076 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28092 | 1 | — | 0380-user-definitions.js |
| openDefs | 28093 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28248 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28256 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28275 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28303 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28313 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28314 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28323 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28334 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28344 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28388 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28409 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28421 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28434 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28447 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28448 | 28 | — | 0400-history-search-selection.js |
| selKey | 28481 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28482 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28506 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28531 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28539 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28568 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28575 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28589 | 15 | — | 0400-history-search-selection.js |
| selMore | 28604 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28677 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28682 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28694 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28695 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28711 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28720 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28750 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28764 | 7 | — | 0410-memory-keys.js |
| showMemory | 28771 | 11 | — | 0410-memory-keys.js |
| memOp | 28788 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28807 | 1 | — | 0410-memory-keys.js |
| memRecall | 28816 | 3 | — | 0410-memory-keys.js |
| memAdd | 28821 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28891 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28905 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28922 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28927 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28944 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28954 | 5 | — | 0420-what-is-new.js |
| CARDS | 28961 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28969 | 5 | — | 0420-what-is-new.js |
| closeNews | 28976 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28977 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29021 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29044 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29045 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29048 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29059 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29061 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29089 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29095 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29103 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29108 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29117 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29167 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29169 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29185 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29195 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29205 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29213 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29215 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29236 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29258 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29276 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29285 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29302 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29305 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29311 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29320 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29330 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29341 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29366 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29370 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29377 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29398 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29399 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29413 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29419 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29425 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29440 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29544 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29551 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29579 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29585 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29594 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29601 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29608 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29614 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29619 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29624 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29625 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29626 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29635 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29640 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29651 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29658 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29682 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29685 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29702 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29733 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29743 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29748 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29751 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29754 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29758 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29769 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29788 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30010 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30027 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30029 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30037 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30041 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30048 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30057 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30064 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30071 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30094 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30095 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30099 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30111 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30125 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30187 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30220 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30307 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30320 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30357 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30359 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30361 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30364 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30371 | 1 | — | 0440-everyday-calculations.js |
| grown | 30374 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30376 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30455 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30457 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30496 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30503 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30527 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30545 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30549 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30608 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30618 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30628 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30726 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30800 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30849 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30926 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30970 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30980 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31040 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31047 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31049 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31073 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31077 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31123 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31138 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31142 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31148 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31154 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31201 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31217 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31219 | 5 | — | 0460-statistics-1.js |
| statNum | 31225 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31240 | 5 | — | 0460-statistics-1.js |
| statVal | 31249 | 4 | — | 0460-statistics-1.js |
| statPlain | 31261 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31272 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31284 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31296 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31309 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31316 | 4 | — | 0460-statistics-1.js |
| statMedian | 31326 | 1 | — | 0460-statistics-1.js |
| statSum | 31330 | 5 | — | 0460-statistics-1.js |
| statOne | 31336 | 17 | — | 0460-statistics-1.js |
| allSame | 31356 | 1 | — | 0460-statistics-1.js |
| statLine | 31359 | 17 | — | 0460-statistics-1.js |
| statR2 | 31378 | 10 | — | 0460-statistics-1.js |
| statModels | 31389 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31506 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31520 | 1 | — | 0460-statistics-1.js |
| notePut | 31521 | 1 | — | 0460-statistics-1.js |
| noteSum | 31522 | 1 | — | 0460-statistics-1.js |
| cellPut | 31525 | 1 | — | 0460-statistics-1.js |
| cellSum | 31526 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31527 | 21 | — | 0460-statistics-1.js |
| slipKey | 31576 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31578 | 155 | — | 0460-statistics-1.js |
| importDecode | 31750 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31768 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31789 | 7 | — | 0460-statistics-1.js |
| importParse | 31797 | 33 | — | 0460-statistics-1.js |
| importFailText | 31830 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31844 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31859 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31935 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31959 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31965 | 2 | — | 0460-statistics-1.js |
| noteWord | 31969 | 1 | — | 0460-statistics-1.js |
| noteUses | 31971 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31985 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32675 | 9 | — | 0470-statistics-2.js |
| DISTS | 32685 | 7 | — | 0470-statistics-2.js |
| distCheck | 32694 | 7 | — | 0470-statistics-2.js |
| distPdf | 32702 | 14 | — | 0470-statistics-2.js |
| distMoments | 32737 | 7 | — | 0470-statistics-2.js |
| distRange | 32744 | 8 | — | 0470-statistics-2.js |
| distExpr | 32758 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32773 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32793 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32836 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32864 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32880 | 8 | — | 0470-statistics-2.js |
| tickNum | 32888 | 1 | — | 0470-statistics-2.js |
| binStep | 32892 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32903 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32905 | 1 | — | 0470-statistics-2.js |
| statsNow | 32911 | 1 | — | 0470-statistics-2.js |
| statsWith | 32918 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32930 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32953 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32967 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33721 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33727 | 5 | — | 0470-statistics-2.js |
| unitKind | 33745 | 1 | — | 0470-statistics-2.js |
| convUnits | 33748 | 1 | — | 0470-statistics-2.js |
| unitShort | 33750 | 1 | — | 0470-statistics-2.js |
| unitName | 33752 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33754 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33755 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33757 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33759 | 4 | — | 0470-statistics-2.js |
| plainText | 33769 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33771 | 6 | — | 0470-statistics-2.js |
| currencySign | 33778 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33785 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33787 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33790 | 1 | — | 0470-statistics-2.js |
| unitParts | 33792 | 13 | — | 0470-statistics-2.js |
| unitWords | 33806 | 1 | — | 0470-statistics-2.js |
| unitFind | 33808 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33830 | 33 | — | 0470-statistics-2.js |
| openConverter | 33865 | 5 | — | 0470-statistics-2.js |
| convertPane | 33877 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33884 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34348 | 1 | — | 0480-tools-1.js |
| toolMatches | 34349 | 6 | — | 0480-tools-1.js |
| toolTexts | 34360 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34373 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34382 | 4 | — | 0480-tools-1.js |
| toolMoment | 34391 | 1 | — | 0480-tools-1.js |
| toolCopy | 34392 | 1 | — | 0480-tools-1.js |
| toolKeep | 34393 | 1 | — | 0480-tools-1.js |
| toolMemo | 34395 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34396 | 1 | — | 0480-tools-1.js |
| itApi | 34397 | 8 | — | 0480-tools-1.js |
| loadCAD | 34406 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34412 | 4 | — | 0480-tools-1.js |
| cadApi | 34416 | 12 | — | 0480-tools-1.js |
| openCAD | 34428 | 4 | — | 0480-tools-1.js |
| pickCad | 34434 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34459 | 8 | — | 0480-tools-1.js |
| cadArrived | 34467 | 26 | — | 0480-tools-1.js |
| loadAR | 34494 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34497 | 4 | — | 0480-tools-1.js |
| arApi | 34503 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34510 | 3 | — | 0480-tools-1.js |
| loadTech | 34516 | 4 | — | 0480-tools-1.js |
| jsonOf | 34520 | 1 | — | 0480-tools-1.js |
| techApi | 34521 | 23 | — | 0480-tools-1.js |
| openTech | 34544 | 3 | — | 0480-tools-1.js |
| openToolLine | 34548 | 1 | — | 0480-tools-1.js |
| itKindOf | 34553 | 17 | — | 0480-tools-1.js |
| itWork | 34570 | 4 | — | 0480-tools-1.js |
| itPreview | 34575 | 8 | — | 0480-tools-1.js |
| itCommit | 34584 | 13 | — | 0480-tools-1.js |
| updateItBand | 34600 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34616 | 3 | — | 0480-tools-1.js |
| useTool | 34619 | 11 | — | 0480-tools-1.js |
| toolRow | 34630 | 5 | — | 0480-tools-1.js |
| openTools | 34635 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34701 | 2 | — | 0480-tools-1.js |
| PV | 34704 | 23 | — | 0480-tools-1.js |
| PHYS | 34729 | 146 | — | 0480-tools-1.js |
| typedSig | 34877 | 8 | — | 0480-tools-1.js |
| sigRound | 34889 | 17 | — | 0480-tools-1.js |
| unitShow | 34907 | 1 | — | 0480-tools-1.js |
| supNum | 34908 | 1 | — | 0480-tools-1.js |
| unitDim | 34911 | 8 | — | 0480-tools-1.js |
| closedExpr | 34922 | 1 | — | 0480-tools-1.js |
| physValue | 34923 | 16 | — | 0480-tools-1.js |
| physParse | 34940 | 6 | — | 0480-tools-1.js |
| physAsk | 34959 | 1 | — | 0480-tools-1.js |
| physGate | 34961 | 21 | — | 0480-tools-1.js |
| physSolve | 34982 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35034 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35231 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35232 | 1 | — | 0480-tools-1.js |
| prRng | 35235 | 5 | — | 0480-tools-1.js |
| prGcd | 35240 | 1 | — | 0480-tools-1.js |
| prQ | 35241 | 1 | — | 0480-tools-1.js |
| prQtext | 35242 | 1 | — | 0480-tools-1.js |
| prPoly | 35245 | 9 | — | 0480-tools-1.js |
| prMake | 35255 | 75 | — | 0480-tools-1.js |
| prSteps | 35331 | 1 | — | 0480-tools-1.js |
| prAsk | 35332 | 6 | — | 0480-tools-1.js |
| prAnswer | 35339 | 8 | — | 0480-tools-1.js |
| prParts | 35348 | 7 | — | 0480-tools-1.js |
| prJudge | 35356 | 23 | — | 0480-tools-1.js |
| prHint | 35380 | 11 | — | 0480-tools-1.js |
| prRedo | 35391 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35392 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35393 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35397 | 2 | — | 0480-tools-1.js |
| prIsIT | 35399 | 1 | — | 0480-tools-1.js |
| prSub | 35400 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35401 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35402 | 76 | — | 0480-tools-1.js |
| prAskIT | 35478 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35504 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35516 | 18 | — | 0480-tools-1.js |
| prHintIT | 35535 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35563 | 32 | — | 0480-tools-1.js |
| itGoName | 35711 | 6 | — | 0490-tools-2.js |
| itGo | 35717 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35722 | 23 | — | 0490-tools-2.js |
| openITIndex | 35745 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35759 | 13 | — | 0490-tools-2.js |
| prPrint | 35772 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35782 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35892 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35976 | 1 | — | 0490-tools-2.js |
| cardOf | 35985 | 1 | — | 0490-tools-2.js |
| levelName | 35986 | 1 | — | 0490-tools-2.js |
| openLearn | 35987 | 30 | — | 0490-tools-2.js |
| cardGraph | 36018 | 37 | — | 0490-tools-2.js |
| cardExample | 36059 | 18 | — | 0490-tools-2.js |
| cardSection | 36077 | 1 | — | 0490-tools-2.js |
| symLearned | 36094 | 1 | — | 0490-tools-2.js |
| symDictInto | 36095 | 25 | — | 0490-tools-2.js |
| symExample | 36124 | 7 | — | 0490-tools-2.js |
| symSlider | 36132 | 28 | — | 0490-tools-2.js |
| openSymCard | 36161 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36188 | 33 | — | 0490-tools-2.js |
| openCard | 36222 | 34 | — | 0490-tools-2.js |
| autoArgs | 36257 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36258 | 27 | — | 0490-tools-2.js |
| keyWhere | 36289 | 8 | — | 0490-tools-2.js |
| howShown | 36297 | 1 | — | 0490-tools-2.js |
| howGo | 36298 | 1 | — | 0490-tools-2.js |
| howRow | 36299 | 9 | — | 0490-tools-2.js |
| cardForLine | 36309 | 24 | — | 0490-tools-2.js |
| cardKeys | 36334 | 1 | — | 0490-tools-2.js |
| cardHow | 36339 | 7 | — | 0490-tools-2.js |
| lsE | 36347 | 1 | — | 0490-tools-2.js |
| lsS | 36348 | 1 | — | 0490-tools-2.js |
| ownText | 36350 | 1 | — | 0490-tools-2.js |
| lessonFill | 36361 | 10 | — | 0490-tools-2.js |
| prHow | 36373 | 1 | — | 0490-tools-2.js |
| unitSheet | 36376 | 10 | — | 0490-tools-2.js |
| newestLine | 36389 | 1 | — | 0490-tools-2.js |
| openToolId | 36390 | 1 | — | 0490-tools-2.js |
| open3dTry | 36391 | 7 | — | 0490-tools-2.js |
| needLine | 36398 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36399 | 36 | — | 0490-tools-2.js |
| openAppCard | 36435 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36454 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36459 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36467 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36479 | 8 | — | 0500-lists.js |
| openLists | 36487 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36511 | 2 | — | 0510-result-actions.js |
| copyActs | 36513 | 1 | — | 0510-result-actions.js |
| valueSheet | 36514 | 6 | — | 0510-result-actions.js |
| resultSheet | 36528 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36541 | 7 | — | 0510-result-actions.js |
| keepResult | 36556 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36566 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36742 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36950 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36992 | 1 | — | 0520-settings.js |
| updateChips | 36993 | 12 | — | 0520-settings.js |
| fitBar | 37013 | 6 | — | 0520-settings.js |
| fitEntry | 37038 | 27 | — | 0520-settings.js |
| fieldInSight | 37067 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37077 | 10 | — | 0520-settings.js |
| precisionOther | 37088 | 6 | — | 0520-settings.js |
| cycle | 37094 | 7 | — | 0520-settings.js |
| quickNow | 37105 | 1 | — | 0520-settings.js |
| quickSheet | 37106 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37128 | 6 | — | 0520-settings.js |
| saveSettings | 37139 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37157 | 5 | — | 0530-about.js |
| shareApp | 37163 | 6 | — | 0530-about.js |
| sendFeedback | 37171 | 9 | — | 0530-about.js |
| openAbout | 37180 | 53 | — | 0530-about.js |
| loadLicenses | 37234 | 10 | — | 0530-about.js |
| openLicenses | 37244 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37273 | 1 | — | 0540-pro.js |
| proPrompt | 37279 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37316 | 5 | — | 0540-pro.js |
| openTerms | 37324 | 1 | — | 0540-pro.js |
| cautionLine | 37330 | 4 | — | 0540-pro.js |
| joinSentences | 37335 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37340 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37352 | 1 | — | 0540-pro.js |
| PRO_LINE | 37354 | 24 | — | 0540-pro.js |
| PRO_INFO | 37379 | 32 | — | 0540-pro.js |
| proFeatures | 37415 | 7 | — | 0540-pro.js |
| proIco | 37445 | 6 | — | 0540-pro.js |
| freeFeatures | 37452 | 6 | — | 0540-pro.js |
| openPro | 37458 | 7 | — | 0540-pro.js |
| proStrip | 37469 | 18 | — | 0540-pro.js |
| fillPro | 37487 | 78 | — | 0540-pro.js |
| buyPro | 37565 | 4 | — | 0540-pro.js |
| restorePro | 37569 | 5 | — | 0540-pro.js |
| proChanged | 37575 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37591 | 30 | — | 0550-export.js |
| plainNumber | 37626 | 4 | — | 0550-export.js |
| clearHistImport | 37638 | 4 | histImport | 0550-export.js |
| importHistory | 37642 | 6 | histImport | 0550-export.js |
| csvContext | 37663 | 6 | — | 0550-export.js |
| readContext | 37669 | 13 | — | 0550-export.js |
| mapSnapshot | 37682 | 1 | — | 0550-export.js |
| fitFormOk | 37687 | 1 | — | 0550-export.js |
| histArith | 37688 | 1 | — | 0550-export.js |
| histValueOk | 37689 | 1 | — | 0550-export.js |
| saysExact | 37692 | 1 | — | 0550-export.js |
| keptValueOk | 37693 | 1 | — | 0550-export.js |
| histDec | 37701 | 1 | — | 0550-export.js |
| histKindCell | 37709 | 1 | — | 0550-export.js |
| histValueCell | 37717 | 1 | — | 0550-export.js |
| histSolFits | 37720 | 9 | — | 0550-export.js |
| histValueFits | 37732 | 21 | — | 0550-export.js |
| histToolFromFile | 37757 | 15 | — | 0550-export.js |
| exprForm | 37776 | 1 | — | 0550-export.js |
| histKeyExpr | 37777 | 1 | — | 0550-export.js |
| histFromComma | 37779 | 7 | — | 0550-export.js |
| histFromFile | 37790 | 6 | — | 0550-export.js |
| histExprFromFile | 37799 | 4 | — | 0550-export.js |
| histMinute | 37805 | 1 | — | 0550-export.js |
| histFileSame | 37818 | 23 | — | 0550-export.js |
| histAnswerKey | 37844 | 6 | — | 0550-export.js |
| histSameLine | 37853 | 2 | — | 0550-export.js |
| renumberRead | 37859 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37874 | 6 | — | 0550-export.js |
| parseHistoryFile | 37881 | 98 | — | 0550-export.js |
| histCsvKey | 38004 | 1 | — | 0550-export.js |
| readHistoryFile | 38013 | 85 | histPinned | 0550-export.js |
| historyFileText | 38102 | 1 | — | 0550-export.js |
| exportHistory | 38105 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38129 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38134 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38142 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38152 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38158 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38167 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38185 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38215 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38238 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38250 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38261 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38299 | 7 | — | 0570-back-pause.js |
| resetKeys | 38310 | 5 | — | 0570-back-pause.js |
| resetSheet | 38315 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38340 | 12 | — | 0570-back-pause.js |
| undoReady | 38354 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38358 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38360 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38363 | 7 | — | 0570-back-pause.js |
| resetAll | 38370 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38400 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38409 | 23 | — | 0570-back-pause.js |
| defsOf | 38432 | 1 | — | 0570-back-pause.js |
| namesGone | 38434 | 10 | — | 0570-back-pause.js |
| putBackLater | 38447 | 7 | — | 0570-back-pause.js |
| lostSheet | 38456 | 10 | — | 0570-back-pause.js |
| resetUndo | 38466 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38527 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38536 | 4 | — | 0570-back-pause.js |
| plainObj | 38540 | 1 | — | 0570-back-pause.js |
| keptInner | 38542 | 1 | — | 0570-back-pause.js |
| nameOk | 38544 | 1 | — | 0570-back-pause.js |
| textOk | 38545 | 1 | — | 0570-back-pause.js |
| defVarOk | 38546 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38547 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38550 | 2 | — | 0570-back-pause.js |
| backupValue | 38553 | 57 | — | 0570-back-pause.js |
| backupCheck | 38613 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38662 | 4 | — | 0570-back-pause.js |
| utf8Size | 38687 | 10 | — | 0570-back-pause.js |
| megabytes | 38697 | 1 | — | 0570-back-pause.js |
| groupedInt | 38698 | 1 | — | 0570-back-pause.js |
| backupOver | 38700 | 35 | — | 0570-back-pause.js |
| backupData | 38736 | 24 | — | 0570-back-pause.js |
| backupExport | 38760 | 31 | — | 0570-back-pause.js |
| backupSaved | 38792 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38806 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38824 | 13 | — | 0570-back-pause.js |
| backupArrived | 38838 | 7 | — | 0570-back-pause.js |
| backupSheet | 38846 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38876 | 1 | — | 0570-back-pause.js |
| defineEach | 38878 | 13 | — | 0570-back-pause.js |
| backupApply | 38891 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38942 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38943 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38976 | 3 | — | 0580-boot.js |
| activeSkin | 38979 | 1 | — | 0580-boot.js |
| skinFace | 38981 | 6 | — | 0580-boot.js |
| openSettingAt | 38988 | 8 | — | 0580-boot.js |
| openThemes | 38997 | 5 | — | 0580-boot.js |
| closeSkinTip | 39007 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39008 | 21 | skinTip | 0580-boot.js |
| tellBars | 39032 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39042 | 7 | — | 0580-boot.js |
| addKeyHint | 39050 | 4 | — | 0580-boot.js |
| syncKeyHints | 39054 | 6 | — | 0580-boot.js |
| fitKeyHints | 39062 | 13 | — | 0580-boot.js |
| applyTheme | 39076 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39107 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39132 | 19 | — | 0580-boot.js |
| chooseLanguage | 39154 | 5 | — | 0580-boot.js |
| langAutoLabel | 39160 | 5 | — | 0580-boot.js |
| langAutoNote | 39165 | 1 | — | 0580-boot.js |
| setLanguage | 39166 | 25 | — | 0580-boot.js |
| laterScript | 39219 | 21 | — | 0580-boot.js |
| holdTaps | 39241 | 8 | — | 0580-boot.js |
| boot | 39249 | 33 | — | 0580-boot.js |
| startupMark | 39287 | 8 | — | 0580-boot.js |
| startTimes | 39296 | 6 | — | 0580-boot.js |
| startEngine | 39302 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39346 | 7 | — | 0580-boot.js |

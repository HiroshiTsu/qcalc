# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,168、ページの関数の一番上の関数 1,798、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24700 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32828 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31862 | 687 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26120 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5728 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33738 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24444 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27574 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29672 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14778 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36596 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18146 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26789 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23529 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9697 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20835 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34888 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22522 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21607 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18369 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12214 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23321 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31458 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28003 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18933 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34584 | 146 | tools | 0480-tools-1.js |
| revShells | 17625 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17889 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5031 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15482 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12384 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11441 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28184 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8812 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28297 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31734 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13528 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38789 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5650 | 4 | 2 | commit, commitWork |
| stopping | 5650 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38854 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5650 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12875 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13528 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37487 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38097 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3587 | 11 | 1 | startEngine |
| ansNos | 1712 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2372 | 6 | 1 | applyDualKeys |
| keysFolded | 2416 | 6 | 1 | foldKeys |
| rpnKeys | 2327 | 5 | 1 | buildKeypad |
| histTouching | 1895 | 4 | 1 | histTouchEnd |
| digitsSeen | 29094 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37001 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5650 | 2 | 1 | commitWork |
| flashTimer | 6021 | 2 | 1 | flashRecorded |
| iRad | 15893 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| ungroupDots | 1049 | 5 | — | 0050-number-format.js |
| unApart | 1057 | 1 | — | 0050-number-format.js |
| toInternal | 1058 | 12 | — | 0050-number-format.js |
| basedPoint | 1071 | 1 | — | 0050-number-format.js |
| toDisplay | 1076 | 1 | — | 0050-number-format.js |
| answerDisplay | 1078 | 1 | — | 0050-number-format.js |
| withSigns | 1079 | 7 | — | 0050-number-format.js |
| displayed | 1086 | 8 | — | 0050-number-format.js |
| mathSource | 1111 | 13 | — | 0050-number-format.js |
| commaMath | 1125 | 17 | — | 0050-number-format.js |
| decSign | 1143 | 1 | — | 0050-number-format.js |
| digitSpaces | 1155 | 27 | — | 0050-number-format.js |
| groupedRun | 1185 | 11 | — | 0050-number-format.js |
| barsProblem | 1199 | 5 | — | 0050-number-format.js |
| formatProblem | 1205 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1255 | 8 | — | 0060-pro.js |
| proOffered | 1263 | 1 | — | 0060-pro.js |
| hasPro | 1264 | 1 | — | 0060-pro.js |
| proGate | 1335 | 6 | — | 0060-pro.js |
| maxPrecision | 1341 | 1 | — | 0060-pro.js |
| try3dLeft | 1351 | 4 | — | 0060-pro.js |
| can3d | 1355 | 1 | — | 0060-pro.js |
| may3d | 1357 | 1 | — | 0060-pro.js |
| open3dOk | 1359 | 6 | — | 0060-pro.js |
| startTry3d | 1365 | 6 | — | 0060-pro.js |
| endTry3d | 1372 | 7 | — | 0060-pro.js |
| showTry3d | 1379 | 1 | — | 0060-pro.js |
| trycadLeft | 1384 | 1 | — | 0060-pro.js |
| trycadMark | 1388 | 1 | — | 0060-pro.js |
| trycadWasOn | 1389 | 1 | — | 0060-pro.js |
| cadOk | 1390 | 12 | — | 0060-pro.js |
| endTrycad | 1402 | 6 | — | 0060-pro.js |
| left3d | 1410 | 6 | — | 0060-pro.js |
| reviewApi | 1440 | 4 | — | 0060-pro.js |
| reviewRec | 1444 | 1 | — | 0060-pro.js |
| installTime | 1452 | 6 | — | 0060-pro.js |
| reviewWhy | 1459 | 22 | — | 0060-pro.js |
| reviewMoment | 1482 | 6 | — | 0060-pro.js |
| askReview | 1488 | 6 | — | 0060-pro.js |
| reviewNote | 1494 | 1 | — | 0060-pro.js |
| noteUse | 1500 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1505 | 9 | — | 0060-pro.js |
| reviewDone | 1515 | 7 | — | 0060-pro.js |
| decimalsOnly | 1529 | 1 | — | 0060-pro.js |
| withFraction | 1531 | 1 | — | 0060-pro.js |
| optsFor | 1532 | 4 | — | 0060-pro.js |
| addNotes | 1539 | 4 | — | 0060-pro.js |
| exactBeside | 1546 | 4 | — | 0060-pro.js |
| plainerForms | 1550 | 18 | — | 0060-pro.js |
| engineOpts | 1568 | 7 | — | 0060-pro.js |
| timeLimit | 1599 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1617 | 14 | — | 0070-history.js |
| histLineCheck | 1659 | 16 | — | 0070-history.js |
| validAnsNo | 1675 | 1 | — | 0070-history.js |
| histNoOf | 1693 | 1 | — | 0070-history.js |
| numberLines | 1696 | 6 | histNo | 0070-history.js |
| ansSkip | 1711 | 1 | — | 0070-history.js |
| setAnsNos | 1720 | 4 | ansNos | 0070-history.js |
| ansOf | 1726 | 13 | — | 0070-history.js |
| ansFollowHistory | 1741 | 9 | — | 0070-history.js |
| ansOfNow | 1751 | 7 | — | 0070-history.js |
| keepAsAns | 1760 | 15 | — | 0070-history.js |
| ansAgain | 1775 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1798 | 6 | — | 0070-history.js |
| ansNowAt | 1805 | 6 | — | 0070-history.js |
| toAsk | 1826 | 1 | — | 0070-history.js |
| askUses | 1827 | 16 | — | 0070-history.js |
| saveHistoryNow | 1844 | 1 | — | 0070-history.js |
| trimHistory | 1847 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1906 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1912 | 1 | — | 0080-elements-1.js |
| histUser | 1913 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1914 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1940 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1955 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1966 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1988 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1994 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2013 | 1 | — | 0080-elements-1.js |
| pinchApply | 2016 | 9 | — | 0080-elements-1.js |
| freezeLong | 2029 | 9 | — | 0080-elements-1.js |
| thawLong | 2038 | 1 | — | 0080-elements-1.js |
| bindPinch | 2039 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2149 | 1 | — | 0080-elements-1.js |
| makeKey | 2188 | 46 | — | 0080-elements-1.js |
| bindPress | 2237 | 25 | — | 0080-elements-1.js |
| openVarPop | 2265 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2277 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2283 | 1 | — | 0080-elements-1.js |
| symPage | 2287 | 23 | — | 0080-elements-1.js |
| symFields | 2311 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2328 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2374 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2397 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2398 | 12 | — | 0080-elements-1.js |
| foldKeys | 2417 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2433 | 35 | — | 0080-elements-1.js |
| setPage | 2468 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2481 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2494 | 9 | — | 0080-elements-1.js |
| progOn | 2514 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2515 | 4 | — | 0080-elements-1.js |
| progType | 2520 | 7 | — | 0080-elements-1.js |
| progInt | 2528 | 5 | — | 0080-elements-1.js |
| progParts | 2533 | 11 | — | 0080-elements-1.js |
| progBand | 2545 | 10 | progEl | 0080-elements-1.js |
| progSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnClean | 2571 | 10 | — | 0080-elements-1.js |
| rpnItem | 2582 | 8 | — | 0080-elements-1.js |
| rpnLine | 2591 | 1 | — | 0080-elements-1.js |
| rpnFill | 2593 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2600 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2607 | 1 | — | 0080-elements-1.js |
| rpnSave | 2609 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2610 | 1 | — | 0080-elements-1.js |
| rpnKey | 2614 | 7 | — | 0080-elements-1.js |
| rpnArg | 2624 | 14 | — | 0080-elements-1.js |
| rpnWork | 2641 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2651 | 1 | — | 0080-elements-1.js |
| rpnTake | 2652 | 16 | — | 0080-elements-1.js |
| rpnOp | 2668 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2693 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2704 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2715 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2721 | 7 | — | 0080-elements-1.js |
| rpnShown | 2732 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2745 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2774 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2777 | 6 | — | 0080-elements-1.js |
| progRefresh | 2784 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2789 | 37 | — | 0080-elements-1.js |
| offerUndo | 2835 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2840 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2858 | 6 | — | 0080-elements-1.js |
| nfOpts | 2868 | 1 | — | 0080-elements-1.js |
| tgt | 2872 | 1 | — | 0080-elements-1.js |
| boxed | 2872 | 1 | — | 0080-elements-1.js |
| targetChanged | 2875 | 1 | — | 0080-elements-1.js |
| boxSelected | 2877 | 1 | — | 0080-elements-1.js |
| stepOver | 2879 | 1 | — | 0080-elements-1.js |
| insert | 2880 | 34 | — | 0080-elements-1.js |
| naturalKey | 2919 | 17 | — | 0080-elements-1.js |
| naturalMove | 2938 | 11 | — | 0080-elements-1.js |
| mlOn | 2957 | 1 | — | 0080-elements-1.js |
| mlSetup | 2968 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2999 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3001 | 1 | — | 0080-elements-1.js |
| mlFromField | 3005 | 22 | — | 0080-elements-1.js |
| mlPlain | 3027 | 5 | — | 0080-elements-1.js |
| mlChanged | 3034 | 9 | — | 0080-elements-1.js |
| mlText | 3043 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3044 | 2 | — | 0080-elements-1.js |
| mlWords | 3047 | 5 | — | 0080-elements-1.js |
| mlInsert | 3053 | 14 | — | 0080-elements-1.js |
| mlAction | 3068 | 8 | — | 0080-elements-1.js |
| action | 3076 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3166 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3285 | 14 | — | 0080-elements-1.js |
| autosize | 3299 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3321 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3328 | 15 | — | 0080-elements-1.js |
| revealX | 3343 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3366 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3401 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3402 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3438 | 1 | — | 0086-key-modes.js |
| kmParen | 3440 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3446 | 5 | — | 0086-key-modes.js |
| kmBuild | 3451 | 12 | — | 0086-key-modes.js |
| firstModes | 3464 | 5 | — | 0086-key-modes.js |
| kmTitle | 3469 | 1 | — | 0086-key-modes.js |
| kmChoose | 3470 | 5 | — | 0086-key-modes.js |
| kmSet | 3475 | 4 | — | 0086-key-modes.js |
| kmSync | 3480 | 23 | — | 0086-key-modes.js |
| kmLeave | 3504 | 1 | — | 0086-key-modes.js |
| focusExpr | 3505 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3519 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3538 | 9 | — | 0090-elements-2.js |
| givenExpr | 3554 | 23 | — | 0090-elements-2.js |
| normalizeField | 3577 | 7 | — | 0090-elements-2.js |
| noteField | 3594 | 9 | — | 0090-elements-2.js |
| stepField | 3603 | 13 | — | 0090-elements-2.js |
| syncTyping | 3618 | 1 | — | 0090-elements-2.js |
| exprChanged | 3619 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3640 | 1 | — | 0090-elements-2.js |
| asRead | 3641 | 1 | — | 0090-elements-2.js |
| treeProblem | 3643 | 23 | — | 0090-elements-2.js |
| isOpen | 3667 | 1 | — | 0090-elements-2.js |
| updateMathView | 3671 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3704 | 9 | — | 0090-elements-2.js |
| mathMarks | 3716 | 9 | — | 0090-elements-2.js |
| naturalSource | 3729 | 8 | — | 0090-elements-2.js |
| revealAt | 3737 | 10 | — | 0090-elements-2.js |
| revealIn | 3748 | 5 | — | 0090-elements-2.js |
| inputNotes | 3799 | 72 | — | 0090-elements-2.js |
| withNotes | 3873 | 10 | — | 0090-elements-2.js |
| previewFor | 3885 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3910 | 9 | — | 0090-elements-2.js |
| previewRefs | 3922 | 9 | — | 0090-elements-2.js |
| stopPreview | 3933 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3934 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3973 | 17 | — | 0090-elements-2.js |
| resultOf | 3992 | 1 | — | 0090-elements-2.js |
| shownText | 3993 | 6 | — | 0090-elements-2.js |
| displayResult | 3999 | 7 | — | 0090-elements-2.js |
| copyResultText | 4008 | 5 | — | 0090-elements-2.js |
| latexOf | 4016 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4050 | 20 | — | 0090-elements-2.js |
| ungroupText | 4072 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4078 | 4 | — | 0090-elements-2.js |
| resultText | 4082 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4093 | 40 | — | 0090-elements-2.js |
| supText | 4146 | 1 | — | 0090-elements-2.js |
| topApprox | 4148 | 13 | — | 0090-elements-2.js |
| answerWords | 4164 | 6 | — | 0090-elements-2.js |
| resultLines | 4171 | 7 | — | 0090-elements-2.js |
| hasUnits | 4179 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4185 | 7 | — | 0090-elements-2.js |
| numberNodes | 4195 | 41 | — | 0090-elements-2.js |
| plainInto | 4237 | 14 | — | 0090-elements-2.js |
| groupText | 4257 | 14 | — | 0090-elements-2.js |
| mathWords | 4275 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4339 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4370 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4407 | 7 | — | 0090-elements-2.js |
| showResult | 4414 | 20 | — | 0090-elements-2.js |
| showReply | 4434 | 1 | — | 0090-elements-2.js |
| fitLines | 4437 | 34 | — | 0090-elements-2.js |
| isMathWord | 4474 | 1 | — | 0090-elements-2.js |
| mathResult | 4477 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4688 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4689 | 6 | — | 0090-elements-2.js |
| argName | 4775 | 8 | — | 0090-elements-2.js |
| argNames | 4783 | 1 | — | 0090-elements-2.js |
| kindText | 4784 | 7 | — | 0090-elements-2.js |
| localMessage | 4793 | 16 | — | 0090-elements-2.js |
| sayable | 4817 | 1 | — | 0090-elements-2.js |
| POLE | 4818 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4819 | 1 | — | 0090-elements-2.js |
| typedCall | 4821 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4825 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4836 | 1 | — | 0100-giac-1.js |
| casKind | 4840 | 4 | — | 0100-giac-1.js |
| lateReply | 4844 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4846 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4859 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4860 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4870 | 7 | — | 0100-giac-1.js |
| casHint | 4878 | 13 | — | 0100-giac-1.js |
| casLoad | 4894 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4898 | 9 | — | 0100-giac-1.js |
| casFailText | 4909 | 1 | — | 0100-giac-1.js |
| casPlain | 4916 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4917 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4922 | 6 | — | 0100-giac-1.js |
| casChecks | 4931 | 1 | — | 0100-giac-1.js |
| casSame | 4932 | 1 | — | 0100-giac-1.js |
| casClose | 4932 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4933 | 1 | — | 0100-giac-1.js |
| casCheck | 4933 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4940 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4970 | 21 | — | 0100-giac-1.js |
| casAngled | 4996 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5002 | 16 | — | 0100-giac-1.js |
| casSigned | 5021 | 9 | — | 0100-giac-1.js |
| casTry | 5031 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5179 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5202 | 64 | — | 0100-giac-1.js |
| whyNone | 5267 | 6 | — | 0100-giac-1.js |
| topArgs | 5274 | 10 | — | 0100-giac-1.js |
| orderNote | 5286 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5289 | 1 | — | 0100-giac-1.js |
| engineForm | 5290 | 1 | — | 0100-giac-1.js |
| exactAgain | 5301 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5312 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5350 | 15 | — | 0100-giac-1.js |
| quantityName | 5365 | 1 | — | 0100-giac-1.js |
| dimText | 5367 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5379 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5389 | 11 | — | 0100-giac-1.js |
| targetOf | 5401 | 19 | — | 0100-giac-1.js |
| dimSum | 5421 | 1 | — | 0100-giac-1.js |
| powersOf | 5422 | 1 | — | 0100-giac-1.js |
| sourceOf | 5424 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5443 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5444 | 1 | — | 0100-giac-1.js |
| otherKind | 5445 | 1 | — | 0100-giac-1.js |
| nearKind | 5448 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5500 | 25 | — | 0100-giac-1.js |
| showPreview | 5533 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5545 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5546 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5547 | 39 | — | 0100-giac-1.js |
| inchHint | 5589 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5603 | 1 | — | 0100-giac-1.js |
| symbolNote | 5606 | 21 | — | 0100-giac-1.js |
| inNote | 5628 | 4 | — | 0100-giac-1.js |
| inchNote | 5632 | 10 | — | 0100-giac-1.js |
| cutMessage | 5643 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5665 | 1 | — | 0100-giac-1.js |
| fieldStep | 5666 | 1 | — | 0100-giac-1.js |
| later | 5667 | 1 | — | 0100-giac-1.js |
| waits | 5668 | 1 | — | 0100-giac-1.js |
| commit | 5689 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5708 | 5 | — | 0100-giac-1.js |
| unanswered | 5715 | 7 | — | 0100-giac-1.js |
| exactCame | 5725 | 3 | — | 0100-giac-1.js |
| commitWork | 5728 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6013 | 1 | — | 0100-giac-1.js |
| keptStale | 6014 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6018 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6022 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6032 | 12 | — | 0100-giac-1.js |
| keepLine | 6044 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6085 | 20 | — | 0100-giac-1.js |
| releaseKept | 6107 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6139 | 1 | — | 0100-giac-1.js |
| keptCut | 6146 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6197 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6222 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6255 | 16 | — | 0100-giac-1.js |
| definitionKept | 6273 | 23 | — | 0100-giac-1.js |
| definitionMade | 6296 | 11 | — | 0100-giac-1.js |
| setInput | 6307 | 12 | — | 0100-giac-1.js |
| hasAns | 6325 | 1 | — | 0110-giac-2.js |
| ansResolved | 6326 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6347 | 7 | — | 0110-giac-2.js |
| announce | 6379 | 7 | — | 0110-giac-2.js |
| formBoxes | 6412 | 1 | — | 0110-giac-2.js |
| cfRow | 6414 | 1 | — | 0110-giac-2.js |
| cfCol | 6415 | 1 | — | 0110-giac-2.js |
| cfOp | 6416 | 1 | — | 0110-giac-2.js |
| cfBig | 6417 | 1 | — | 0110-giac-2.js |
| cfT | 6418 | 1 | — | 0110-giac-2.js |
| cfLbl | 6419 | 1 | — | 0110-giac-2.js |
| textWidth | 6519 | 1 | — | 0110-giac-2.js |
| cfTeX | 6521 | 1 | — | 0110-giac-2.js |
| renderTeX | 6522 | 4 | — | 0110-giac-2.js |
| scanBox | 6530 | 11 | — | 0110-giac-2.js |
| boxText | 6542 | 5 | — | 0110-giac-2.js |
| asUnknown | 6550 | 5 | — | 0110-giac-2.js |
| formUnknown | 6558 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6560 | 9 | — | 0110-giac-2.js |
| formVar | 6570 | 5 | — | 0110-giac-2.js |
| formValue | 6575 | 10 | — | 0110-giac-2.js |
| eqNames | 6586 | 4 | — | 0110-giac-2.js |
| countEq | 6590 | 1 | — | 0110-giac-2.js |
| formProblems | 6592 | 36 | — | 0110-giac-2.js |
| formMissing | 6629 | 9 | — | 0110-giac-2.js |
| openForm | 6639 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6762 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6824 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6848 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6898 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6902 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6937 | 7 | — | 0110-giac-2.js |
| showCellPos | 6944 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6949 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6978 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6988 | 1 | — | 0110-giac-2.js |
| buildEquations | 6989 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7023 | 2 | — | 0110-giac-2.js |
| removeEquation | 7025 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7036 | 6 | — | 0110-giac-2.js |
| eqSide | 7043 | 5 | — | 0110-giac-2.js |
| solveExpr | 7048 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7062 | 4 | — | 0110-giac-2.js |
| closeForm | 7066 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7078 | 4 | — | 0110-giac-2.js |
| focusBox | 7085 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7094 | 11 | — | 0110-giac-2.js |
| formEnter | 7108 | 17 | — | 0110-giac-2.js |
| formChanged | 7125 | 68 | — | 0110-giac-2.js |
| revealResult | 7197 | 14 | — | 0110-giac-2.js |
| formInsert | 7212 | 17 | — | 0110-giac-2.js |
| formCalculate | 7229 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7262 | 8 | — | 0110-giac-2.js |
| formRestore | 7270 | 8 | — | 0110-giac-2.js |
| formRemember | 7279 | 19 | — | 0110-giac-2.js |
| keepDraft | 7301 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7306 | 5 | — | 0110-giac-2.js |
| formStep | 7312 | 14 | — | 0110-giac-2.js |
| formClear | 7326 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7337 | 23 | — | 0110-giac-2.js |
| matrixCells | 7361 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7371 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7384 | 8 | — | 0110-giac-2.js |
| tableIn | 7401 | 18 | — | 0110-giac-2.js |
| splitRow | 7419 | 1 | — | 0110-giac-2.js |
| pasteValue | 7435 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7443 | 10 | — | 0110-giac-2.js |
| pastedValues | 7454 | 7 | — | 0110-giac-2.js |
| pastedCells | 7462 | 8 | — | 0110-giac-2.js |
| pasteText | 7472 | 6 | — | 0110-giac-2.js |
| clipApi | 7481 | 1 | — | 0110-giac-2.js |
| clipShow | 7484 | 4 | — | 0110-giac-2.js |
| clipLook | 7488 | 8 | — | 0110-giac-2.js |
| clipPaste | 7496 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7509 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7578 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7587 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7616 | 27 | — | 0110-giac-2.js |
| parseBlock | 7644 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7658 | 21 | — | 0110-giac-2.js |
| formPaste | 7679 | 28 | — | 0110-giac-2.js |
| splitTop | 7709 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7720 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7763 | 9 | — | 0110-giac-2.js |
| hasX | 7778 | 1 | — | 0110-giac-2.js |
| r6 | 7779 | 1 | — | 0110-giac-2.js |
| eqVars | 7780 | 4 | — | 0110-giac-2.js |
| formGraphable | 7784 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7804 | 12 | — | 0110-giac-2.js |
| around | 7816 | 1 | — | 0110-giac-2.js |
| pairText | 7817 | 1 | — | 0110-giac-2.js |
| formGraph | 7818 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7902 | 11 | — | 0120-giac-3.js |
| plotSystem | 7914 | 15 | — | 0120-giac-3.js |
| matrixRows | 7940 | 15 | — | 0120-giac-3.js |
| graphRoute | 7955 | 39 | — | 0120-giac-3.js |
| graphOf | 7994 | 23 | — | 0120-giac-3.js |
| graphLabel | 8018 | 2 | — | 0120-giac-3.js |
| plottable | 8025 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8034 | 1 | — | 0120-giac-3.js |
| beforeClose | 8036 | 4 | — | 0120-giac-3.js |
| selectBox | 8042 | 17 | — | 0120-giac-3.js |
| firstPart | 8061 | 1 | — | 0120-giac-3.js |
| referenceParts | 8075 | 1 | — | 0120-giac-3.js |
| referenceText | 8076 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8077 | 1 | — | 0120-giac-3.js |
| lineRefs | 8079 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8080 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8107 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8129 | 1 | — | 0120-giac-3.js |
| asValue | 8132 | 1 | — | 0120-giac-3.js |
| refsPut | 8134 | 23 | — | 0120-giac-3.js |
| putAns | 8163 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8174 | 1 | — | 0120-giac-3.js |
| isOwnName | 8185 | 1 | — | 0120-giac-3.js |
| ansApart | 8186 | 1 | — | 0120-giac-3.js |
| ansFixed | 8187 | 12 | — | 0120-giac-3.js |
| ansNot | 8199 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8213 | 1 | — | 0120-giac-3.js |
| hasConstant | 8246 | 4 | — | 0120-giac-3.js |
| rowValue | 8251 | 9 | — | 0120-giac-3.js |
| insertText | 8264 | 1 | — | 0120-giac-3.js |
| wrapValue | 8265 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8268 | 7 | — | 0120-giac-3.js |
| roundHowText | 8276 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8282 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8288 | 1 | — | 0120-giac-3.js |
| sureZeros | 8293 | 5 | — | 0120-giac-3.js |
| farFrom | 8299 | 8 | — | 0120-giac-3.js |
| halfUlp | 8308 | 1 | — | 0120-giac-3.js |
| keptValue | 8316 | 10 | — | 0120-giac-3.js |
| applyUnc | 8328 | 1 | — | 0120-giac-3.js |
| settlePM | 8333 | 1 | — | 0120-giac-3.js |
| settleUnc | 8338 | 23 | — | 0120-giac-3.js |
| pmRight | 8378 | 1 | — | 0120-giac-3.js |
| lossKind | 8379 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8394 | 1 | — | 0120-giac-3.js |
| lossFound | 8398 | 18 | — | 0120-giac-3.js |
| settleLoss | 8418 | 35 | — | 0120-giac-3.js |
| lossPreview | 8455 | 6 | — | 0120-giac-3.js |
| decParts | 8463 | 1 | — | 0120-giac-3.js |
| sigDigits | 8465 | 1 | — | 0120-giac-3.js |
| roundSig | 8467 | 1 | — | 0120-giac-3.js |
| decAgree | 8469 | 1 | — | 0120-giac-3.js |
| curPrecision | 8471 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8475 | 1 | — | 0120-giac-3.js |
| ansBack | 8491 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8509 | 1 | — | 0120-giac-3.js |
| bigGet | 8515 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8518 | 1 | — | 0120-giac-3.js |
| bigTried | 8519 | 1 | — | 0120-giac-3.js |
| hpGet | 8520 | 1 | — | 0120-giac-3.js |
| selUnc | 8524 | 5 | — | 0120-giac-3.js |
| lineUsable | 8530 | 1 | — | 0120-giac-3.js |
| refApprox | 8532 | 7 | — | 0120-giac-3.js |
| refineRefs | 8543 | 36 | — | 0120-giac-3.js |
| askExact | 8589 | 8 | — | 0120-giac-3.js |
| askValue | 8597 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8611 | 23 | — | 0120-giac-3.js |
| knowSure | 8636 | 26 | — | 0120-giac-3.js |
| sureRefs | 8663 | 6 | — | 0120-giac-3.js |
| lineAgain | 8674 | 1 | — | 0120-giac-3.js |
| ungrouped | 8675 | 1 | — | 0120-giac-3.js |
| bigExact | 8676 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8717 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8729 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8735 | 4 | — | 0120-giac-3.js |
| insertResult | 8740 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8779 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8788 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8790 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8796 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8797 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8805 | 1 | — | 0120-giac-3.js |
| renderHistory | 8813 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8852 | 4 | — | 0120-giac-3.js |
| drawOlder | 8856 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8871 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8875 | 12 | — | 0120-giac-3.js |
| historyItem | 8888 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8951 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8977 | 16 | — | 0120-giac-3.js |
| oneItems | 9000 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9001 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9002 | 11 | — | 0120-giac-3.js |
| oneLines | 9013 | 14 | — | 0120-giac-3.js |
| edgeFade | 9029 | 6 | — | 0120-giac-3.js |
| fadeSel | 9039 | 1 | — | 0120-giac-3.js |
| fadesIn | 9040 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9053 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9065 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9096 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9148 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9149 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9157 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9192 | 1 | — | 0120-giac-3.js |
| historyMenu | 9193 | 93 | — | 0120-giac-3.js |
| functionOfX | 9289 | 8 | — | 0120-giac-3.js |
| outerParens | 9298 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9317 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9376 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9386 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9396 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9409 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9414 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9426 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9428 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9441 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9444 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9464 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9470 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9471 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9478 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9508 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9509 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9513 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9531 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9649 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9697 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9888 | 63 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9952 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9987 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10008 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11122 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11136 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11139 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11146 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11163 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11168 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11180 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11190 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11252 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11292 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11425 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11467 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11474 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11475 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11487 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11488 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11489 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11490 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11496 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11522 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11536 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11543 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11559 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11628 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11670 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11679 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11688 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11697 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11707 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11723 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11731 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11737 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11753 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11758 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11770 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11771 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11773 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11776 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11782 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11795 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11796 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11798 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11805 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11823 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11834 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11839 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11860 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11870 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11880 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11887 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11895 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11896 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11945 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11949 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11959 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12008 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12026 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12027 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12028 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12029 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12032 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12037 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12044 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12047 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12060 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12062 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12073 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12081 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12109 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12111 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12125 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12141 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12175 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12189 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12196 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12197 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12209 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12214 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12376 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12386 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12404 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12413 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12434 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12440 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12461 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12467 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12477 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12492 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12524 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12529 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12568 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12598 | 4 | — | 0150-a-line-of-the.js |
| layers | 12602 | 19 | — | 0150-a-line-of-the.js |
| panel | 12623 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12668 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12743 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12751 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12768 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12819 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12849 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12876 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12881 | 14 | — | 0160-examples.js |
| runStarter | 12895 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12905 | 1 | — | 0160-examples.js |
| useExample | 13047 | 4 | — | 0160-examples.js |
| openExamples | 13051 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13087 | 8 | — | 0170-catalogs.js |
| readCatalog | 13095 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13149 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13157 | 7 | — | 0170-catalogs.js |
| catName | 13205 | 1 | — | 0170-catalogs.js |
| openCatalog | 13367 | 68 | — | 0170-catalogs.js |
| localName | 13440 | 8 | — | 0170-catalogs.js |
| catalogRow | 13448 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13488 | 6 | — | 0170-catalogs.js |
| argSep | 13496 | 1 | — | 0170-catalogs.js |
| syntaxText | 13497 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13508 | 4 | — | 0170-catalogs.js |
| useItem | 13512 | 5 | — | 0170-catalogs.js |
| unitText | 13555 | 5 | — | 0170-catalogs.js |
| loadSugData | 13560 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13567 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13595 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13611 | 15 | — | 0170-catalogs.js |
| unitsIn | 13628 | 14 | — | 0170-catalogs.js |
| unitNote | 13642 | 1 | — | 0170-catalogs.js |
| conversionChips | 13672 | 13 | — | 0170-catalogs.js |
| nameChips | 13687 | 40 | — | 0170-catalogs.js |
| unitCategory | 13728 | 4 | — | 0170-catalogs.js |
| showSuggest | 13732 | 11 | — | 0170-catalogs.js |
| applySuggest | 13744 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13771 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13813 | 62 | — | 0170-catalogs.js |
| argContext | 13881 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13899 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13936 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13968 | 1 | — | 0180-plot.js |
| topParts | 13970 | 12 | — | 0180-plot.js |
| topEquals | 13983 | 9 | — | 0180-plot.js |
| polarText | 13993 | 1 | — | 0180-plot.js |
| lineItems | 13995 | 28 | — | 0180-plot.js |
| equal2dKey | 14027 | 1 | — | 0180-plot.js |
| equal2dFor | 14028 | 9 | — | 0180-plot.js |
| plotItems | 14037 | 7 | — | 0180-plot.js |
| itemDefines | 14047 | 1 | — | 0180-plot.js |
| boxKind | 14062 | 1 | — | 0180-plot.js |
| tRange | 14064 | 1 | — | 0180-plot.js |
| sampleCurve | 14066 | 28 | — | 0180-plot.js |
| marchCells | 14096 | 48 | — | 0180-plot.js |
| gridAxis | 14144 | 1 | — | 0180-plot.js |
| computeImplicit | 14146 | 50 | — | 0180-plot.js |
| implicitWindow | 14197 | 8 | — | 0180-plot.js |
| shownExpr | 14208 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14220 | 1 | — | 0190-sliders.js |
| fkLetters | 14223 | 4 | — | 0190-sliders.js |
| sliderLetters | 14227 | 10 | — | 0190-sliders.js |
| withSliders | 14238 | 4 | — | 0190-sliders.js |
| sliderOf | 14245 | 9 | — | 0190-sliders.js |
| sliderSet | 14254 | 5 | — | 0190-sliders.js |
| sliderValues | 14259 | 5 | — | 0190-sliders.js |
| sliderShown | 14264 | 1 | — | 0190-sliders.js |
| sliderBox | 14267 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14395 | 22 | — | 0190-sliders.js |
| sliderGif | 14419 | 39 | — | 0190-sliders.js |
| frameWithBand | 14459 | 12 | — | 0190-sliders.js |
| closedCurve | 14473 | 6 | — | 0190-sliders.js |
| selfCrossings | 14485 | 35 | — | 0190-sliders.js |
| crossesItself | 14520 | 40 | — | 0190-sliders.js |
| polarCover | 14569 | 42 | — | 0190-sliders.js |
| overlapShare | 14611 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14651 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14682 | 1 | — | 0190-sliders.js |
| curveValue | 14683 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14704 | 23 | — | 0190-sliders.js |
| computeCurves | 14727 | 12 | — | 0190-sliders.js |
| curvesBox | 14740 | 8 | — | 0190-sliders.js |
| drawCurves | 14748 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14768 | 10 | — | 0190-sliders.js |
| openPlot | 14778 | 213 | — | 0190-sliders.js |
| openPlotWith | 14999 | 30 | — | 0190-sliders.js |
| askEngine | 15034 | 4 | — | 0190-sliders.js |
| askNumber | 15043 | 4 | — | 0190-sliders.js |
| askText | 15049 | 1 | — | 0190-sliders.js |
| withoutC | 15053 | 8 | — | 0190-sliders.js |
| applyPending | 15062 | 45 | — | 0190-sliders.js |
| compute | 15107 | 98 | — | 0190-sliders.js |
| autoView | 15205 | 50 | — | 0190-sliders.js |
| ctlRoom | 15256 | 4 | — | 0190-sliders.js |
| withoutRoom | 15261 | 5 | — | 0190-sliders.js |
| gifRoom | 15267 | 5 | — | 0190-sliders.js |
| niceStep | 15272 | 6 | — | 0190-sliders.js |
| fmt | 15279 | 7 | — | 0190-sliders.js |
| gridValues | 15288 | 8 | — | 0190-sliders.js |
| viewOk | 15297 | 4 | — | 0190-sliders.js |
| draw | 15301 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15412 | 27 | — | 0190-sliders.js |
| shortValue | 15441 | 10 | — | 0190-sliders.js |
| zoom | 15451 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15482 | 134 | — | 0190-sliders.js |
| showPoint | 15616 | 22 | — | 0190-sliders.js |
| setItems | 15639 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15671 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15719 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15720 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15725 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15741 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15745 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15746 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15761 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15790 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15804 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15829 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15891 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15903 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15914 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15925 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15935 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15961 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15979 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16003 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16015 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16024 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16029 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16037 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16057 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16080 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16090 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16104 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16130 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16132 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16138 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16153 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16163 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16183 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16206 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16212 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16219 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16241 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16272 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16278 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16288 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16320 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16340 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16342 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16352 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16370 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16378 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16385 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16402 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16414 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16427 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16429 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16434 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16440 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16441 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16443 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16444 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16451 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16461 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16469 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16521 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16526 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16534 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16549 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16581 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16650 | 65 | — | 0230-area.js |
| syncAreaBox | 16716 | 8 | — | 0230-area.js |
| setAreaOpen | 16726 | 11 | — | 0230-area.js |
| revToggled | 16739 | 11 | — | 0230-area.js |
| revFailed | 16758 | 6 | — | 0230-area.js |
| revLit | 16764 | 1 | — | 0230-area.js |
| revTo3d | 16765 | 25 | — | 0230-area.js |
| revHint | 16792 | 13 | — | 0230-area.js |
| revReady | 16807 | 7 | — | 0230-area.js |
| buildShapes | 16818 | 27 | — | 0230-area.js |
| buildShapes2d | 16845 | 1 | — | 0230-area.js |
| drawShape2d | 16848 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16860 | 23 | — | 0230-area.js |
| areaG | 16883 | 1 | — | 0230-area.js |
| areaTyped | 16887 | 1 | — | 0230-area.js |
| areaPairChanged | 16888 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16960 | 16 | — | 0230-area.js |
| findCrossings | 16980 | 44 | — | 0230-area.js |
| crossingsOver | 17027 | 12 | — | 0230-area.js |
| niceNumber | 17041 | 14 | — | 0230-area.js |
| short | 17055 | 1 | — | 0230-area.js |
| splitRoots | 17057 | 8 | — | 0230-area.js |
| computeArea | 17068 | 12 | — | 0230-area.js |
| areaNotDrawn | 17081 | 10 | — | 0230-area.js |
| areaKey | 17092 | 4 | — | 0230-area.js |
| showAreaMode | 17096 | 7 | — | 0230-area.js |
| setAreaMode | 17103 | 11 | — | 0230-area.js |
| revealArea | 17115 | 9 | — | 0230-area.js |
| computeAreaOnly | 17125 | 95 | — | 0230-area.js |
| seriesY | 17222 | 11 | — | 0230-area.js |
| drawArea | 17233 | 88 | — | 0230-area.js |
| fmtK | 17322 | 5 | — | 0230-area.js |
| revState | 17328 | 4 | — | 0230-area.js |
| revUndoable | 17332 | 12 | — | 0230-area.js |
| revRestore | 17344 | 7 | — | 0230-area.js |
| revOpen | 17352 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17371 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17372 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17374 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17379 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17391 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17394 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17407 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17422 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17471 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17478 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17485 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17496 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17519 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17540 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17554 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17564 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17568 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17623 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17625 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17771 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17798 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17889 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18035 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18067 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18080 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18096 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18097 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18099 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18111 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18124 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18131 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18135 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18146 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18352 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18369 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18535 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18553 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18556 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18580 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18600 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18607 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18632 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18645 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18711 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18824 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18859 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18872 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18902 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18924 | 1 | — | 0260-volume.js |
| shapeTo3d | 18926 | 7 | — | 0260-volume.js |
| buildVolume3d | 18933 | 146 | — | 0260-volume.js |
| volumeAuto | 19081 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19093 | 7 | — | 0260-volume.js |
| drawSphere | 19102 | 26 | — | 0260-volume.js |
| clearVolume | 19129 | 8 | — | 0260-volume.js |
| setVolumeShade | 19139 | 15 | — | 0260-volume.js |
| solidNow | 19162 | 7 | — | 0260-volume.js |
| showSolidValues | 19169 | 17 | — | 0260-volume.js |
| solidRefresh | 19187 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19192 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19199 | 30 | — | 0260-volume.js |
| volumeSetup | 19230 | 10 | — | 0260-volume.js |
| realRegion | 19250 | 10 | — | 0260-volume.js |
| findRealRegion | 19260 | 58 | — | 0260-volume.js |
| signChanges | 19319 | 9 | — | 0260-volume.js |
| polar | 19328 | 1 | — | 0260-volume.js |
| regionExpr | 19331 | 6 | — | 0260-volume.js |
| regionNumeric | 19339 | 10 | — | 0260-volume.js |
| regionDigits | 19350 | 1 | — | 0260-volume.js |
| regionExact | 19356 | 1 | — | 0260-volume.js |
| regionIntegral | 19359 | 8 | — | 0260-volume.js |
| aboutValue | 19368 | 1 | — | 0260-volume.js |
| computeVolume | 19371 | 32 | — | 0260-volume.js |
| encOffer | 19406 | 9 | — | 0260-volume.js |
| computeSurface | 19417 | 71 | — | 0260-volume.js |
| encD | 19511 | 1 | — | 0260-volume.js |
| encGrid | 19513 | 5 | — | 0260-volume.js |
| encParts | 19519 | 22 | — | 0260-volume.js |
| encEdge | 19543 | 14 | — | 0260-volume.js |
| nearSimples | 19558 | 12 | — | 0260-volume.js |
| nearSimple | 19570 | 1 | — | 0260-volume.js |
| shiftSq | 19572 | 1 | — | 0260-volume.js |
| encValues | 19574 | 1 | — | 0260-volume.js |
| encRound | 19576 | 39 | — | 0260-volume.js |
| encRect | 19617 | 33 | — | 0260-volume.js |
| encSum | 19652 | 28 | — | 0260-volume.js |
| encNumeric | 19682 | 6 | — | 0260-volume.js |
| encText | 19689 | 12 | — | 0260-volume.js |
| encExpr | 19703 | 13 | — | 0260-volume.js |
| encIntegral | 19718 | 20 | — | 0260-volume.js |
| encRegion | 19741 | 34 | — | 0260-volume.js |
| computeEnclosed | 19776 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19866 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19867 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19880 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19892 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19913 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19915 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20015 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20088 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20105 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20105 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20107 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20115 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20130 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20138 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20144 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20179 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20189 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20201 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20285 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20291 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20300 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20379 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20381 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20390 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20415 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20446 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20512 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20532 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20545 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20556 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20557 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20563 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20621 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20623 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20624 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20625 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20626 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20663 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20677 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20678 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20684 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20708 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20717 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20752 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20759 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20762 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20769 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20787 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20794 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20822 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20829 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20834 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20835 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21025 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21038 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21088 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21096 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21112 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21146 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21164 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21165 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21172 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21178 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21190 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21195 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21210 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21229 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21250 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21300 | 10 | — | 0290-3d-plot-1.js |
| labText | 21311 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21314 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21315 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21326 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21341 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21346 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21365 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21380 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21409 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21411 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21413 | 1 | — | 0290-3d-plot-1.js |
| digits | 21415 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21425 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21429 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21436 | 29 | — | 0290-3d-plot-1.js |
| digText | 21466 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21475 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21477 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21479 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21483 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21495 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21575 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21584 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21600 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21607 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21780 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21807 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21836 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21857 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21869 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21882 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21895 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21953 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21956 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21985 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22063 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22094 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22135 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22180 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22187 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22193 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22202 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22207 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22213 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22214 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22215 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22219 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22220 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22221 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22229 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22281 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22305 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22362 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22392 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22425 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22449 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22456 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22515 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22522 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22733 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22752 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22795 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22798 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22799 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22801 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22805 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22811 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22926 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22975 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22995 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23130 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23143 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23200 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23321 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23486 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23529 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23730 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23751 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23753 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23764 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23783 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23814 | 1 | — | 0310-3d-plot-3.js |
| pp | 23816 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23819 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23826 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23836 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23843 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23881 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23921 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23929 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23936 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23966 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23968 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23975 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23992 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24006 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24081 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24196 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24266 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24295 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24348 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24373 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24432 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24444 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24696 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24700 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25487 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25500 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25521 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25552 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25772 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25773 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25775 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25784 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25785 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25787 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25790 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25791 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25797 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25808 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25809 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25822 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25855 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25869 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25889 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25912 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25936 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25956 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25973 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25978 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25984 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25998 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25999 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26016 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26042 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26056 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26080 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26093 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26120 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26663 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26669 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26673 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26674 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26675 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26681 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26700 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26758 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26762 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26768 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26776 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26789 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26994 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27051 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27054 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27057 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27058 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27059 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27085 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27092 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27104 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27113 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27133 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27156 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27162 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27166 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27185 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27223 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27267 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27301 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27303 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27304 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27310 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27312 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27324 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27337 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27349 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27360 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27379 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27392 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27414 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27421 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27433 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27438 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27483 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27511 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27526 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27574 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27822 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27847 | 14 | — | 0380-user-definitions.js |
| noteNames | 27862 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27881 | 8 | — | 0380-user-definitions.js |
| noArgument | 27890 | 1 | — | 0380-user-definitions.js |
| savedForm | 27892 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27897 | 30 | — | 0380-user-definitions.js |
| renameDef | 27931 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27942 | 5 | — | 0380-user-definitions.js |
| defsNow | 27980 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27986 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28002 | 1 | — | 0380-user-definitions.js |
| openDefs | 28003 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28158 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28166 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28185 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28213 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28223 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28224 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28233 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28244 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28254 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28298 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28319 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28331 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28344 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28357 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28358 | 28 | — | 0400-history-search-selection.js |
| selKey | 28391 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28392 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28416 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28441 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28449 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28478 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28486 | 12 | — | 0400-history-search-selection.js |
| selMore | 28498 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28571 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28576 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28588 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28589 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28605 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28614 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28644 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28658 | 7 | — | 0410-memory-keys.js |
| showMemory | 28665 | 10 | — | 0410-memory-keys.js |
| memOp | 28681 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28700 | 1 | — | 0410-memory-keys.js |
| memRecall | 28709 | 3 | — | 0410-memory-keys.js |
| memAdd | 28714 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28784 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28798 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28815 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28820 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28837 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28847 | 5 | — | 0420-what-is-new.js |
| CARDS | 28854 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28862 | 5 | — | 0420-what-is-new.js |
| closeNews | 28869 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28870 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28914 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28937 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28938 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28941 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28952 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28954 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28983 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28993 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28998 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29007 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29057 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29059 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29075 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29085 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29095 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29103 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29105 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29126 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29148 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29166 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29175 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29192 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29195 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29201 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29210 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29220 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29231 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29256 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29260 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29267 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29288 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29289 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29303 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29309 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29315 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29330 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29434 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29441 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29469 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29475 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29484 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29491 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29498 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29500 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29506 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29511 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29516 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29517 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29518 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29527 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29532 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29543 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29550 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29574 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29577 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29594 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29625 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29632 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29635 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29638 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29642 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29653 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29672 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29894 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29911 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29913 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29921 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29925 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29932 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29941 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29948 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29955 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29978 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29979 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29983 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29995 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30009 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30071 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30104 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30191 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30204 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30241 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30243 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30245 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30248 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30255 | 1 | — | 0440-everyday-calculations.js |
| grown | 30258 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30260 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30339 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30341 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30380 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30387 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30389 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30405 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30409 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30411 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30433 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30492 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30502 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30512 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30610 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30684 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30733 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30810 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30854 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30864 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30924 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30931 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30933 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30954 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30961 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31007 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31026 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31032 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31038 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31085 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31101 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31103 | 5 | — | 0460-statistics-1.js |
| statNum | 31109 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31124 | 5 | — | 0460-statistics-1.js |
| statVal | 31133 | 4 | — | 0460-statistics-1.js |
| statPlain | 31145 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31156 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31168 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31180 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31193 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31200 | 4 | — | 0460-statistics-1.js |
| statMedian | 31210 | 1 | — | 0460-statistics-1.js |
| statSum | 31214 | 5 | — | 0460-statistics-1.js |
| statOne | 31220 | 17 | — | 0460-statistics-1.js |
| allSame | 31240 | 1 | — | 0460-statistics-1.js |
| statLine | 31243 | 17 | — | 0460-statistics-1.js |
| statR2 | 31262 | 10 | — | 0460-statistics-1.js |
| statModels | 31273 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31390 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31404 | 1 | — | 0460-statistics-1.js |
| notePut | 31405 | 1 | — | 0460-statistics-1.js |
| noteSum | 31406 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31407 | 21 | — | 0460-statistics-1.js |
| slipKey | 31456 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31458 | 155 | — | 0460-statistics-1.js |
| importDecode | 31628 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31646 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31667 | 7 | — | 0460-statistics-1.js |
| importParse | 31675 | 33 | — | 0460-statistics-1.js |
| importFailText | 31708 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31721 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31736 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31812 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31836 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31842 | 2 | — | 0460-statistics-1.js |
| noteWord | 31846 | 1 | — | 0460-statistics-1.js |
| noteUses | 31848 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31862 | 687 | statImport | 0460-statistics-1.js |
| statLgamma | 32554 | 9 | — | 0470-statistics-2.js |
| DISTS | 32564 | 7 | — | 0470-statistics-2.js |
| distCheck | 32573 | 7 | — | 0470-statistics-2.js |
| distPdf | 32581 | 14 | — | 0470-statistics-2.js |
| distMoments | 32616 | 7 | — | 0470-statistics-2.js |
| distRange | 32623 | 8 | — | 0470-statistics-2.js |
| distExpr | 32637 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32654 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32697 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32725 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32741 | 8 | — | 0470-statistics-2.js |
| tickNum | 32749 | 1 | — | 0470-statistics-2.js |
| binStep | 32753 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32764 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32766 | 1 | — | 0470-statistics-2.js |
| statsNow | 32772 | 1 | — | 0470-statistics-2.js |
| statsWith | 32779 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32791 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32814 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32828 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33579 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33585 | 5 | — | 0470-statistics-2.js |
| unitKind | 33600 | 1 | — | 0470-statistics-2.js |
| convUnits | 33603 | 1 | — | 0470-statistics-2.js |
| unitShort | 33605 | 1 | — | 0470-statistics-2.js |
| unitName | 33607 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33609 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33610 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33612 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33614 | 4 | — | 0470-statistics-2.js |
| plainText | 33624 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33626 | 6 | — | 0470-statistics-2.js |
| currencySign | 33633 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33640 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33642 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33645 | 1 | — | 0470-statistics-2.js |
| unitParts | 33647 | 12 | — | 0470-statistics-2.js |
| unitWords | 33660 | 1 | — | 0470-statistics-2.js |
| unitFind | 33662 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33684 | 33 | — | 0470-statistics-2.js |
| openConverter | 33719 | 5 | — | 0470-statistics-2.js |
| convertPane | 33731 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33738 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34200 | 1 | — | 0480-tools-1.js |
| toolMatches | 34201 | 6 | — | 0480-tools-1.js |
| toolTexts | 34212 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34225 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34234 | 4 | — | 0480-tools-1.js |
| toolMoment | 34243 | 1 | — | 0480-tools-1.js |
| toolCopy | 34244 | 1 | — | 0480-tools-1.js |
| toolKeep | 34245 | 1 | — | 0480-tools-1.js |
| toolMemo | 34247 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34248 | 1 | — | 0480-tools-1.js |
| itApi | 34249 | 8 | — | 0480-tools-1.js |
| loadCAD | 34258 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34264 | 4 | — | 0480-tools-1.js |
| cadApi | 34268 | 12 | — | 0480-tools-1.js |
| openCAD | 34280 | 4 | — | 0480-tools-1.js |
| pickCad | 34286 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34311 | 8 | — | 0480-tools-1.js |
| cadArrived | 34319 | 26 | — | 0480-tools-1.js |
| loadAR | 34346 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34349 | 4 | — | 0480-tools-1.js |
| arApi | 34355 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34362 | 3 | — | 0480-tools-1.js |
| loadTech | 34368 | 4 | — | 0480-tools-1.js |
| jsonOf | 34372 | 1 | — | 0480-tools-1.js |
| techApi | 34373 | 23 | — | 0480-tools-1.js |
| openTech | 34396 | 3 | — | 0480-tools-1.js |
| openToolLine | 34400 | 1 | — | 0480-tools-1.js |
| itKindOf | 34405 | 17 | — | 0480-tools-1.js |
| itWork | 34422 | 4 | — | 0480-tools-1.js |
| itPreview | 34427 | 8 | — | 0480-tools-1.js |
| itCommit | 34436 | 13 | — | 0480-tools-1.js |
| updateItBand | 34452 | 19 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34471 | 3 | — | 0480-tools-1.js |
| useTool | 34474 | 11 | — | 0480-tools-1.js |
| toolRow | 34485 | 5 | — | 0480-tools-1.js |
| openTools | 34490 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34556 | 2 | — | 0480-tools-1.js |
| PV | 34559 | 23 | — | 0480-tools-1.js |
| PHYS | 34584 | 146 | — | 0480-tools-1.js |
| sigDigits | 34731 | 8 | — | 0480-tools-1.js |
| sigRound | 34743 | 17 | — | 0480-tools-1.js |
| unitShow | 34761 | 1 | — | 0480-tools-1.js |
| supNum | 34762 | 1 | — | 0480-tools-1.js |
| unitDim | 34765 | 8 | — | 0480-tools-1.js |
| closedExpr | 34776 | 1 | — | 0480-tools-1.js |
| physValue | 34777 | 16 | — | 0480-tools-1.js |
| physParse | 34794 | 6 | — | 0480-tools-1.js |
| physAsk | 34813 | 1 | — | 0480-tools-1.js |
| physGate | 34815 | 21 | — | 0480-tools-1.js |
| physSolve | 34836 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34888 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35085 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35086 | 1 | — | 0480-tools-1.js |
| prRng | 35089 | 5 | — | 0480-tools-1.js |
| prGcd | 35094 | 1 | — | 0480-tools-1.js |
| prQ | 35095 | 1 | — | 0480-tools-1.js |
| prQtext | 35096 | 1 | — | 0480-tools-1.js |
| prPoly | 35099 | 9 | — | 0480-tools-1.js |
| prMake | 35109 | 75 | — | 0480-tools-1.js |
| prSteps | 35185 | 1 | — | 0480-tools-1.js |
| prAsk | 35186 | 6 | — | 0480-tools-1.js |
| prAnswer | 35193 | 8 | — | 0480-tools-1.js |
| prParts | 35202 | 7 | — | 0480-tools-1.js |
| prJudge | 35210 | 23 | — | 0480-tools-1.js |
| prHint | 35234 | 11 | — | 0480-tools-1.js |
| prRedo | 35245 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35246 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35247 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35251 | 2 | — | 0480-tools-1.js |
| prIsIT | 35253 | 1 | — | 0480-tools-1.js |
| prSub | 35254 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35255 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35256 | 76 | — | 0480-tools-1.js |
| prAskIT | 35332 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35358 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35370 | 18 | — | 0480-tools-1.js |
| prHintIT | 35389 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35417 | 32 | — | 0480-tools-1.js |
| itGoName | 35565 | 6 | — | 0490-tools-2.js |
| itGo | 35571 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35576 | 23 | — | 0490-tools-2.js |
| openITIndex | 35599 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35613 | 13 | — | 0490-tools-2.js |
| prPrint | 35626 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35636 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35746 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35830 | 1 | — | 0490-tools-2.js |
| cardOf | 35839 | 1 | — | 0490-tools-2.js |
| levelName | 35840 | 1 | — | 0490-tools-2.js |
| openLearn | 35841 | 30 | — | 0490-tools-2.js |
| cardGraph | 35872 | 37 | — | 0490-tools-2.js |
| cardExample | 35913 | 18 | — | 0490-tools-2.js |
| cardSection | 35931 | 1 | — | 0490-tools-2.js |
| symLearned | 35948 | 1 | — | 0490-tools-2.js |
| symDictInto | 35949 | 25 | — | 0490-tools-2.js |
| symExample | 35978 | 7 | — | 0490-tools-2.js |
| symSlider | 35986 | 28 | — | 0490-tools-2.js |
| openSymCard | 36015 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36042 | 33 | — | 0490-tools-2.js |
| openCard | 36076 | 34 | — | 0490-tools-2.js |
| autoArgs | 36111 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36112 | 27 | — | 0490-tools-2.js |
| keyWhere | 36143 | 8 | — | 0490-tools-2.js |
| howShown | 36151 | 1 | — | 0490-tools-2.js |
| howGo | 36152 | 1 | — | 0490-tools-2.js |
| howRow | 36153 | 9 | — | 0490-tools-2.js |
| cardForLine | 36163 | 24 | — | 0490-tools-2.js |
| cardKeys | 36188 | 1 | — | 0490-tools-2.js |
| cardHow | 36193 | 7 | — | 0490-tools-2.js |
| lsE | 36201 | 1 | — | 0490-tools-2.js |
| lsS | 36202 | 1 | — | 0490-tools-2.js |
| ownText | 36204 | 1 | — | 0490-tools-2.js |
| lessonFill | 36215 | 10 | — | 0490-tools-2.js |
| prHow | 36227 | 1 | — | 0490-tools-2.js |
| unitSheet | 36230 | 10 | — | 0490-tools-2.js |
| newestLine | 36243 | 1 | — | 0490-tools-2.js |
| openToolId | 36244 | 1 | — | 0490-tools-2.js |
| open3dTry | 36245 | 7 | — | 0490-tools-2.js |
| needLine | 36252 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36253 | 36 | — | 0490-tools-2.js |
| openAppCard | 36289 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36308 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36313 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36321 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36333 | 8 | — | 0500-lists.js |
| openLists | 36341 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36365 | 2 | — | 0510-result-actions.js |
| copyActs | 36367 | 1 | — | 0510-result-actions.js |
| valueSheet | 36368 | 6 | — | 0510-result-actions.js |
| resultSheet | 36382 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36395 | 7 | — | 0510-result-actions.js |
| keepResult | 36410 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36420 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36596 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36804 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36846 | 1 | — | 0520-settings.js |
| updateChips | 36847 | 12 | — | 0520-settings.js |
| fitBar | 36867 | 6 | — | 0520-settings.js |
| fitEntry | 36892 | 27 | — | 0520-settings.js |
| fieldInSight | 36921 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36931 | 10 | — | 0520-settings.js |
| precisionOther | 36942 | 6 | — | 0520-settings.js |
| cycle | 36948 | 7 | — | 0520-settings.js |
| quickNow | 36959 | 1 | — | 0520-settings.js |
| quickSheet | 36960 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36982 | 6 | — | 0520-settings.js |
| saveSettings | 36993 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37011 | 5 | — | 0530-about.js |
| shareApp | 37017 | 6 | — | 0530-about.js |
| sendFeedback | 37025 | 9 | — | 0530-about.js |
| openAbout | 37034 | 51 | — | 0530-about.js |
| loadLicenses | 37086 | 10 | — | 0530-about.js |
| openLicenses | 37096 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37125 | 1 | — | 0540-pro.js |
| proPrompt | 37131 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37168 | 5 | — | 0540-pro.js |
| openTerms | 37176 | 1 | — | 0540-pro.js |
| cautionLine | 37182 | 4 | — | 0540-pro.js |
| joinSentences | 37187 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37192 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37204 | 1 | — | 0540-pro.js |
| PRO_LINE | 37206 | 24 | — | 0540-pro.js |
| PRO_INFO | 37231 | 32 | — | 0540-pro.js |
| proFeatures | 37267 | 7 | — | 0540-pro.js |
| proIco | 37297 | 6 | — | 0540-pro.js |
| freeFeatures | 37304 | 6 | — | 0540-pro.js |
| openPro | 37310 | 7 | — | 0540-pro.js |
| proStrip | 37321 | 18 | — | 0540-pro.js |
| fillPro | 37339 | 78 | — | 0540-pro.js |
| buyPro | 37417 | 4 | — | 0540-pro.js |
| restorePro | 37421 | 5 | — | 0540-pro.js |
| proChanged | 37427 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37443 | 30 | — | 0550-export.js |
| plainNumber | 37478 | 4 | — | 0550-export.js |
| clearHistImport | 37490 | 4 | histImport | 0550-export.js |
| importHistory | 37494 | 6 | histImport | 0550-export.js |
| csvContext | 37515 | 6 | — | 0550-export.js |
| readContext | 37521 | 13 | — | 0550-export.js |
| mapSnapshot | 37534 | 1 | — | 0550-export.js |
| fitFormOk | 37539 | 1 | — | 0550-export.js |
| histArith | 37540 | 1 | — | 0550-export.js |
| histValueOk | 37541 | 1 | — | 0550-export.js |
| saysExact | 37544 | 1 | — | 0550-export.js |
| keptValueOk | 37545 | 1 | — | 0550-export.js |
| histDec | 37553 | 1 | — | 0550-export.js |
| histKindCell | 37561 | 1 | — | 0550-export.js |
| histValueCell | 37569 | 1 | — | 0550-export.js |
| histSolFits | 37572 | 9 | — | 0550-export.js |
| histValueFits | 37584 | 21 | — | 0550-export.js |
| histToolFromFile | 37609 | 15 | — | 0550-export.js |
| exprForm | 37628 | 1 | — | 0550-export.js |
| histKeyExpr | 37629 | 1 | — | 0550-export.js |
| histFromComma | 37631 | 7 | — | 0550-export.js |
| histFromFile | 37642 | 6 | — | 0550-export.js |
| histExprFromFile | 37651 | 4 | — | 0550-export.js |
| histMinute | 37657 | 1 | — | 0550-export.js |
| histFileSame | 37670 | 23 | — | 0550-export.js |
| histAnswerKey | 37696 | 6 | — | 0550-export.js |
| histSameLine | 37705 | 2 | — | 0550-export.js |
| renumberRead | 37711 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37726 | 6 | — | 0550-export.js |
| parseHistoryFile | 37733 | 94 | — | 0550-export.js |
| histCsvKey | 37852 | 1 | — | 0550-export.js |
| readHistoryFile | 37861 | 85 | histPinned | 0550-export.js |
| historyFileText | 37950 | 1 | — | 0550-export.js |
| exportHistory | 37953 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37977 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37982 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37990 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38000 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38006 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38015 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38033 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38063 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38086 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38098 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38109 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38147 | 7 | — | 0570-back-pause.js |
| resetKeys | 38158 | 5 | — | 0570-back-pause.js |
| resetSheet | 38163 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38188 | 12 | — | 0570-back-pause.js |
| undoReady | 38202 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38206 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38208 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38211 | 7 | — | 0570-back-pause.js |
| resetAll | 38218 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38248 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38257 | 23 | — | 0570-back-pause.js |
| defsOf | 38280 | 1 | — | 0570-back-pause.js |
| namesGone | 38282 | 10 | — | 0570-back-pause.js |
| putBackLater | 38295 | 7 | — | 0570-back-pause.js |
| lostSheet | 38304 | 10 | — | 0570-back-pause.js |
| resetUndo | 38314 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38375 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38384 | 4 | — | 0570-back-pause.js |
| plainObj | 38388 | 1 | — | 0570-back-pause.js |
| keptInner | 38390 | 1 | — | 0570-back-pause.js |
| nameOk | 38392 | 1 | — | 0570-back-pause.js |
| textOk | 38393 | 1 | — | 0570-back-pause.js |
| defVarOk | 38394 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38395 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38398 | 2 | — | 0570-back-pause.js |
| backupValue | 38401 | 57 | — | 0570-back-pause.js |
| backupCheck | 38461 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38510 | 4 | — | 0570-back-pause.js |
| utf8Size | 38535 | 10 | — | 0570-back-pause.js |
| megabytes | 38545 | 1 | — | 0570-back-pause.js |
| groupedInt | 38546 | 1 | — | 0570-back-pause.js |
| backupOver | 38548 | 35 | — | 0570-back-pause.js |
| backupData | 38584 | 24 | — | 0570-back-pause.js |
| backupExport | 38608 | 31 | — | 0570-back-pause.js |
| backupSaved | 38640 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38654 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38672 | 13 | — | 0570-back-pause.js |
| backupArrived | 38686 | 7 | — | 0570-back-pause.js |
| backupSheet | 38694 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38724 | 1 | — | 0570-back-pause.js |
| defineEach | 38726 | 13 | — | 0570-back-pause.js |
| backupApply | 38739 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38790 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38791 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38824 | 3 | — | 0580-boot.js |
| activeSkin | 38827 | 1 | — | 0580-boot.js |
| skinFace | 38829 | 6 | — | 0580-boot.js |
| openSettingAt | 38836 | 8 | — | 0580-boot.js |
| openThemes | 38845 | 5 | — | 0580-boot.js |
| closeSkinTip | 38855 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38856 | 21 | skinTip | 0580-boot.js |
| tellBars | 38880 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38890 | 7 | — | 0580-boot.js |
| addKeyHint | 38898 | 4 | — | 0580-boot.js |
| syncKeyHints | 38902 | 6 | — | 0580-boot.js |
| fitKeyHints | 38910 | 13 | — | 0580-boot.js |
| applyTheme | 38924 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38955 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38980 | 19 | — | 0580-boot.js |
| chooseLanguage | 39002 | 5 | — | 0580-boot.js |
| langAutoLabel | 39008 | 5 | — | 0580-boot.js |
| langAutoNote | 39013 | 1 | — | 0580-boot.js |
| setLanguage | 39014 | 25 | — | 0580-boot.js |
| boot | 39063 | 29 | — | 0580-boot.js |
| startupMark | 39097 | 8 | — | 0580-boot.js |
| startEngine | 39105 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

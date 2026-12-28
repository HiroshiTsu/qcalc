# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,465、ページの関数の一番上の関数 1,811、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24854 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33044 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32062 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26274 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5824 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33967 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24598 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27729 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29865 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14924 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36825 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18306 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26944 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23683 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9804 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20989 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35116 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22676 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21761 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18529 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12328 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23475 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31655 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28158 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19093 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34811 | 146 | tools | 0480-tools-1.js |
| revShells | 17785 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18049 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5120 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15628 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12498 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1922 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2917 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1743 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11546 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1929 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2422 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28339 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8919 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2884 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28452 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31934 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1926 | 58 | 2 | keepLine, releaseKept |
| histSel | 1903 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1931 | 8 | 2 | liveCell, liveCellOff |
| page | 2213 | 8 | 2 | setPage, settingsChanged |
| sugData | 13666 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1905 | 5 | 2 | memAdd, memOp |
| backupTip | 39025 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1903 | 4 | 2 | closeNews, showNews |
| fromBand | 1932 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5746 | 4 | 2 | commit, commitWork |
| stopping | 5746 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39090 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1903 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1931 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2002 | 2 | 2 | autoFold, foldKeys |
| refitT | 896 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 980 | 1 | 2 | openSettings, saveSettings |
| livePending | 1930 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3658 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5746 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12987 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13666 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37719 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38333 | 1 | 2 | fileSaved, saveText |
| S | 945 | 81 | 1 | openSettings |
| NF | 1012 | 46 | 1 | applyNumFmt |
| commaMode | 1012 | 30 | 1 | applyNumFmt |
| engineReady | 3658 | 12 | 1 | startEngine |
| ansNos | 1761 | 10 | 1 | setAnsNos |
| PRO | 1301 | 6 | 1 | proChanged |
| dualKeys | 2422 | 6 | 1 | applyDualKeys |
| keysFolded | 2466 | 6 | 1 | foldKeys |
| rpnKeys | 2377 | 5 | 1 | buildKeypad |
| histTouching | 1945 | 4 | 1 | histTouchEnd |
| digitsSeen | 29281 | 4 | 1 | digitsMark |
| histReveal | 1935 | 3 | 1 | revealHistLine |
| pinch | 2062 | 3 | 1 | bindPinch |
| engineName | 37231 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1930 | 2 | 1 | showPreview |
| progEl | 2594 | 2 | 1 | progBand |
| rpnEl | 2794 | 2 | 1 | rpnPaint |
| previewTimer | 3658 | 2 | 1 | exprChanged |
| busyTimer | 5746 | 2 | 1 | commitWork |
| flashTimer | 6117 | 2 | 1 | flashRecorded |
| iRad | 16039 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 874 | 1 | — | 0040-settings.js |
| clampText | 875 | 1 | — | 0040-settings.js |
| textFactor | 876 | 1 | — | 0040-settings.js |
| textScale | 877 | 1 | — | 0040-settings.js |
| histScale | 878 | 1 | — | 0040-settings.js |
| wrapMode | 886 | 1 | — | 0040-settings.js |
| wrapChars | 887 | 1 | — | 0040-settings.js |
| applyWrap | 888 | 5 | — | 0040-settings.js |
| applyTextSize | 897 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 913 | 5 | refitT | 0040-settings.js |
| setTextFactor | 920 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 994 | 4 | — | 0050-number-format.js |
| localeFormat | 1001 | 11 | — | 0050-number-format.js |
| groupLike | 1019 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1034 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1074 | 14 | — | 0050-number-format.js |
| isDigit | 1088 | 1 | — | 0050-number-format.js |
| dotInComma | 1090 | 1 | — | 0050-number-format.js |
| ungroupDots | 1096 | 5 | — | 0050-number-format.js |
| unApart | 1104 | 1 | — | 0050-number-format.js |
| toInternal | 1105 | 12 | — | 0050-number-format.js |
| basedPoint | 1118 | 1 | — | 0050-number-format.js |
| toDisplay | 1123 | 1 | — | 0050-number-format.js |
| answerDisplay | 1125 | 1 | — | 0050-number-format.js |
| withSigns | 1126 | 7 | — | 0050-number-format.js |
| displayed | 1133 | 8 | — | 0050-number-format.js |
| mathSource | 1158 | 13 | — | 0050-number-format.js |
| commaMath | 1172 | 17 | — | 0050-number-format.js |
| decSign | 1190 | 1 | — | 0050-number-format.js |
| digitSpaces | 1202 | 27 | — | 0050-number-format.js |
| groupedRun | 1232 | 11 | — | 0050-number-format.js |
| barsProblem | 1246 | 5 | — | 0050-number-format.js |
| formatProblem | 1252 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1302 | 8 | — | 0060-pro.js |
| proOffered | 1310 | 1 | — | 0060-pro.js |
| hasPro | 1311 | 1 | — | 0060-pro.js |
| proGate | 1382 | 6 | — | 0060-pro.js |
| maxPrecision | 1388 | 1 | — | 0060-pro.js |
| try3dLeft | 1398 | 4 | — | 0060-pro.js |
| can3d | 1402 | 1 | — | 0060-pro.js |
| may3d | 1404 | 1 | — | 0060-pro.js |
| open3dOk | 1406 | 6 | — | 0060-pro.js |
| startTry3d | 1412 | 6 | — | 0060-pro.js |
| endTry3d | 1419 | 7 | — | 0060-pro.js |
| showTry3d | 1426 | 1 | — | 0060-pro.js |
| trycadLeft | 1431 | 1 | — | 0060-pro.js |
| trycadMark | 1435 | 1 | — | 0060-pro.js |
| trycadWasOn | 1436 | 1 | — | 0060-pro.js |
| cadOk | 1437 | 12 | — | 0060-pro.js |
| endTrycad | 1449 | 6 | — | 0060-pro.js |
| left3d | 1457 | 6 | — | 0060-pro.js |
| reviewApi | 1487 | 4 | — | 0060-pro.js |
| reviewRec | 1491 | 1 | — | 0060-pro.js |
| installTime | 1499 | 6 | — | 0060-pro.js |
| reviewWhy | 1506 | 22 | — | 0060-pro.js |
| reviewMoment | 1529 | 6 | — | 0060-pro.js |
| askReview | 1535 | 6 | — | 0060-pro.js |
| reviewNote | 1541 | 1 | — | 0060-pro.js |
| noteUse | 1547 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1552 | 9 | — | 0060-pro.js |
| reviewDone | 1562 | 7 | — | 0060-pro.js |
| decimalsOnly | 1576 | 1 | — | 0060-pro.js |
| withFraction | 1578 | 1 | — | 0060-pro.js |
| optsFor | 1579 | 4 | — | 0060-pro.js |
| addNotes | 1586 | 4 | — | 0060-pro.js |
| exactBeside | 1593 | 4 | — | 0060-pro.js |
| plainerForms | 1597 | 19 | — | 0060-pro.js |
| engineOpts | 1616 | 7 | — | 0060-pro.js |
| timeLimit | 1648 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1666 | 14 | — | 0070-history.js |
| histLineCheck | 1708 | 16 | — | 0070-history.js |
| validAnsNo | 1724 | 1 | — | 0070-history.js |
| histNoOf | 1742 | 1 | — | 0070-history.js |
| numberLines | 1745 | 6 | histNo | 0070-history.js |
| ansSkip | 1760 | 1 | — | 0070-history.js |
| setAnsNos | 1769 | 4 | ansNos | 0070-history.js |
| ansOf | 1775 | 13 | — | 0070-history.js |
| ansFollowHistory | 1790 | 9 | — | 0070-history.js |
| ansOfNow | 1800 | 7 | — | 0070-history.js |
| keepAsAns | 1809 | 15 | — | 0070-history.js |
| ansAgain | 1824 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1847 | 6 | — | 0070-history.js |
| ansNowAt | 1854 | 6 | — | 0070-history.js |
| toAsk | 1875 | 1 | — | 0070-history.js |
| askUses | 1876 | 16 | — | 0070-history.js |
| saveHistoryNow | 1893 | 1 | — | 0070-history.js |
| trimHistory | 1896 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1956 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1962 | 1 | — | 0080-elements-1.js |
| histUser | 1963 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1964 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1990 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2005 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2016 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2038 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2044 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2063 | 1 | — | 0080-elements-1.js |
| pinchApply | 2066 | 9 | — | 0080-elements-1.js |
| freezeLong | 2079 | 9 | — | 0080-elements-1.js |
| thawLong | 2088 | 1 | — | 0080-elements-1.js |
| bindPinch | 2089 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2199 | 1 | — | 0080-elements-1.js |
| makeKey | 2238 | 46 | — | 0080-elements-1.js |
| bindPress | 2287 | 25 | — | 0080-elements-1.js |
| openVarPop | 2315 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2327 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2333 | 1 | — | 0080-elements-1.js |
| symPage | 2337 | 23 | — | 0080-elements-1.js |
| symFields | 2361 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2378 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2424 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2447 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2448 | 12 | — | 0080-elements-1.js |
| foldKeys | 2467 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2483 | 35 | — | 0080-elements-1.js |
| setPage | 2518 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2531 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2544 | 9 | — | 0080-elements-1.js |
| progOn | 2564 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2565 | 4 | — | 0080-elements-1.js |
| progType | 2570 | 7 | — | 0080-elements-1.js |
| progInt | 2578 | 5 | — | 0080-elements-1.js |
| progParts | 2583 | 11 | — | 0080-elements-1.js |
| progBand | 2595 | 10 | progEl | 0080-elements-1.js |
| progSave | 2605 | 1 | — | 0080-elements-1.js |
| rpnClean | 2621 | 10 | — | 0080-elements-1.js |
| rpnItem | 2632 | 8 | — | 0080-elements-1.js |
| rpnLine | 2641 | 1 | — | 0080-elements-1.js |
| rpnFill | 2643 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2650 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2657 | 1 | — | 0080-elements-1.js |
| rpnSave | 2659 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2660 | 1 | — | 0080-elements-1.js |
| rpnKey | 2664 | 7 | — | 0080-elements-1.js |
| rpnArg | 2674 | 14 | — | 0080-elements-1.js |
| rpnWork | 2691 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2701 | 1 | — | 0080-elements-1.js |
| rpnTake | 2702 | 16 | — | 0080-elements-1.js |
| rpnOp | 2718 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2743 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2754 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2765 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2771 | 7 | — | 0080-elements-1.js |
| rpnShown | 2782 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2795 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2824 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2827 | 6 | — | 0080-elements-1.js |
| progRefresh | 2834 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2839 | 37 | — | 0080-elements-1.js |
| offerUndo | 2885 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2890 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2908 | 6 | — | 0080-elements-1.js |
| nfOpts | 2918 | 1 | — | 0080-elements-1.js |
| tgt | 2922 | 1 | — | 0080-elements-1.js |
| boxed | 2922 | 1 | — | 0080-elements-1.js |
| targetChanged | 2925 | 1 | — | 0080-elements-1.js |
| boxSelected | 2927 | 1 | — | 0080-elements-1.js |
| stepOver | 2929 | 1 | — | 0080-elements-1.js |
| insert | 2930 | 34 | — | 0080-elements-1.js |
| naturalKey | 2969 | 17 | — | 0080-elements-1.js |
| naturalMove | 2988 | 11 | — | 0080-elements-1.js |
| mlOn | 3007 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 22 | — | 0080-elements-1.js |
| mlPlain | 3077 | 5 | — | 0080-elements-1.js |
| mlChanged | 3084 | 9 | — | 0080-elements-1.js |
| mlText | 3093 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3094 | 2 | — | 0080-elements-1.js |
| mlWords | 3097 | 5 | — | 0080-elements-1.js |
| mlInsert | 3103 | 14 | — | 0080-elements-1.js |
| mlAction | 3118 | 8 | — | 0080-elements-1.js |
| action | 3126 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3216 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3335 | 14 | — | 0080-elements-1.js |
| autosize | 3349 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3371 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3378 | 15 | — | 0080-elements-1.js |
| revealX | 3393 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3416 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3451 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3452 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3488 | 1 | — | 0086-key-modes.js |
| kmParen | 3490 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3496 | 5 | — | 0086-key-modes.js |
| kmBuild | 3501 | 12 | — | 0086-key-modes.js |
| firstModes | 3514 | 5 | — | 0086-key-modes.js |
| kmTitle | 3519 | 1 | — | 0086-key-modes.js |
| kmChoose | 3520 | 5 | — | 0086-key-modes.js |
| kmSet | 3525 | 4 | — | 0086-key-modes.js |
| kmSync | 3530 | 23 | — | 0086-key-modes.js |
| kmLeave | 3554 | 1 | — | 0086-key-modes.js |
| focusExpr | 3555 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3569 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3589 | 9 | — | 0090-elements-2.js |
| givenExpr | 3605 | 40 | — | 0090-elements-2.js |
| withPM | 3647 | 1 | — | 0090-elements-2.js |
| normalizeField | 3648 | 7 | — | 0090-elements-2.js |
| noteField | 3665 | 9 | — | 0090-elements-2.js |
| stepField | 3674 | 13 | — | 0090-elements-2.js |
| syncTyping | 3689 | 1 | — | 0090-elements-2.js |
| exprChanged | 3690 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3711 | 1 | — | 0090-elements-2.js |
| asRead | 3712 | 1 | — | 0090-elements-2.js |
| treeProblem | 3714 | 26 | — | 0090-elements-2.js |
| isOpen | 3741 | 1 | — | 0090-elements-2.js |
| updateMathView | 3745 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3778 | 9 | — | 0090-elements-2.js |
| mathMarks | 3790 | 9 | — | 0090-elements-2.js |
| naturalSource | 3805 | 8 | — | 0090-elements-2.js |
| revealAt | 3813 | 10 | — | 0090-elements-2.js |
| revealIn | 3824 | 5 | — | 0090-elements-2.js |
| inputNotes | 3875 | 72 | — | 0090-elements-2.js |
| withNotes | 3949 | 10 | — | 0090-elements-2.js |
| previewFor | 3961 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3986 | 9 | — | 0090-elements-2.js |
| previewRefs | 3998 | 9 | — | 0090-elements-2.js |
| stopPreview | 4009 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4010 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4049 | 17 | — | 0090-elements-2.js |
| resultOf | 4068 | 1 | — | 0090-elements-2.js |
| shownText | 4069 | 6 | — | 0090-elements-2.js |
| displayResult | 4075 | 7 | — | 0090-elements-2.js |
| typedAgain | 4086 | 5 | — | 0090-elements-2.js |
| copyResultText | 4091 | 5 | — | 0090-elements-2.js |
| latexOf | 4099 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4133 | 20 | — | 0090-elements-2.js |
| ungroupText | 4155 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4161 | 4 | — | 0090-elements-2.js |
| resultText | 4165 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4176 | 40 | — | 0090-elements-2.js |
| supText | 4229 | 1 | — | 0090-elements-2.js |
| topApprox | 4231 | 13 | — | 0090-elements-2.js |
| answerWords | 4247 | 6 | — | 0090-elements-2.js |
| resultLines | 4254 | 7 | — | 0090-elements-2.js |
| hasUnits | 4262 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4270 | 7 | — | 0090-elements-2.js |
| numberNodes | 4280 | 41 | — | 0090-elements-2.js |
| plainInto | 4322 | 14 | — | 0090-elements-2.js |
| groupText | 4342 | 14 | — | 0090-elements-2.js |
| mathWords | 4360 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4424 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4455 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4492 | 7 | — | 0090-elements-2.js |
| showResult | 4499 | 20 | — | 0090-elements-2.js |
| showReply | 4519 | 1 | — | 0090-elements-2.js |
| fitLines | 4522 | 34 | — | 0090-elements-2.js |
| isMathWord | 4559 | 1 | — | 0090-elements-2.js |
| mathResult | 4562 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4777 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4778 | 6 | — | 0090-elements-2.js |
| argName | 4864 | 8 | — | 0090-elements-2.js |
| argNames | 4872 | 1 | — | 0090-elements-2.js |
| kindText | 4873 | 7 | — | 0090-elements-2.js |
| localMessage | 4882 | 16 | — | 0090-elements-2.js |
| sayable | 4906 | 1 | — | 0090-elements-2.js |
| POLE | 4907 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4908 | 1 | — | 0090-elements-2.js |
| typedCall | 4910 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4914 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4925 | 1 | — | 0100-giac-1.js |
| casKind | 4929 | 4 | — | 0100-giac-1.js |
| lateReply | 4933 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4935 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4948 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4949 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4959 | 7 | — | 0100-giac-1.js |
| casHint | 4967 | 13 | — | 0100-giac-1.js |
| casLoad | 4983 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4987 | 9 | — | 0100-giac-1.js |
| casFailText | 4998 | 1 | — | 0100-giac-1.js |
| casPlain | 5005 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5006 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5011 | 6 | — | 0100-giac-1.js |
| casChecks | 5020 | 1 | — | 0100-giac-1.js |
| casSame | 5021 | 1 | — | 0100-giac-1.js |
| casClose | 5021 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5022 | 1 | — | 0100-giac-1.js |
| casCheck | 5022 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5029 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5059 | 21 | — | 0100-giac-1.js |
| casAngled | 5085 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5091 | 16 | — | 0100-giac-1.js |
| casSigned | 5110 | 9 | — | 0100-giac-1.js |
| casTry | 5120 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5268 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5291 | 65 | — | 0100-giac-1.js |
| whyNone | 5357 | 6 | — | 0100-giac-1.js |
| topArgs | 5364 | 10 | — | 0100-giac-1.js |
| orderNote | 5376 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5379 | 1 | — | 0100-giac-1.js |
| engineForm | 5380 | 1 | — | 0100-giac-1.js |
| exactAgain | 5391 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5402 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5440 | 15 | — | 0100-giac-1.js |
| quantityName | 5455 | 1 | — | 0100-giac-1.js |
| dimText | 5457 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5469 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5479 | 11 | — | 0100-giac-1.js |
| targetOf | 5491 | 19 | — | 0100-giac-1.js |
| dimSum | 5511 | 1 | — | 0100-giac-1.js |
| powersOf | 5512 | 1 | — | 0100-giac-1.js |
| sourceOf | 5514 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5533 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5534 | 1 | — | 0100-giac-1.js |
| otherKind | 5535 | 1 | — | 0100-giac-1.js |
| nearKind | 5538 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5596 | 25 | — | 0100-giac-1.js |
| showPreview | 5629 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5641 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5642 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5643 | 39 | — | 0100-giac-1.js |
| inchHint | 5685 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5699 | 1 | — | 0100-giac-1.js |
| symbolNote | 5702 | 21 | — | 0100-giac-1.js |
| inNote | 5724 | 4 | — | 0100-giac-1.js |
| inchNote | 5728 | 10 | — | 0100-giac-1.js |
| cutMessage | 5739 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5761 | 1 | — | 0100-giac-1.js |
| fieldStep | 5762 | 1 | — | 0100-giac-1.js |
| later | 5763 | 1 | — | 0100-giac-1.js |
| waits | 5764 | 1 | — | 0100-giac-1.js |
| commit | 5785 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5804 | 5 | — | 0100-giac-1.js |
| unanswered | 5811 | 7 | — | 0100-giac-1.js |
| exactCame | 5821 | 3 | — | 0100-giac-1.js |
| commitWork | 5824 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6109 | 1 | — | 0100-giac-1.js |
| keptStale | 6110 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6114 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6118 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6128 | 12 | — | 0100-giac-1.js |
| keepLine | 6140 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6181 | 20 | — | 0100-giac-1.js |
| releaseKept | 6203 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6235 | 1 | — | 0100-giac-1.js |
| keptCut | 6242 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6293 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6318 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6351 | 16 | — | 0100-giac-1.js |
| definitionKept | 6369 | 23 | — | 0100-giac-1.js |
| definitionMade | 6392 | 11 | — | 0100-giac-1.js |
| setInput | 6403 | 12 | — | 0100-giac-1.js |
| hasAns | 6421 | 1 | — | 0110-giac-2.js |
| ansResolved | 6422 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6443 | 7 | — | 0110-giac-2.js |
| announce | 6475 | 7 | — | 0110-giac-2.js |
| formBoxes | 6508 | 1 | — | 0110-giac-2.js |
| cfRow | 6510 | 1 | — | 0110-giac-2.js |
| cfCol | 6511 | 1 | — | 0110-giac-2.js |
| cfOp | 6512 | 1 | — | 0110-giac-2.js |
| cfBig | 6513 | 1 | — | 0110-giac-2.js |
| cfT | 6514 | 1 | — | 0110-giac-2.js |
| cfLbl | 6515 | 1 | — | 0110-giac-2.js |
| textWidth | 6615 | 1 | — | 0110-giac-2.js |
| cfTeX | 6617 | 1 | — | 0110-giac-2.js |
| renderTeX | 6618 | 4 | — | 0110-giac-2.js |
| scanBox | 6626 | 11 | — | 0110-giac-2.js |
| boxText | 6638 | 5 | — | 0110-giac-2.js |
| asUnknown | 6646 | 5 | — | 0110-giac-2.js |
| formUnknown | 6654 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6656 | 9 | — | 0110-giac-2.js |
| formVar | 6666 | 5 | — | 0110-giac-2.js |
| formValue | 6671 | 10 | — | 0110-giac-2.js |
| eqNames | 6682 | 4 | — | 0110-giac-2.js |
| countEq | 6686 | 1 | — | 0110-giac-2.js |
| formProblems | 6688 | 36 | — | 0110-giac-2.js |
| formMissing | 6725 | 9 | — | 0110-giac-2.js |
| openForm | 6735 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6858 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6920 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6944 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6994 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6998 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7033 | 7 | — | 0110-giac-2.js |
| showCellPos | 7040 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7045 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7074 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7084 | 1 | — | 0110-giac-2.js |
| buildEquations | 7085 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7119 | 2 | — | 0110-giac-2.js |
| removeEquation | 7121 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7132 | 6 | — | 0110-giac-2.js |
| eqSide | 7139 | 5 | — | 0110-giac-2.js |
| solveExpr | 7144 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7158 | 4 | — | 0110-giac-2.js |
| closeForm | 7162 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7174 | 4 | — | 0110-giac-2.js |
| focusBox | 7181 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7190 | 11 | — | 0110-giac-2.js |
| formEnter | 7204 | 17 | — | 0110-giac-2.js |
| formChanged | 7221 | 68 | — | 0110-giac-2.js |
| revealResult | 7293 | 14 | — | 0110-giac-2.js |
| formInsert | 7308 | 17 | — | 0110-giac-2.js |
| formCalculate | 7325 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7358 | 8 | — | 0110-giac-2.js |
| formRestore | 7366 | 8 | — | 0110-giac-2.js |
| formRemember | 7375 | 19 | — | 0110-giac-2.js |
| keepDraft | 7397 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7402 | 5 | — | 0110-giac-2.js |
| formStep | 7408 | 14 | — | 0110-giac-2.js |
| formClear | 7422 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7433 | 23 | — | 0110-giac-2.js |
| matrixCells | 7457 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7467 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7480 | 8 | — | 0110-giac-2.js |
| tableIn | 7497 | 18 | — | 0110-giac-2.js |
| splitRow | 7515 | 1 | — | 0110-giac-2.js |
| pasteValue | 7531 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7539 | 10 | — | 0110-giac-2.js |
| pastedValues | 7550 | 7 | — | 0110-giac-2.js |
| pastedCells | 7558 | 8 | — | 0110-giac-2.js |
| pasteText | 7568 | 6 | — | 0110-giac-2.js |
| clipApi | 7577 | 1 | — | 0110-giac-2.js |
| clipShow | 7580 | 4 | — | 0110-giac-2.js |
| clipLook | 7584 | 8 | — | 0110-giac-2.js |
| clipPaste | 7592 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7605 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7674 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7683 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7712 | 27 | — | 0110-giac-2.js |
| parseBlock | 7740 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7754 | 21 | — | 0110-giac-2.js |
| formPaste | 7775 | 28 | — | 0110-giac-2.js |
| splitTop | 7805 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7816 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7859 | 9 | — | 0110-giac-2.js |
| hasX | 7874 | 1 | — | 0110-giac-2.js |
| r6 | 7875 | 1 | — | 0110-giac-2.js |
| eqVars | 7876 | 4 | — | 0110-giac-2.js |
| formGraphable | 7880 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7900 | 12 | — | 0110-giac-2.js |
| around | 7912 | 1 | — | 0110-giac-2.js |
| pairText | 7914 | 1 | — | 0110-giac-2.js |
| formGraph | 7915 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7999 | 11 | — | 0120-giac-3.js |
| plotSystem | 8011 | 15 | — | 0120-giac-3.js |
| matrixRows | 8037 | 15 | — | 0120-giac-3.js |
| graphRoute | 8052 | 39 | — | 0120-giac-3.js |
| graphOf | 8091 | 23 | — | 0120-giac-3.js |
| graphLabel | 8115 | 2 | — | 0120-giac-3.js |
| plottable | 8122 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8131 | 1 | — | 0120-giac-3.js |
| beforeClose | 8133 | 4 | — | 0120-giac-3.js |
| selectBox | 8139 | 17 | — | 0120-giac-3.js |
| firstPart | 8158 | 1 | — | 0120-giac-3.js |
| referenceParts | 8172 | 1 | — | 0120-giac-3.js |
| referenceText | 8173 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8174 | 1 | — | 0120-giac-3.js |
| lineRefs | 8176 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8177 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8204 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8226 | 1 | — | 0120-giac-3.js |
| asValue | 8229 | 1 | — | 0120-giac-3.js |
| refsPut | 8231 | 23 | — | 0120-giac-3.js |
| putAns | 8260 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8271 | 1 | — | 0120-giac-3.js |
| isOwnName | 8282 | 1 | — | 0120-giac-3.js |
| ansApart | 8283 | 1 | — | 0120-giac-3.js |
| ansFixed | 8284 | 12 | — | 0120-giac-3.js |
| ansNot | 8296 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8310 | 1 | — | 0120-giac-3.js |
| hasConstant | 8343 | 4 | — | 0120-giac-3.js |
| rowValue | 8348 | 9 | — | 0120-giac-3.js |
| wrapValue | 8362 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8365 | 7 | — | 0120-giac-3.js |
| roundHowText | 8373 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8379 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8385 | 1 | — | 0120-giac-3.js |
| sureZeros | 8390 | 6 | — | 0120-giac-3.js |
| endsOf | 8397 | 4 | — | 0120-giac-3.js |
| farFrom | 8402 | 8 | — | 0120-giac-3.js |
| halfUlp | 8411 | 1 | — | 0120-giac-3.js |
| keptValue | 8419 | 11 | — | 0120-giac-3.js |
| applyUnc | 8432 | 1 | — | 0120-giac-3.js |
| settlePM | 8437 | 1 | — | 0120-giac-3.js |
| settleUnc | 8442 | 24 | — | 0120-giac-3.js |
| pmRight | 8483 | 1 | — | 0120-giac-3.js |
| lossKind | 8484 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8499 | 1 | — | 0120-giac-3.js |
| lossFound | 8503 | 18 | — | 0120-giac-3.js |
| settleLoss | 8523 | 35 | — | 0120-giac-3.js |
| lossPreview | 8560 | 6 | — | 0120-giac-3.js |
| decParts | 8568 | 1 | — | 0120-giac-3.js |
| sigDigits | 8570 | 1 | — | 0120-giac-3.js |
| roundSig | 8572 | 1 | — | 0120-giac-3.js |
| decAgree | 8574 | 1 | — | 0120-giac-3.js |
| curPrecision | 8576 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8580 | 1 | — | 0120-giac-3.js |
| ansBack | 8596 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8614 | 1 | — | 0120-giac-3.js |
| bigGet | 8620 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8623 | 1 | — | 0120-giac-3.js |
| bigTried | 8624 | 1 | — | 0120-giac-3.js |
| hpGet | 8625 | 1 | — | 0120-giac-3.js |
| selUnc | 8629 | 5 | — | 0120-giac-3.js |
| lineUsable | 8635 | 1 | — | 0120-giac-3.js |
| refApprox | 8637 | 7 | — | 0120-giac-3.js |
| refineRefs | 8648 | 36 | — | 0120-giac-3.js |
| askExact | 8694 | 8 | — | 0120-giac-3.js |
| askValue | 8702 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8718 | 23 | — | 0120-giac-3.js |
| knowSure | 8743 | 26 | — | 0120-giac-3.js |
| sureRefs | 8770 | 6 | — | 0120-giac-3.js |
| lineAgain | 8781 | 1 | — | 0120-giac-3.js |
| ungrouped | 8782 | 1 | — | 0120-giac-3.js |
| bigExact | 8783 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8824 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8836 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8842 | 4 | — | 0120-giac-3.js |
| insertResult | 8847 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8886 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8895 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8897 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8903 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8904 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8912 | 1 | — | 0120-giac-3.js |
| renderHistory | 8920 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8959 | 4 | — | 0120-giac-3.js |
| drawOlder | 8963 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8978 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8982 | 12 | — | 0120-giac-3.js |
| historyItem | 8995 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9058 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9084 | 16 | — | 0120-giac-3.js |
| oneItems | 9107 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9108 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9109 | 11 | — | 0120-giac-3.js |
| oneLines | 9120 | 14 | — | 0120-giac-3.js |
| edgeFade | 9136 | 6 | — | 0120-giac-3.js |
| fadeSel | 9146 | 1 | — | 0120-giac-3.js |
| fadesIn | 9147 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9160 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9172 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9203 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9255 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9256 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9264 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9299 | 1 | — | 0120-giac-3.js |
| historyMenu | 9300 | 93 | — | 0120-giac-3.js |
| functionOfX | 9396 | 8 | — | 0120-giac-3.js |
| outerParens | 9405 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9424 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9483 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9493 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9503 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9516 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9521 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9533 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9535 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9548 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9551 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9571 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9577 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9578 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9585 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9615 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9616 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9620 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9638 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9756 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9804 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9995 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10057 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10092 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10113 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11227 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11241 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11244 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11250 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11251 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11268 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11272 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11273 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11285 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11295 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11357 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11397 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11530 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11572 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11579 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11580 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11592 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11593 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11594 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11595 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11601 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11627 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11641 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11648 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11664 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11733 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11775 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11784 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11793 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11802 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11812 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11828 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11836 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11842 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11858 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11863 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11875 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11876 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11878 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11881 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11887 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11900 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11901 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11903 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11910 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11931 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11942 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11953 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11974 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11984 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11994 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12001 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12009 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12010 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12059 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12063 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12073 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12122 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12140 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12141 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12142 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12143 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12146 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12151 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12158 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12161 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12174 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12176 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12187 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12195 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12223 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12225 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12239 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12255 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12289 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12303 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12310 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12311 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12323 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12328 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12490 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12500 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12518 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12527 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12548 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12554 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12575 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12581 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12591 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12606 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12638 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12643 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12682 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12712 | 4 | — | 0150-a-line-of-the.js |
| layers | 12716 | 17 | — | 0150-a-line-of-the.js |
| panel | 12735 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12780 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12855 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12863 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12880 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12931 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12961 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12988 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12993 | 14 | — | 0160-examples.js |
| runStarter | 13007 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13017 | 1 | — | 0160-examples.js |
| useExample | 13159 | 4 | — | 0160-examples.js |
| openExamples | 13163 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13199 | 8 | — | 0170-catalogs.js |
| readCatalog | 13214 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13280 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13288 | 7 | — | 0170-catalogs.js |
| catName | 13336 | 1 | — | 0170-catalogs.js |
| openCatalog | 13506 | 67 | — | 0170-catalogs.js |
| localName | 13578 | 8 | — | 0170-catalogs.js |
| catalogRow | 13586 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13626 | 6 | — | 0170-catalogs.js |
| argSep | 13634 | 1 | — | 0170-catalogs.js |
| syntaxText | 13635 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13646 | 4 | — | 0170-catalogs.js |
| useItem | 13650 | 5 | — | 0170-catalogs.js |
| unitText | 13693 | 5 | — | 0170-catalogs.js |
| loadSugData | 13698 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13705 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13733 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13749 | 15 | — | 0170-catalogs.js |
| unitsIn | 13766 | 14 | — | 0170-catalogs.js |
| unitNote | 13780 | 1 | — | 0170-catalogs.js |
| conversionChips | 13818 | 13 | — | 0170-catalogs.js |
| nameChips | 13833 | 40 | — | 0170-catalogs.js |
| unitCategory | 13874 | 4 | — | 0170-catalogs.js |
| showSuggest | 13878 | 11 | — | 0170-catalogs.js |
| applySuggest | 13890 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13917 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13959 | 62 | — | 0170-catalogs.js |
| argContext | 14027 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14045 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14082 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14114 | 1 | — | 0180-plot.js |
| topParts | 14116 | 12 | — | 0180-plot.js |
| topEquals | 14129 | 9 | — | 0180-plot.js |
| polarText | 14139 | 1 | — | 0180-plot.js |
| lineItems | 14141 | 28 | — | 0180-plot.js |
| equal2dKey | 14173 | 1 | — | 0180-plot.js |
| equal2dFor | 14174 | 9 | — | 0180-plot.js |
| plotItems | 14183 | 7 | — | 0180-plot.js |
| itemDefines | 14193 | 1 | — | 0180-plot.js |
| boxKind | 14208 | 1 | — | 0180-plot.js |
| tRange | 14210 | 1 | — | 0180-plot.js |
| sampleCurve | 14212 | 28 | — | 0180-plot.js |
| marchCells | 14242 | 48 | — | 0180-plot.js |
| gridAxis | 14290 | 1 | — | 0180-plot.js |
| computeImplicit | 14292 | 50 | — | 0180-plot.js |
| implicitWindow | 14343 | 8 | — | 0180-plot.js |
| shownExpr | 14354 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14366 | 1 | — | 0190-sliders.js |
| fkLetters | 14369 | 4 | — | 0190-sliders.js |
| sliderLetters | 14373 | 10 | — | 0190-sliders.js |
| withSliders | 14384 | 4 | — | 0190-sliders.js |
| sliderOf | 14391 | 9 | — | 0190-sliders.js |
| sliderSet | 14400 | 5 | — | 0190-sliders.js |
| sliderValues | 14405 | 5 | — | 0190-sliders.js |
| sliderShown | 14410 | 1 | — | 0190-sliders.js |
| sliderBox | 14413 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14541 | 22 | — | 0190-sliders.js |
| sliderGif | 14565 | 39 | — | 0190-sliders.js |
| frameWithBand | 14605 | 12 | — | 0190-sliders.js |
| closedCurve | 14619 | 6 | — | 0190-sliders.js |
| selfCrossings | 14631 | 35 | — | 0190-sliders.js |
| crossesItself | 14666 | 40 | — | 0190-sliders.js |
| polarCover | 14715 | 42 | — | 0190-sliders.js |
| overlapShare | 14757 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14797 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14828 | 1 | — | 0190-sliders.js |
| curveValue | 14829 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14850 | 23 | — | 0190-sliders.js |
| computeCurves | 14873 | 12 | — | 0190-sliders.js |
| curvesBox | 14886 | 8 | — | 0190-sliders.js |
| drawCurves | 14894 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14914 | 10 | — | 0190-sliders.js |
| openPlot | 14924 | 213 | — | 0190-sliders.js |
| openPlotWith | 15145 | 30 | — | 0190-sliders.js |
| askEngine | 15180 | 4 | — | 0190-sliders.js |
| askNumber | 15189 | 4 | — | 0190-sliders.js |
| askText | 15195 | 1 | — | 0190-sliders.js |
| withoutC | 15199 | 8 | — | 0190-sliders.js |
| applyPending | 15208 | 45 | — | 0190-sliders.js |
| compute | 15253 | 98 | — | 0190-sliders.js |
| autoView | 15351 | 50 | — | 0190-sliders.js |
| ctlRoom | 15402 | 4 | — | 0190-sliders.js |
| withoutRoom | 15407 | 5 | — | 0190-sliders.js |
| gifRoom | 15413 | 5 | — | 0190-sliders.js |
| niceStep | 15418 | 6 | — | 0190-sliders.js |
| fmt | 15425 | 7 | — | 0190-sliders.js |
| gridValues | 15434 | 8 | — | 0190-sliders.js |
| viewOk | 15443 | 4 | — | 0190-sliders.js |
| draw | 15447 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15558 | 27 | — | 0190-sliders.js |
| shortValue | 15587 | 10 | — | 0190-sliders.js |
| zoom | 15597 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15628 | 134 | — | 0190-sliders.js |
| showPoint | 15762 | 22 | — | 0190-sliders.js |
| setItems | 15785 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15817 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15865 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15866 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15871 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15887 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15891 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15892 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15907 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15936 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15950 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15975 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16037 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16049 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16061 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16075 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16081 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16090 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16116 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16134 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16158 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16170 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16192 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16212 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16235 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16245 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16259 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16287 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16293 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16317 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16337 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16360 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16366 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16373 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16395 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16426 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16432 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16442 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16474 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16494 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16496 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16506 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16524 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16532 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16539 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16556 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16568 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16581 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16583 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16588 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16594 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16595 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16597 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16598 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16605 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16615 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16623 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16675 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16696 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16701 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16709 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16724 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16756 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16825 | 65 | — | 0230-area.js |
| syncAreaBox | 16891 | 8 | — | 0230-area.js |
| setAreaOpen | 16901 | 11 | — | 0230-area.js |
| revToggled | 16914 | 11 | — | 0230-area.js |
| revFailed | 16933 | 6 | — | 0230-area.js |
| revLit | 16939 | 1 | — | 0230-area.js |
| revTo3d | 16940 | 25 | — | 0230-area.js |
| revHint | 16967 | 13 | — | 0230-area.js |
| revReady | 16982 | 7 | — | 0230-area.js |
| buildShapes | 16993 | 27 | — | 0230-area.js |
| buildShapes2d | 17020 | 1 | — | 0230-area.js |
| drawShape2d | 17023 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17035 | 23 | — | 0230-area.js |
| areaG | 17058 | 1 | — | 0230-area.js |
| areaTyped | 17062 | 1 | — | 0230-area.js |
| areaPairChanged | 17063 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17135 | 16 | — | 0230-area.js |
| findCrossings | 17155 | 44 | — | 0230-area.js |
| crossingsOver | 17202 | 12 | — | 0230-area.js |
| short | 17215 | 1 | — | 0230-area.js |
| splitRoots | 17217 | 8 | — | 0230-area.js |
| computeArea | 17228 | 12 | — | 0230-area.js |
| areaNotDrawn | 17241 | 10 | — | 0230-area.js |
| areaKey | 17252 | 4 | — | 0230-area.js |
| showAreaMode | 17256 | 7 | — | 0230-area.js |
| setAreaMode | 17263 | 11 | — | 0230-area.js |
| revealArea | 17275 | 9 | — | 0230-area.js |
| computeAreaOnly | 17285 | 95 | — | 0230-area.js |
| seriesY | 17382 | 11 | — | 0230-area.js |
| drawArea | 17393 | 88 | — | 0230-area.js |
| fmtK | 17482 | 5 | — | 0230-area.js |
| revState | 17488 | 4 | — | 0230-area.js |
| revUndoable | 17492 | 12 | — | 0230-area.js |
| revRestore | 17504 | 7 | — | 0230-area.js |
| revOpen | 17512 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17531 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17532 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17534 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17539 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17551 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17554 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17567 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17582 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17631 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17638 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17645 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17656 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17679 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17700 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17714 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17724 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17728 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17783 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17785 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17931 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17958 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18049 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18195 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18227 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18240 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18256 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18257 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18259 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18271 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18284 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18291 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18295 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18306 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18512 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18529 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18695 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18713 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18716 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18740 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18760 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18767 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18792 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18805 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18871 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18984 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19019 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19032 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19062 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19084 | 1 | — | 0260-volume.js |
| shapeTo3d | 19086 | 7 | — | 0260-volume.js |
| buildVolume3d | 19093 | 146 | — | 0260-volume.js |
| volumeAuto | 19241 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19253 | 7 | — | 0260-volume.js |
| drawSphere | 19262 | 26 | — | 0260-volume.js |
| clearVolume | 19289 | 8 | — | 0260-volume.js |
| setVolumeShade | 19299 | 15 | — | 0260-volume.js |
| solidNow | 19322 | 7 | — | 0260-volume.js |
| showSolidValues | 19329 | 17 | — | 0260-volume.js |
| solidRefresh | 19347 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19352 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19359 | 30 | — | 0260-volume.js |
| volumeSetup | 19390 | 10 | — | 0260-volume.js |
| realRegion | 19410 | 10 | — | 0260-volume.js |
| findRealRegion | 19420 | 58 | — | 0260-volume.js |
| signChanges | 19479 | 9 | — | 0260-volume.js |
| polar | 19488 | 1 | — | 0260-volume.js |
| regionExpr | 19491 | 6 | — | 0260-volume.js |
| regionNumeric | 19499 | 10 | — | 0260-volume.js |
| regionDigits | 19510 | 1 | — | 0260-volume.js |
| regionExact | 19516 | 1 | — | 0260-volume.js |
| regionIntegral | 19519 | 8 | — | 0260-volume.js |
| aboutValue | 19528 | 1 | — | 0260-volume.js |
| computeVolume | 19531 | 32 | — | 0260-volume.js |
| encOffer | 19566 | 9 | — | 0260-volume.js |
| computeSurface | 19577 | 71 | — | 0260-volume.js |
| encD | 19671 | 1 | — | 0260-volume.js |
| encGrid | 19673 | 5 | — | 0260-volume.js |
| encParts | 19679 | 22 | — | 0260-volume.js |
| encEdge | 19703 | 14 | — | 0260-volume.js |
| nearSimples | 19718 | 12 | — | 0260-volume.js |
| nearSimple | 19730 | 1 | — | 0260-volume.js |
| shiftSq | 19732 | 1 | — | 0260-volume.js |
| encValues | 19734 | 1 | — | 0260-volume.js |
| encRound | 19736 | 39 | — | 0260-volume.js |
| encRect | 19777 | 33 | — | 0260-volume.js |
| encSum | 19812 | 28 | — | 0260-volume.js |
| encNumeric | 19842 | 6 | — | 0260-volume.js |
| encText | 19849 | 12 | — | 0260-volume.js |
| encExpr | 19863 | 13 | — | 0260-volume.js |
| encIntegral | 19878 | 20 | — | 0260-volume.js |
| encRegion | 19901 | 34 | — | 0260-volume.js |
| computeEnclosed | 19936 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20026 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20027 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20040 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20052 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20073 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20075 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20175 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20248 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20265 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20265 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20267 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20275 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20290 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20298 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20304 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20339 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20349 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20361 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20445 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20451 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20460 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20539 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20541 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20550 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20575 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20606 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20672 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20692 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20705 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20717 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20781 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20782 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20782 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20783 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20784 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20785 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20786 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20823 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20837 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20838 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20844 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20868 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20877 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20912 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20919 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20922 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20929 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20947 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20954 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20982 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20988 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20989 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21179 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21192 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21242 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21250 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21266 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21300 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21318 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21319 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21326 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21332 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21344 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21349 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21364 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21383 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21404 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21454 | 10 | — | 0290-3d-plot-1.js |
| labText | 21465 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21468 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21469 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21480 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21495 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21500 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21519 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21534 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21563 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21565 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21567 | 1 | — | 0290-3d-plot-1.js |
| digits | 21569 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21579 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21583 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21590 | 29 | — | 0290-3d-plot-1.js |
| digText | 21620 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21629 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21631 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21633 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21637 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21649 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21729 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21738 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21754 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21761 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21934 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21961 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21990 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22011 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22023 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22036 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22049 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22107 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22110 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22139 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22217 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22248 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22289 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22334 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22341 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22347 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22356 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22361 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22367 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22368 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22369 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22373 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22374 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22375 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22383 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22435 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22459 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22516 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22546 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22579 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22603 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22610 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22669 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22676 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22887 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22906 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22949 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22952 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22953 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22955 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22959 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22965 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23080 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23129 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23149 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23284 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23297 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23354 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23475 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23640 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23683 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23884 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23905 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23907 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23918 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23937 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23968 | 1 | — | 0310-3d-plot-3.js |
| pp | 23970 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23973 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23980 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23990 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23997 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24035 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24075 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24083 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24090 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24120 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24122 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24129 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24146 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24160 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24235 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24350 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24420 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24449 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24502 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24527 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24586 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24598 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24850 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24854 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25641 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25654 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25675 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25706 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25926 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25927 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25929 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25938 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25939 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25941 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25944 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25945 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25951 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25962 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25963 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26009 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26023 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26043 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26066 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26090 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26110 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26127 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26132 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26138 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26152 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26153 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26170 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26196 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26210 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26234 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26247 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26274 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26818 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26824 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26828 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26829 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26830 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26836 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26855 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26913 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26917 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26923 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26931 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26944 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27149 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27206 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27209 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27212 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27213 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27214 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27240 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27247 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27259 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27268 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27288 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27311 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27317 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27321 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27340 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27378 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27422 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27456 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27458 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27459 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27465 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27467 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27479 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27492 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27504 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27515 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27534 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27547 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27569 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27576 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27588 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27593 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27638 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27666 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27681 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27729 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27977 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28002 | 14 | — | 0380-user-definitions.js |
| noteNames | 28017 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28036 | 8 | — | 0380-user-definitions.js |
| noArgument | 28045 | 1 | — | 0380-user-definitions.js |
| savedForm | 28047 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28052 | 30 | — | 0380-user-definitions.js |
| renameDef | 28086 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28097 | 5 | — | 0380-user-definitions.js |
| defsNow | 28135 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28141 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28157 | 1 | — | 0380-user-definitions.js |
| openDefs | 28158 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28313 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28321 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28340 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28368 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28378 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28379 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28388 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28399 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28409 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28453 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28474 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28486 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28499 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28512 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28513 | 28 | — | 0400-history-search-selection.js |
| selKey | 28546 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28547 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28571 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28596 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28604 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28633 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28640 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28654 | 15 | — | 0400-history-search-selection.js |
| selMore | 28669 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28742 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28747 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28759 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28760 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28776 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28785 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28815 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28829 | 7 | — | 0410-memory-keys.js |
| showMemory | 28836 | 11 | — | 0410-memory-keys.js |
| memOp | 28853 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28872 | 1 | — | 0410-memory-keys.js |
| memRecall | 28881 | 3 | — | 0410-memory-keys.js |
| memAdd | 28886 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28957 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28967 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28981 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28998 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29003 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29020 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29030 | 5 | — | 0420-what-is-new.js |
| CARDS | 29037 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29046 | 5 | — | 0420-what-is-new.js |
| closeNews | 29053 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29054 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29098 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29121 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29122 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29125 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29136 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29138 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29166 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29172 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29180 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29185 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29194 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29244 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29246 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29262 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29272 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29282 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29290 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29292 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29313 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29335 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29353 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29362 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29379 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29382 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29388 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29397 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29407 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29418 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29443 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29447 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29454 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29475 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29476 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29490 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29496 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29502 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29517 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29621 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29628 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29656 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29662 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29671 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29678 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29685 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29691 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29696 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29701 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29702 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29703 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29712 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29717 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29728 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29735 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29759 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29762 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29779 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29810 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29820 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29825 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29828 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29831 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29835 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29846 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29865 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30087 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30104 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30106 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30114 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30118 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30125 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30134 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30141 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30148 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30171 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30172 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30176 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30188 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30202 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30264 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30297 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30384 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30397 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30434 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30436 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30438 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30441 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30448 | 1 | — | 0440-everyday-calculations.js |
| grown | 30451 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30453 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30532 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30534 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30573 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30580 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30582 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30583 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30589 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30592 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30596 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30596 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30598 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30599 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30600 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30602 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30604 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30617 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30621 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30626 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30685 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30695 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30705 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30803 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30877 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30926 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31003 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31047 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31057 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31117 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31124 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31126 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31146 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31147 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31148 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31150 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31153 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31154 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31200 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31215 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31219 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31225 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31231 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31278 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31294 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31296 | 5 | — | 0460-statistics-1.js |
| statNum | 31302 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31317 | 5 | — | 0460-statistics-1.js |
| statVal | 31326 | 4 | — | 0460-statistics-1.js |
| statPlain | 31338 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31349 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31361 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31373 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31386 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31393 | 4 | — | 0460-statistics-1.js |
| statMedian | 31403 | 1 | — | 0460-statistics-1.js |
| statSum | 31407 | 5 | — | 0460-statistics-1.js |
| statOne | 31413 | 17 | — | 0460-statistics-1.js |
| allSame | 31433 | 1 | — | 0460-statistics-1.js |
| statLine | 31436 | 17 | — | 0460-statistics-1.js |
| statR2 | 31455 | 10 | — | 0460-statistics-1.js |
| statModels | 31466 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31583 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31597 | 1 | — | 0460-statistics-1.js |
| notePut | 31598 | 1 | — | 0460-statistics-1.js |
| noteSum | 31599 | 1 | — | 0460-statistics-1.js |
| cellPut | 31602 | 1 | — | 0460-statistics-1.js |
| cellSum | 31603 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31604 | 21 | — | 0460-statistics-1.js |
| slipKey | 31653 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31655 | 155 | — | 0460-statistics-1.js |
| importDecode | 31827 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31845 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31866 | 7 | — | 0460-statistics-1.js |
| importParse | 31874 | 33 | — | 0460-statistics-1.js |
| importFailText | 31907 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31921 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31936 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32012 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32036 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32042 | 2 | — | 0460-statistics-1.js |
| noteWord | 32046 | 1 | — | 0460-statistics-1.js |
| noteUses | 32048 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32062 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32752 | 9 | — | 0470-statistics-2.js |
| DISTS | 32762 | 7 | — | 0470-statistics-2.js |
| distCheck | 32771 | 7 | — | 0470-statistics-2.js |
| distPdf | 32779 | 14 | — | 0470-statistics-2.js |
| distMoments | 32814 | 7 | — | 0470-statistics-2.js |
| distRange | 32821 | 8 | — | 0470-statistics-2.js |
| distExpr | 32835 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32850 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32870 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32913 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32941 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32957 | 8 | — | 0470-statistics-2.js |
| tickNum | 32965 | 1 | — | 0470-statistics-2.js |
| binStep | 32969 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32980 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32982 | 1 | — | 0470-statistics-2.js |
| statsNow | 32988 | 1 | — | 0470-statistics-2.js |
| statsWith | 32995 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33007 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33030 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33044 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33798 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33804 | 5 | — | 0470-statistics-2.js |
| unitKind | 33822 | 1 | — | 0470-statistics-2.js |
| convUnits | 33825 | 1 | — | 0470-statistics-2.js |
| unitShort | 33827 | 1 | — | 0470-statistics-2.js |
| unitName | 33829 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33831 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33832 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33834 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33836 | 4 | — | 0470-statistics-2.js |
| plainText | 33846 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33848 | 6 | — | 0470-statistics-2.js |
| currencySign | 33855 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33862 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33868 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33870 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33873 | 1 | — | 0470-statistics-2.js |
| unitParts | 33875 | 13 | — | 0470-statistics-2.js |
| unitWords | 33889 | 1 | — | 0470-statistics-2.js |
| unitFind | 33891 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33913 | 33 | — | 0470-statistics-2.js |
| openConverter | 33948 | 5 | — | 0470-statistics-2.js |
| convertPane | 33960 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33967 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34429 | 6 | — | 0480-tools-1.js |
| toolTexts | 34440 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34453 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34462 | 4 | — | 0480-tools-1.js |
| toolMoment | 34471 | 1 | — | 0480-tools-1.js |
| toolCopy | 34472 | 1 | — | 0480-tools-1.js |
| toolKeep | 34473 | 1 | — | 0480-tools-1.js |
| toolMemo | 34475 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34476 | 1 | — | 0480-tools-1.js |
| itApi | 34477 | 8 | — | 0480-tools-1.js |
| loadCAD | 34486 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34492 | 4 | — | 0480-tools-1.js |
| cadApi | 34496 | 12 | — | 0480-tools-1.js |
| openCAD | 34508 | 4 | — | 0480-tools-1.js |
| pickCad | 34514 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34539 | 8 | — | 0480-tools-1.js |
| cadArrived | 34547 | 26 | — | 0480-tools-1.js |
| loadAR | 34574 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34577 | 4 | — | 0480-tools-1.js |
| arApi | 34583 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34590 | 3 | — | 0480-tools-1.js |
| loadTech | 34596 | 4 | — | 0480-tools-1.js |
| jsonOf | 34600 | 1 | — | 0480-tools-1.js |
| techApi | 34601 | 23 | — | 0480-tools-1.js |
| openTech | 34624 | 3 | — | 0480-tools-1.js |
| openToolLine | 34628 | 1 | — | 0480-tools-1.js |
| itKindOf | 34633 | 17 | — | 0480-tools-1.js |
| itWork | 34650 | 4 | — | 0480-tools-1.js |
| itPreview | 34655 | 8 | — | 0480-tools-1.js |
| itCommit | 34664 | 13 | — | 0480-tools-1.js |
| updateItBand | 34680 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34696 | 3 | — | 0480-tools-1.js |
| useTool | 34699 | 11 | — | 0480-tools-1.js |
| toolRow | 34710 | 5 | — | 0480-tools-1.js |
| openTools | 34715 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34783 | 2 | — | 0480-tools-1.js |
| PV | 34786 | 23 | — | 0480-tools-1.js |
| PHYS | 34811 | 146 | — | 0480-tools-1.js |
| typedSig | 34959 | 8 | — | 0480-tools-1.js |
| sigRound | 34971 | 17 | — | 0480-tools-1.js |
| unitShow | 34989 | 1 | — | 0480-tools-1.js |
| supNum | 34990 | 1 | — | 0480-tools-1.js |
| unitDim | 34993 | 8 | — | 0480-tools-1.js |
| closedExpr | 35004 | 1 | — | 0480-tools-1.js |
| physValue | 35005 | 16 | — | 0480-tools-1.js |
| physParse | 35022 | 6 | — | 0480-tools-1.js |
| physAsk | 35041 | 1 | — | 0480-tools-1.js |
| physGate | 35043 | 21 | — | 0480-tools-1.js |
| physSolve | 35064 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35116 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35313 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35314 | 1 | — | 0480-tools-1.js |
| prRng | 35317 | 5 | — | 0480-tools-1.js |
| prGcd | 35322 | 1 | — | 0480-tools-1.js |
| prQ | 35323 | 1 | — | 0480-tools-1.js |
| prQtext | 35324 | 1 | — | 0480-tools-1.js |
| prPoly | 35327 | 9 | — | 0480-tools-1.js |
| prMake | 35337 | 75 | — | 0480-tools-1.js |
| prSteps | 35413 | 1 | — | 0480-tools-1.js |
| prAsk | 35414 | 6 | — | 0480-tools-1.js |
| prAnswer | 35421 | 8 | — | 0480-tools-1.js |
| prParts | 35430 | 7 | — | 0480-tools-1.js |
| prJudge | 35438 | 23 | — | 0480-tools-1.js |
| prHint | 35462 | 11 | — | 0480-tools-1.js |
| prRedo | 35473 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35474 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35475 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35479 | 2 | — | 0480-tools-1.js |
| prIsIT | 35481 | 1 | — | 0480-tools-1.js |
| prSub | 35482 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35483 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35484 | 76 | — | 0480-tools-1.js |
| prAskIT | 35560 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35586 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35598 | 18 | — | 0480-tools-1.js |
| prHintIT | 35617 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35645 | 32 | — | 0480-tools-1.js |
| itGoName | 35793 | 6 | — | 0490-tools-2.js |
| itGo | 35799 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35804 | 23 | — | 0490-tools-2.js |
| openITIndex | 35827 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35841 | 13 | — | 0490-tools-2.js |
| prPrint | 35854 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35864 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35974 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36058 | 1 | — | 0490-tools-2.js |
| cardOf | 36067 | 1 | — | 0490-tools-2.js |
| levelName | 36068 | 1 | — | 0490-tools-2.js |
| openLearn | 36069 | 31 | — | 0490-tools-2.js |
| cardGraph | 36101 | 37 | — | 0490-tools-2.js |
| cardExample | 36142 | 18 | — | 0490-tools-2.js |
| cardSection | 36160 | 1 | — | 0490-tools-2.js |
| symLearned | 36177 | 1 | — | 0490-tools-2.js |
| symDictInto | 36178 | 25 | — | 0490-tools-2.js |
| symExample | 36207 | 7 | — | 0490-tools-2.js |
| symSlider | 36215 | 28 | — | 0490-tools-2.js |
| openSymCard | 36244 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36271 | 33 | — | 0490-tools-2.js |
| openCard | 36305 | 34 | — | 0490-tools-2.js |
| autoArgs | 36340 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36341 | 27 | — | 0490-tools-2.js |
| keyWhere | 36372 | 8 | — | 0490-tools-2.js |
| howShown | 36380 | 1 | — | 0490-tools-2.js |
| howGo | 36381 | 1 | — | 0490-tools-2.js |
| howRow | 36382 | 9 | — | 0490-tools-2.js |
| cardForLine | 36392 | 24 | — | 0490-tools-2.js |
| cardKeys | 36417 | 1 | — | 0490-tools-2.js |
| cardHow | 36422 | 7 | — | 0490-tools-2.js |
| lsE | 36430 | 1 | — | 0490-tools-2.js |
| lsS | 36431 | 1 | — | 0490-tools-2.js |
| ownText | 36433 | 1 | — | 0490-tools-2.js |
| lessonFill | 36444 | 10 | — | 0490-tools-2.js |
| prHow | 36456 | 1 | — | 0490-tools-2.js |
| unitSheet | 36459 | 10 | — | 0490-tools-2.js |
| newestLine | 36472 | 1 | — | 0490-tools-2.js |
| openToolId | 36473 | 1 | — | 0490-tools-2.js |
| open3dTry | 36474 | 7 | — | 0490-tools-2.js |
| needLine | 36481 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36482 | 36 | — | 0490-tools-2.js |
| openAppCard | 36518 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36537 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36542 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36550 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36562 | 8 | — | 0500-lists.js |
| openLists | 36570 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36594 | 2 | — | 0510-result-actions.js |
| copyActs | 36596 | 1 | — | 0510-result-actions.js |
| valueSheet | 36597 | 6 | — | 0510-result-actions.js |
| resultSheet | 36611 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36624 | 7 | — | 0510-result-actions.js |
| keepResult | 36639 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36649 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36825 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37033 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37075 | 1 | — | 0520-settings.js |
| updateChips | 37076 | 12 | — | 0520-settings.js |
| fitBar | 37096 | 6 | — | 0520-settings.js |
| fitEntry | 37121 | 28 | — | 0520-settings.js |
| fieldInSight | 37151 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37161 | 10 | — | 0520-settings.js |
| precisionOther | 37172 | 6 | — | 0520-settings.js |
| cycle | 37178 | 7 | — | 0520-settings.js |
| quickNow | 37189 | 1 | — | 0520-settings.js |
| quickSheet | 37190 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37212 | 6 | — | 0520-settings.js |
| saveSettings | 37223 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37241 | 5 | — | 0530-about.js |
| shareApp | 37247 | 6 | — | 0530-about.js |
| sendFeedback | 37255 | 9 | — | 0530-about.js |
| openAbout | 37264 | 53 | — | 0530-about.js |
| loadLicenses | 37318 | 10 | — | 0530-about.js |
| openLicenses | 37328 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37357 | 1 | — | 0540-pro.js |
| proPrompt | 37363 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37400 | 5 | — | 0540-pro.js |
| openTerms | 37408 | 1 | — | 0540-pro.js |
| cautionLine | 37414 | 4 | — | 0540-pro.js |
| joinSentences | 37419 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37424 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37436 | 1 | — | 0540-pro.js |
| PRO_LINE | 37438 | 24 | — | 0540-pro.js |
| PRO_INFO | 37463 | 32 | — | 0540-pro.js |
| proFeatures | 37499 | 7 | — | 0540-pro.js |
| proIco | 37529 | 6 | — | 0540-pro.js |
| freeFeatures | 37536 | 6 | — | 0540-pro.js |
| openPro | 37542 | 7 | — | 0540-pro.js |
| proStrip | 37553 | 18 | — | 0540-pro.js |
| fillPro | 37571 | 78 | — | 0540-pro.js |
| buyPro | 37649 | 4 | — | 0540-pro.js |
| restorePro | 37653 | 5 | — | 0540-pro.js |
| proChanged | 37659 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37675 | 30 | — | 0550-export.js |
| plainNumber | 37710 | 4 | — | 0550-export.js |
| clearHistImport | 37722 | 4 | histImport | 0550-export.js |
| importHistory | 37726 | 6 | histImport | 0550-export.js |
| csvContext | 37747 | 6 | — | 0550-export.js |
| readContext | 37753 | 13 | — | 0550-export.js |
| mapSnapshot | 37766 | 1 | — | 0550-export.js |
| fitFormOk | 37771 | 1 | — | 0550-export.js |
| histArith | 37772 | 1 | — | 0550-export.js |
| histValueOk | 37773 | 1 | — | 0550-export.js |
| saysExact | 37776 | 1 | — | 0550-export.js |
| keptValueOk | 37777 | 1 | — | 0550-export.js |
| histDec | 37785 | 1 | — | 0550-export.js |
| histKindCell | 37793 | 1 | — | 0550-export.js |
| histValueCell | 37801 | 1 | — | 0550-export.js |
| histSolFits | 37804 | 9 | — | 0550-export.js |
| histValueFits | 37816 | 21 | — | 0550-export.js |
| histToolFromFile | 37841 | 15 | — | 0550-export.js |
| exprForm | 37860 | 1 | — | 0550-export.js |
| histKeyExpr | 37861 | 1 | — | 0550-export.js |
| histFromComma | 37863 | 7 | — | 0550-export.js |
| histFromFile | 37874 | 6 | — | 0550-export.js |
| histExprFromFile | 37883 | 4 | — | 0550-export.js |
| histMinute | 37889 | 1 | — | 0550-export.js |
| histFileSame | 37902 | 23 | — | 0550-export.js |
| histAnswerKey | 37928 | 6 | — | 0550-export.js |
| histSameLine | 37937 | 2 | — | 0550-export.js |
| renumberRead | 37943 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37958 | 6 | — | 0550-export.js |
| parseHistoryFile | 37965 | 98 | — | 0550-export.js |
| histCsvKey | 38088 | 1 | — | 0550-export.js |
| readHistoryFile | 38097 | 85 | histPinned | 0550-export.js |
| historyFileText | 38186 | 1 | — | 0550-export.js |
| exportHistory | 38189 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38213 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38218 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38226 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38236 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38242 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38251 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38269 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38299 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38322 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38334 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38345 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38383 | 7 | — | 0570-back-pause.js |
| resetKeys | 38394 | 5 | — | 0570-back-pause.js |
| resetSheet | 38399 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38424 | 12 | — | 0570-back-pause.js |
| undoReady | 38438 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38442 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38444 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38447 | 7 | — | 0570-back-pause.js |
| resetAll | 38454 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38484 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38493 | 23 | — | 0570-back-pause.js |
| defsOf | 38516 | 1 | — | 0570-back-pause.js |
| namesGone | 38518 | 10 | — | 0570-back-pause.js |
| putBackLater | 38531 | 7 | — | 0570-back-pause.js |
| lostSheet | 38540 | 10 | — | 0570-back-pause.js |
| resetUndo | 38550 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38611 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38620 | 4 | — | 0570-back-pause.js |
| plainObj | 38624 | 1 | — | 0570-back-pause.js |
| keptInner | 38626 | 1 | — | 0570-back-pause.js |
| nameOk | 38628 | 1 | — | 0570-back-pause.js |
| textOk | 38629 | 1 | — | 0570-back-pause.js |
| defVarOk | 38630 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38631 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38634 | 2 | — | 0570-back-pause.js |
| backupValue | 38637 | 57 | — | 0570-back-pause.js |
| backupCheck | 38697 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38746 | 4 | — | 0570-back-pause.js |
| utf8Size | 38771 | 10 | — | 0570-back-pause.js |
| megabytes | 38781 | 1 | — | 0570-back-pause.js |
| groupedInt | 38782 | 1 | — | 0570-back-pause.js |
| backupOver | 38784 | 35 | — | 0570-back-pause.js |
| backupData | 38820 | 24 | — | 0570-back-pause.js |
| backupExport | 38844 | 31 | — | 0570-back-pause.js |
| backupSaved | 38876 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38890 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38908 | 13 | — | 0570-back-pause.js |
| backupArrived | 38922 | 7 | — | 0570-back-pause.js |
| backupSheet | 38930 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38960 | 1 | — | 0570-back-pause.js |
| defineEach | 38962 | 13 | — | 0570-back-pause.js |
| backupApply | 38975 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39026 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39027 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39060 | 3 | — | 0580-boot.js |
| activeSkin | 39063 | 1 | — | 0580-boot.js |
| skinFace | 39065 | 6 | — | 0580-boot.js |
| openSettingAt | 39072 | 8 | — | 0580-boot.js |
| openThemes | 39081 | 5 | — | 0580-boot.js |
| closeSkinTip | 39091 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39092 | 21 | skinTip | 0580-boot.js |
| tellBars | 39116 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39126 | 7 | — | 0580-boot.js |
| addKeyHint | 39134 | 4 | — | 0580-boot.js |
| syncKeyHints | 39138 | 6 | — | 0580-boot.js |
| fitKeyHints | 39146 | 13 | — | 0580-boot.js |
| applyTheme | 39160 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39191 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39216 | 19 | — | 0580-boot.js |
| chooseLanguage | 39238 | 5 | — | 0580-boot.js |
| langAutoLabel | 39244 | 5 | — | 0580-boot.js |
| langAutoNote | 39249 | 1 | — | 0580-boot.js |
| setLanguage | 39250 | 25 | — | 0580-boot.js |
| laterScript | 39303 | 19 | — | 0580-boot.js |
| holdTaps | 39323 | 14 | — | 0580-boot.js |
| readKatex | 39338 | 13 | — | 0580-boot.js |
| afterStart | 39352 | 1 | — | 0580-boot.js |
| boot | 39353 | 33 | — | 0580-boot.js |
| startEngine | 39386 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39431 | 8 | — | 0580-boot.js |

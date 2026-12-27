# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,173、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24711 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32837 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31874 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26131 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5733 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33747 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24455 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27585 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29684 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14780 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36601 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18157 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26800 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23540 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9703 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20846 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34893 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22533 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21618 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18380 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12218 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23332 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31470 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28014 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18944 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34589 | 146 | tools | 0480-tools-1.js |
| revShells | 17636 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17900 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5038 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15484 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12388 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11445 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28195 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8818 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28308 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31746 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13530 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38794 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5662 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5662 | 3 | 2 | commit, commitWork |
| skinTip | 38859 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5662 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12877 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13530 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37492 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38102 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29106 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37006 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5662 | 2 | 1 | commitWork |
| flashTimer | 6026 | 2 | 1 | flashRecorded |
| iRad | 15895 | 2 | 1 | computeCurveSolid |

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
| typedAgain | 4010 | 5 | — | 0090-elements-2.js |
| copyResultText | 4015 | 5 | — | 0090-elements-2.js |
| latexOf | 4023 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4057 | 20 | — | 0090-elements-2.js |
| ungroupText | 4079 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4085 | 4 | — | 0090-elements-2.js |
| resultText | 4089 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4100 | 40 | — | 0090-elements-2.js |
| supText | 4153 | 1 | — | 0090-elements-2.js |
| topApprox | 4155 | 13 | — | 0090-elements-2.js |
| answerWords | 4171 | 6 | — | 0090-elements-2.js |
| resultLines | 4178 | 7 | — | 0090-elements-2.js |
| hasUnits | 4186 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4192 | 7 | — | 0090-elements-2.js |
| numberNodes | 4202 | 41 | — | 0090-elements-2.js |
| plainInto | 4244 | 14 | — | 0090-elements-2.js |
| groupText | 4264 | 14 | — | 0090-elements-2.js |
| mathWords | 4282 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4346 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4377 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4414 | 7 | — | 0090-elements-2.js |
| showResult | 4421 | 20 | — | 0090-elements-2.js |
| showReply | 4441 | 1 | — | 0090-elements-2.js |
| fitLines | 4444 | 34 | — | 0090-elements-2.js |
| isMathWord | 4481 | 1 | — | 0090-elements-2.js |
| mathResult | 4484 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4695 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4696 | 6 | — | 0090-elements-2.js |
| argName | 4782 | 8 | — | 0090-elements-2.js |
| argNames | 4790 | 1 | — | 0090-elements-2.js |
| kindText | 4791 | 7 | — | 0090-elements-2.js |
| localMessage | 4800 | 16 | — | 0090-elements-2.js |
| sayable | 4824 | 1 | — | 0090-elements-2.js |
| POLE | 4825 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4826 | 1 | — | 0090-elements-2.js |
| typedCall | 4828 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4832 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4843 | 1 | — | 0100-giac-1.js |
| casKind | 4847 | 4 | — | 0100-giac-1.js |
| lateReply | 4851 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4853 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4866 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4867 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4877 | 7 | — | 0100-giac-1.js |
| casHint | 4885 | 13 | — | 0100-giac-1.js |
| casLoad | 4901 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4905 | 9 | — | 0100-giac-1.js |
| casFailText | 4916 | 1 | — | 0100-giac-1.js |
| casPlain | 4923 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4924 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4929 | 6 | — | 0100-giac-1.js |
| casChecks | 4938 | 1 | — | 0100-giac-1.js |
| casSame | 4939 | 1 | — | 0100-giac-1.js |
| casClose | 4939 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4940 | 1 | — | 0100-giac-1.js |
| casCheck | 4940 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4947 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4977 | 21 | — | 0100-giac-1.js |
| casAngled | 5003 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5009 | 16 | — | 0100-giac-1.js |
| casSigned | 5028 | 9 | — | 0100-giac-1.js |
| casTry | 5038 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5186 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5209 | 69 | — | 0100-giac-1.js |
| whyNone | 5279 | 6 | — | 0100-giac-1.js |
| topArgs | 5286 | 10 | — | 0100-giac-1.js |
| orderNote | 5298 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5301 | 1 | — | 0100-giac-1.js |
| engineForm | 5302 | 1 | — | 0100-giac-1.js |
| exactAgain | 5313 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5324 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5362 | 15 | — | 0100-giac-1.js |
| quantityName | 5377 | 1 | — | 0100-giac-1.js |
| dimText | 5379 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5391 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5401 | 11 | — | 0100-giac-1.js |
| targetOf | 5413 | 19 | — | 0100-giac-1.js |
| dimSum | 5433 | 1 | — | 0100-giac-1.js |
| powersOf | 5434 | 1 | — | 0100-giac-1.js |
| sourceOf | 5436 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5455 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5456 | 1 | — | 0100-giac-1.js |
| otherKind | 5457 | 1 | — | 0100-giac-1.js |
| nearKind | 5460 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5512 | 25 | — | 0100-giac-1.js |
| showPreview | 5545 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5557 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5558 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5559 | 39 | — | 0100-giac-1.js |
| inchHint | 5601 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5615 | 1 | — | 0100-giac-1.js |
| symbolNote | 5618 | 21 | — | 0100-giac-1.js |
| inNote | 5640 | 4 | — | 0100-giac-1.js |
| inchNote | 5644 | 10 | — | 0100-giac-1.js |
| cutMessage | 5655 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5677 | 1 | — | 0100-giac-1.js |
| fieldStep | 5678 | 1 | — | 0100-giac-1.js |
| later | 5679 | 1 | — | 0100-giac-1.js |
| waits | 5680 | 1 | — | 0100-giac-1.js |
| commit | 5701 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5720 | 7 | — | 0100-giac-1.js |
| exactCame | 5730 | 3 | — | 0100-giac-1.js |
| commitWork | 5733 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6018 | 1 | — | 0100-giac-1.js |
| keptStale | 6019 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6023 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6027 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6037 | 12 | — | 0100-giac-1.js |
| keepLine | 6049 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6090 | 20 | — | 0100-giac-1.js |
| releaseKept | 6112 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6144 | 1 | — | 0100-giac-1.js |
| keptCut | 6151 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6202 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6227 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6260 | 16 | — | 0100-giac-1.js |
| definitionKept | 6278 | 23 | — | 0100-giac-1.js |
| definitionMade | 6301 | 11 | — | 0100-giac-1.js |
| setInput | 6312 | 12 | — | 0100-giac-1.js |
| hasAns | 6330 | 1 | — | 0110-giac-2.js |
| ansResolved | 6331 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6352 | 7 | — | 0110-giac-2.js |
| announce | 6384 | 7 | — | 0110-giac-2.js |
| formBoxes | 6417 | 1 | — | 0110-giac-2.js |
| cfRow | 6419 | 1 | — | 0110-giac-2.js |
| cfCol | 6420 | 1 | — | 0110-giac-2.js |
| cfOp | 6421 | 1 | — | 0110-giac-2.js |
| cfBig | 6422 | 1 | — | 0110-giac-2.js |
| cfT | 6423 | 1 | — | 0110-giac-2.js |
| cfLbl | 6424 | 1 | — | 0110-giac-2.js |
| textWidth | 6524 | 1 | — | 0110-giac-2.js |
| cfTeX | 6526 | 1 | — | 0110-giac-2.js |
| renderTeX | 6527 | 4 | — | 0110-giac-2.js |
| scanBox | 6535 | 11 | — | 0110-giac-2.js |
| boxText | 6547 | 5 | — | 0110-giac-2.js |
| asUnknown | 6555 | 5 | — | 0110-giac-2.js |
| formUnknown | 6563 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6565 | 9 | — | 0110-giac-2.js |
| formVar | 6575 | 5 | — | 0110-giac-2.js |
| formValue | 6580 | 10 | — | 0110-giac-2.js |
| eqNames | 6591 | 4 | — | 0110-giac-2.js |
| countEq | 6595 | 1 | — | 0110-giac-2.js |
| formProblems | 6597 | 36 | — | 0110-giac-2.js |
| formMissing | 6634 | 9 | — | 0110-giac-2.js |
| openForm | 6644 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6767 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6829 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6853 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6903 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6907 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6942 | 7 | — | 0110-giac-2.js |
| showCellPos | 6949 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6954 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6983 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6993 | 1 | — | 0110-giac-2.js |
| buildEquations | 6994 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7028 | 2 | — | 0110-giac-2.js |
| removeEquation | 7030 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7041 | 6 | — | 0110-giac-2.js |
| eqSide | 7048 | 5 | — | 0110-giac-2.js |
| solveExpr | 7053 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7067 | 4 | — | 0110-giac-2.js |
| closeForm | 7071 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7083 | 4 | — | 0110-giac-2.js |
| focusBox | 7090 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7099 | 11 | — | 0110-giac-2.js |
| formEnter | 7113 | 17 | — | 0110-giac-2.js |
| formChanged | 7130 | 68 | — | 0110-giac-2.js |
| revealResult | 7202 | 14 | — | 0110-giac-2.js |
| formInsert | 7217 | 17 | — | 0110-giac-2.js |
| formCalculate | 7234 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7267 | 8 | — | 0110-giac-2.js |
| formRestore | 7275 | 8 | — | 0110-giac-2.js |
| formRemember | 7284 | 19 | — | 0110-giac-2.js |
| keepDraft | 7306 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7311 | 5 | — | 0110-giac-2.js |
| formStep | 7317 | 14 | — | 0110-giac-2.js |
| formClear | 7331 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7342 | 23 | — | 0110-giac-2.js |
| matrixCells | 7366 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7376 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7389 | 8 | — | 0110-giac-2.js |
| tableIn | 7406 | 18 | — | 0110-giac-2.js |
| splitRow | 7424 | 1 | — | 0110-giac-2.js |
| pasteValue | 7440 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7448 | 10 | — | 0110-giac-2.js |
| pastedValues | 7459 | 7 | — | 0110-giac-2.js |
| pastedCells | 7467 | 8 | — | 0110-giac-2.js |
| pasteText | 7477 | 6 | — | 0110-giac-2.js |
| clipApi | 7486 | 1 | — | 0110-giac-2.js |
| clipShow | 7489 | 4 | — | 0110-giac-2.js |
| clipLook | 7493 | 8 | — | 0110-giac-2.js |
| clipPaste | 7501 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7514 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7583 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7592 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7621 | 27 | — | 0110-giac-2.js |
| parseBlock | 7649 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7663 | 21 | — | 0110-giac-2.js |
| formPaste | 7684 | 28 | — | 0110-giac-2.js |
| splitTop | 7714 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7725 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7768 | 9 | — | 0110-giac-2.js |
| hasX | 7783 | 1 | — | 0110-giac-2.js |
| r6 | 7784 | 1 | — | 0110-giac-2.js |
| eqVars | 7785 | 4 | — | 0110-giac-2.js |
| formGraphable | 7789 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7809 | 12 | — | 0110-giac-2.js |
| around | 7821 | 1 | — | 0110-giac-2.js |
| pairText | 7822 | 1 | — | 0110-giac-2.js |
| formGraph | 7823 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7907 | 11 | — | 0120-giac-3.js |
| plotSystem | 7919 | 15 | — | 0120-giac-3.js |
| matrixRows | 7945 | 15 | — | 0120-giac-3.js |
| graphRoute | 7960 | 39 | — | 0120-giac-3.js |
| graphOf | 7999 | 23 | — | 0120-giac-3.js |
| graphLabel | 8023 | 2 | — | 0120-giac-3.js |
| plottable | 8030 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8039 | 1 | — | 0120-giac-3.js |
| beforeClose | 8041 | 4 | — | 0120-giac-3.js |
| selectBox | 8047 | 17 | — | 0120-giac-3.js |
| firstPart | 8066 | 1 | — | 0120-giac-3.js |
| referenceParts | 8080 | 1 | — | 0120-giac-3.js |
| referenceText | 8081 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8082 | 1 | — | 0120-giac-3.js |
| lineRefs | 8084 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8085 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8112 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8134 | 1 | — | 0120-giac-3.js |
| asValue | 8137 | 1 | — | 0120-giac-3.js |
| refsPut | 8139 | 23 | — | 0120-giac-3.js |
| putAns | 8168 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8179 | 1 | — | 0120-giac-3.js |
| isOwnName | 8190 | 1 | — | 0120-giac-3.js |
| ansApart | 8191 | 1 | — | 0120-giac-3.js |
| ansFixed | 8192 | 12 | — | 0120-giac-3.js |
| ansNot | 8204 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8218 | 1 | — | 0120-giac-3.js |
| hasConstant | 8251 | 4 | — | 0120-giac-3.js |
| rowValue | 8256 | 9 | — | 0120-giac-3.js |
| insertText | 8269 | 1 | — | 0120-giac-3.js |
| wrapValue | 8270 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8273 | 7 | — | 0120-giac-3.js |
| roundHowText | 8281 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8287 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8293 | 1 | — | 0120-giac-3.js |
| sureZeros | 8298 | 5 | — | 0120-giac-3.js |
| farFrom | 8304 | 8 | — | 0120-giac-3.js |
| halfUlp | 8313 | 1 | — | 0120-giac-3.js |
| keptValue | 8321 | 11 | — | 0120-giac-3.js |
| applyUnc | 8334 | 1 | — | 0120-giac-3.js |
| settlePM | 8339 | 1 | — | 0120-giac-3.js |
| settleUnc | 8344 | 23 | — | 0120-giac-3.js |
| pmRight | 8384 | 1 | — | 0120-giac-3.js |
| lossKind | 8385 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8400 | 1 | — | 0120-giac-3.js |
| lossFound | 8404 | 18 | — | 0120-giac-3.js |
| settleLoss | 8424 | 35 | — | 0120-giac-3.js |
| lossPreview | 8461 | 6 | — | 0120-giac-3.js |
| decParts | 8469 | 1 | — | 0120-giac-3.js |
| sigDigits | 8471 | 1 | — | 0120-giac-3.js |
| roundSig | 8473 | 1 | — | 0120-giac-3.js |
| decAgree | 8475 | 1 | — | 0120-giac-3.js |
| curPrecision | 8477 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8481 | 1 | — | 0120-giac-3.js |
| ansBack | 8497 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8515 | 1 | — | 0120-giac-3.js |
| bigGet | 8521 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8524 | 1 | — | 0120-giac-3.js |
| bigTried | 8525 | 1 | — | 0120-giac-3.js |
| hpGet | 8526 | 1 | — | 0120-giac-3.js |
| selUnc | 8530 | 5 | — | 0120-giac-3.js |
| lineUsable | 8536 | 1 | — | 0120-giac-3.js |
| refApprox | 8538 | 7 | — | 0120-giac-3.js |
| refineRefs | 8549 | 36 | — | 0120-giac-3.js |
| askExact | 8595 | 8 | — | 0120-giac-3.js |
| askValue | 8603 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8617 | 23 | — | 0120-giac-3.js |
| knowSure | 8642 | 26 | — | 0120-giac-3.js |
| sureRefs | 8669 | 6 | — | 0120-giac-3.js |
| lineAgain | 8680 | 1 | — | 0120-giac-3.js |
| ungrouped | 8681 | 1 | — | 0120-giac-3.js |
| bigExact | 8682 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8723 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8735 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8741 | 4 | — | 0120-giac-3.js |
| insertResult | 8746 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8785 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8794 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8796 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8802 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8803 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8811 | 1 | — | 0120-giac-3.js |
| renderHistory | 8819 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8858 | 4 | — | 0120-giac-3.js |
| drawOlder | 8862 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8877 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8881 | 12 | — | 0120-giac-3.js |
| historyItem | 8894 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8957 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8983 | 16 | — | 0120-giac-3.js |
| oneItems | 9006 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9007 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9008 | 11 | — | 0120-giac-3.js |
| oneLines | 9019 | 14 | — | 0120-giac-3.js |
| edgeFade | 9035 | 6 | — | 0120-giac-3.js |
| fadeSel | 9045 | 1 | — | 0120-giac-3.js |
| fadesIn | 9046 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9059 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9071 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9102 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9154 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9155 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9163 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9198 | 1 | — | 0120-giac-3.js |
| historyMenu | 9199 | 93 | — | 0120-giac-3.js |
| functionOfX | 9295 | 8 | — | 0120-giac-3.js |
| outerParens | 9304 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9323 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9382 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9392 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9402 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9415 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9420 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9432 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9434 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9447 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9450 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9470 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9476 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9477 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9484 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9514 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9515 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9519 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9537 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9655 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9703 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9894 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9956 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9991 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10012 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11126 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11140 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11143 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11150 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11172 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11184 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11194 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11256 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11296 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11429 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11471 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11478 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11479 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11491 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11492 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11493 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11494 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11500 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11526 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11540 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11547 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11563 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11632 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11674 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11683 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11692 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11701 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11711 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11727 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11735 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11741 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11757 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11762 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11774 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11775 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11777 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11780 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11786 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11799 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11800 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11802 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11809 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11827 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11838 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11843 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11864 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11874 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11884 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11891 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11899 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11900 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11949 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11953 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11963 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12012 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12030 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12031 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12032 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12033 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12036 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12041 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12048 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12051 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12064 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12066 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12077 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12085 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12113 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12115 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12129 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12145 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12179 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12193 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12200 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12201 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12213 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12218 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12380 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12390 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12408 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12417 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12438 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12444 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12465 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12471 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12481 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12496 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12528 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12533 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12572 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12602 | 4 | — | 0150-a-line-of-the.js |
| layers | 12606 | 17 | — | 0150-a-line-of-the.js |
| panel | 12625 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12670 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12745 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12753 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12770 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12821 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12851 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12878 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12883 | 14 | — | 0160-examples.js |
| runStarter | 12897 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12907 | 1 | — | 0160-examples.js |
| useExample | 13049 | 4 | — | 0160-examples.js |
| openExamples | 13053 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13089 | 8 | — | 0170-catalogs.js |
| readCatalog | 13097 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13151 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13159 | 7 | — | 0170-catalogs.js |
| catName | 13207 | 1 | — | 0170-catalogs.js |
| openCatalog | 13369 | 68 | — | 0170-catalogs.js |
| localName | 13442 | 8 | — | 0170-catalogs.js |
| catalogRow | 13450 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13490 | 6 | — | 0170-catalogs.js |
| argSep | 13498 | 1 | — | 0170-catalogs.js |
| syntaxText | 13499 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13510 | 4 | — | 0170-catalogs.js |
| useItem | 13514 | 5 | — | 0170-catalogs.js |
| unitText | 13557 | 5 | — | 0170-catalogs.js |
| loadSugData | 13562 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13569 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13597 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13613 | 15 | — | 0170-catalogs.js |
| unitsIn | 13630 | 14 | — | 0170-catalogs.js |
| unitNote | 13644 | 1 | — | 0170-catalogs.js |
| conversionChips | 13674 | 13 | — | 0170-catalogs.js |
| nameChips | 13689 | 40 | — | 0170-catalogs.js |
| unitCategory | 13730 | 4 | — | 0170-catalogs.js |
| showSuggest | 13734 | 11 | — | 0170-catalogs.js |
| applySuggest | 13746 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13773 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13815 | 62 | — | 0170-catalogs.js |
| argContext | 13883 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13901 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13938 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13970 | 1 | — | 0180-plot.js |
| topParts | 13972 | 12 | — | 0180-plot.js |
| topEquals | 13985 | 9 | — | 0180-plot.js |
| polarText | 13995 | 1 | — | 0180-plot.js |
| lineItems | 13997 | 28 | — | 0180-plot.js |
| equal2dKey | 14029 | 1 | — | 0180-plot.js |
| equal2dFor | 14030 | 9 | — | 0180-plot.js |
| plotItems | 14039 | 7 | — | 0180-plot.js |
| itemDefines | 14049 | 1 | — | 0180-plot.js |
| boxKind | 14064 | 1 | — | 0180-plot.js |
| tRange | 14066 | 1 | — | 0180-plot.js |
| sampleCurve | 14068 | 28 | — | 0180-plot.js |
| marchCells | 14098 | 48 | — | 0180-plot.js |
| gridAxis | 14146 | 1 | — | 0180-plot.js |
| computeImplicit | 14148 | 50 | — | 0180-plot.js |
| implicitWindow | 14199 | 8 | — | 0180-plot.js |
| shownExpr | 14210 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14222 | 1 | — | 0190-sliders.js |
| fkLetters | 14225 | 4 | — | 0190-sliders.js |
| sliderLetters | 14229 | 10 | — | 0190-sliders.js |
| withSliders | 14240 | 4 | — | 0190-sliders.js |
| sliderOf | 14247 | 9 | — | 0190-sliders.js |
| sliderSet | 14256 | 5 | — | 0190-sliders.js |
| sliderValues | 14261 | 5 | — | 0190-sliders.js |
| sliderShown | 14266 | 1 | — | 0190-sliders.js |
| sliderBox | 14269 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14397 | 22 | — | 0190-sliders.js |
| sliderGif | 14421 | 39 | — | 0190-sliders.js |
| frameWithBand | 14461 | 12 | — | 0190-sliders.js |
| closedCurve | 14475 | 6 | — | 0190-sliders.js |
| selfCrossings | 14487 | 35 | — | 0190-sliders.js |
| crossesItself | 14522 | 40 | — | 0190-sliders.js |
| polarCover | 14571 | 42 | — | 0190-sliders.js |
| overlapShare | 14613 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14653 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14684 | 1 | — | 0190-sliders.js |
| curveValue | 14685 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14706 | 23 | — | 0190-sliders.js |
| computeCurves | 14729 | 12 | — | 0190-sliders.js |
| curvesBox | 14742 | 8 | — | 0190-sliders.js |
| drawCurves | 14750 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14770 | 10 | — | 0190-sliders.js |
| openPlot | 14780 | 213 | — | 0190-sliders.js |
| openPlotWith | 15001 | 30 | — | 0190-sliders.js |
| askEngine | 15036 | 4 | — | 0190-sliders.js |
| askNumber | 15045 | 4 | — | 0190-sliders.js |
| askText | 15051 | 1 | — | 0190-sliders.js |
| withoutC | 15055 | 8 | — | 0190-sliders.js |
| applyPending | 15064 | 45 | — | 0190-sliders.js |
| compute | 15109 | 98 | — | 0190-sliders.js |
| autoView | 15207 | 50 | — | 0190-sliders.js |
| ctlRoom | 15258 | 4 | — | 0190-sliders.js |
| withoutRoom | 15263 | 5 | — | 0190-sliders.js |
| gifRoom | 15269 | 5 | — | 0190-sliders.js |
| niceStep | 15274 | 6 | — | 0190-sliders.js |
| fmt | 15281 | 7 | — | 0190-sliders.js |
| gridValues | 15290 | 8 | — | 0190-sliders.js |
| viewOk | 15299 | 4 | — | 0190-sliders.js |
| draw | 15303 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15414 | 27 | — | 0190-sliders.js |
| shortValue | 15443 | 10 | — | 0190-sliders.js |
| zoom | 15453 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15484 | 134 | — | 0190-sliders.js |
| showPoint | 15618 | 22 | — | 0190-sliders.js |
| setItems | 15641 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15673 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15721 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15722 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15727 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15743 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15747 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15748 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15763 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15792 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15806 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15831 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15905 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15917 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15931 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15937 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15946 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15972 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15990 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16014 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16026 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16035 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16048 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16068 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16091 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16099 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16101 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16115 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16143 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16149 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16172 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16174 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16194 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16217 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16223 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16230 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16252 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16283 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16289 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16299 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16331 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16351 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16353 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16363 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16381 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16389 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16396 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16413 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16425 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16438 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16440 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16445 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16451 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16452 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16454 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16455 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16462 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16472 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16480 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16532 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16537 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16545 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16560 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16592 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16661 | 65 | — | 0230-area.js |
| syncAreaBox | 16727 | 8 | — | 0230-area.js |
| setAreaOpen | 16737 | 11 | — | 0230-area.js |
| revToggled | 16750 | 11 | — | 0230-area.js |
| revFailed | 16769 | 6 | — | 0230-area.js |
| revLit | 16775 | 1 | — | 0230-area.js |
| revTo3d | 16776 | 25 | — | 0230-area.js |
| revHint | 16803 | 13 | — | 0230-area.js |
| revReady | 16818 | 7 | — | 0230-area.js |
| buildShapes | 16829 | 27 | — | 0230-area.js |
| buildShapes2d | 16856 | 1 | — | 0230-area.js |
| drawShape2d | 16859 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16871 | 23 | — | 0230-area.js |
| areaG | 16894 | 1 | — | 0230-area.js |
| areaTyped | 16898 | 1 | — | 0230-area.js |
| areaPairChanged | 16899 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16971 | 16 | — | 0230-area.js |
| findCrossings | 16991 | 44 | — | 0230-area.js |
| crossingsOver | 17038 | 12 | — | 0230-area.js |
| niceNumber | 17052 | 14 | — | 0230-area.js |
| short | 17066 | 1 | — | 0230-area.js |
| splitRoots | 17068 | 8 | — | 0230-area.js |
| computeArea | 17079 | 12 | — | 0230-area.js |
| areaNotDrawn | 17092 | 10 | — | 0230-area.js |
| areaKey | 17103 | 4 | — | 0230-area.js |
| showAreaMode | 17107 | 7 | — | 0230-area.js |
| setAreaMode | 17114 | 11 | — | 0230-area.js |
| revealArea | 17126 | 9 | — | 0230-area.js |
| computeAreaOnly | 17136 | 95 | — | 0230-area.js |
| seriesY | 17233 | 11 | — | 0230-area.js |
| drawArea | 17244 | 88 | — | 0230-area.js |
| fmtK | 17333 | 5 | — | 0230-area.js |
| revState | 17339 | 4 | — | 0230-area.js |
| revUndoable | 17343 | 12 | — | 0230-area.js |
| revRestore | 17355 | 7 | — | 0230-area.js |
| revOpen | 17363 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17382 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17383 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17385 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17390 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17402 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17405 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17418 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17433 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17482 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17489 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17496 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17507 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17530 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17551 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17565 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17575 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17579 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17634 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17636 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17782 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17809 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17900 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18046 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18078 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18091 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18107 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18108 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18110 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18122 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18135 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18142 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18146 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18157 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18363 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18380 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18546 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18564 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18567 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18591 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18611 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18618 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18643 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18656 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18722 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18835 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18870 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18883 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18913 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18935 | 1 | — | 0260-volume.js |
| shapeTo3d | 18937 | 7 | — | 0260-volume.js |
| buildVolume3d | 18944 | 146 | — | 0260-volume.js |
| volumeAuto | 19092 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19104 | 7 | — | 0260-volume.js |
| drawSphere | 19113 | 26 | — | 0260-volume.js |
| clearVolume | 19140 | 8 | — | 0260-volume.js |
| setVolumeShade | 19150 | 15 | — | 0260-volume.js |
| solidNow | 19173 | 7 | — | 0260-volume.js |
| showSolidValues | 19180 | 17 | — | 0260-volume.js |
| solidRefresh | 19198 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19203 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19210 | 30 | — | 0260-volume.js |
| volumeSetup | 19241 | 10 | — | 0260-volume.js |
| realRegion | 19261 | 10 | — | 0260-volume.js |
| findRealRegion | 19271 | 58 | — | 0260-volume.js |
| signChanges | 19330 | 9 | — | 0260-volume.js |
| polar | 19339 | 1 | — | 0260-volume.js |
| regionExpr | 19342 | 6 | — | 0260-volume.js |
| regionNumeric | 19350 | 10 | — | 0260-volume.js |
| regionDigits | 19361 | 1 | — | 0260-volume.js |
| regionExact | 19367 | 1 | — | 0260-volume.js |
| regionIntegral | 19370 | 8 | — | 0260-volume.js |
| aboutValue | 19379 | 1 | — | 0260-volume.js |
| computeVolume | 19382 | 32 | — | 0260-volume.js |
| encOffer | 19417 | 9 | — | 0260-volume.js |
| computeSurface | 19428 | 71 | — | 0260-volume.js |
| encD | 19522 | 1 | — | 0260-volume.js |
| encGrid | 19524 | 5 | — | 0260-volume.js |
| encParts | 19530 | 22 | — | 0260-volume.js |
| encEdge | 19554 | 14 | — | 0260-volume.js |
| nearSimples | 19569 | 12 | — | 0260-volume.js |
| nearSimple | 19581 | 1 | — | 0260-volume.js |
| shiftSq | 19583 | 1 | — | 0260-volume.js |
| encValues | 19585 | 1 | — | 0260-volume.js |
| encRound | 19587 | 39 | — | 0260-volume.js |
| encRect | 19628 | 33 | — | 0260-volume.js |
| encSum | 19663 | 28 | — | 0260-volume.js |
| encNumeric | 19693 | 6 | — | 0260-volume.js |
| encText | 19700 | 12 | — | 0260-volume.js |
| encExpr | 19714 | 13 | — | 0260-volume.js |
| encIntegral | 19729 | 20 | — | 0260-volume.js |
| encRegion | 19752 | 34 | — | 0260-volume.js |
| computeEnclosed | 19787 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19877 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19878 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19891 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19903 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19924 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19926 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20026 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20099 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20116 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20116 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20118 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20126 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20141 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20149 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20155 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20190 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20200 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20212 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20296 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20302 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20311 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20390 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20392 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20401 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20426 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20457 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20523 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20543 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20556 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20567 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20568 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20574 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20632 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20633 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20633 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20634 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20635 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20636 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20637 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20674 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20688 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20689 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20695 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20719 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20728 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20763 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20770 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20773 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20780 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20798 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20805 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20833 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20840 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20845 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20846 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21036 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21049 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21099 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21107 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21123 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21157 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21175 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21176 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21183 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21189 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21201 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21206 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21221 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21240 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21261 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21311 | 10 | — | 0290-3d-plot-1.js |
| labText | 21322 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21325 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21326 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21337 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21352 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21357 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21376 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21391 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21420 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21422 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21424 | 1 | — | 0290-3d-plot-1.js |
| digits | 21426 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21436 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21440 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21447 | 29 | — | 0290-3d-plot-1.js |
| digText | 21477 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21486 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21488 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21490 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21494 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21506 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21586 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21595 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21611 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21618 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21791 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21818 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21847 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21868 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21880 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21893 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21906 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21964 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21967 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21996 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22074 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22105 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22146 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22191 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22198 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22204 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22213 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22218 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22224 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22225 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22226 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22230 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22231 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22232 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22240 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22292 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22316 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22373 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22403 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22436 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22460 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22467 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22526 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22533 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22744 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22763 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22806 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22809 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22810 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22812 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22816 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22822 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22937 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22986 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23006 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23141 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23154 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23211 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23332 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23497 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23540 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23741 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23762 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23764 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23775 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23794 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23825 | 1 | — | 0310-3d-plot-3.js |
| pp | 23827 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23830 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23837 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23847 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23854 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23892 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23932 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23940 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23947 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23977 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23979 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23986 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24003 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24017 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24092 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24207 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24277 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24306 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24359 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24384 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24443 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24455 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24707 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24711 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25498 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25511 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25532 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25563 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25783 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25784 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25786 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25795 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25798 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25801 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25802 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25808 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25819 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25820 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25866 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25880 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25900 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25923 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25947 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25967 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25984 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25989 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25995 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26009 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26010 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26027 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26053 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26067 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26091 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26104 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26131 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26674 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26680 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26684 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26685 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26686 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26692 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26711 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26769 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26773 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26779 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26787 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26800 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27005 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27062 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27065 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27068 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27069 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27070 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27096 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27103 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27115 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27124 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27144 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27167 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27173 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27177 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27196 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27234 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27278 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27312 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27314 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27315 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27321 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27323 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27335 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27348 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27360 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27371 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27390 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27403 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27425 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27432 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27444 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27449 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27494 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27522 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27537 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27585 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27833 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27858 | 14 | — | 0380-user-definitions.js |
| noteNames | 27873 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27892 | 8 | — | 0380-user-definitions.js |
| noArgument | 27901 | 1 | — | 0380-user-definitions.js |
| savedForm | 27903 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27908 | 30 | — | 0380-user-definitions.js |
| renameDef | 27942 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27953 | 5 | — | 0380-user-definitions.js |
| defsNow | 27991 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27997 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28013 | 1 | — | 0380-user-definitions.js |
| openDefs | 28014 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28169 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28177 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28196 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28224 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28234 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28235 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28244 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28255 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28265 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28309 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28330 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28342 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28355 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28368 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28369 | 28 | — | 0400-history-search-selection.js |
| selKey | 28402 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28403 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28427 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28452 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28460 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28489 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28497 | 12 | — | 0400-history-search-selection.js |
| selMore | 28509 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28582 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28587 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28599 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28600 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28616 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28625 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28655 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28669 | 7 | — | 0410-memory-keys.js |
| showMemory | 28676 | 11 | — | 0410-memory-keys.js |
| memOp | 28693 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28712 | 1 | — | 0410-memory-keys.js |
| memRecall | 28721 | 3 | — | 0410-memory-keys.js |
| memAdd | 28726 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28796 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28810 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28827 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28832 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28849 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28859 | 5 | — | 0420-what-is-new.js |
| CARDS | 28866 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28874 | 5 | — | 0420-what-is-new.js |
| closeNews | 28881 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28882 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28926 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28949 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28953 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28964 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28966 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28995 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29005 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29010 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29019 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29069 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29071 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29087 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29097 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29107 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29115 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29117 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29138 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29160 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29178 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29187 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29204 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29207 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29213 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29222 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29232 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29243 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29268 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29272 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29279 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29300 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29301 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29315 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29321 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29327 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29342 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29446 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29453 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29481 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29487 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29496 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29503 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29510 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29512 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29518 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29523 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29528 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29529 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29530 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29539 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29544 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29555 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29562 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29586 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29589 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29606 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29637 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29644 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29647 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29650 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29654 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29665 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29684 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29906 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29923 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29925 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29933 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29937 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29944 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29953 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29960 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29967 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29990 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29991 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29995 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30007 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30021 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30083 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30116 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30203 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30216 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30253 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30255 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30257 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30260 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30267 | 1 | — | 0440-everyday-calculations.js |
| grown | 30270 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30272 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30351 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30353 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30392 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30408 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30411 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30419 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30421 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30423 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30445 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30504 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30514 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30524 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30622 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30696 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30745 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30822 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30866 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30876 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30936 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30943 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30945 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30965 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30967 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30969 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30972 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30973 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31019 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31038 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31044 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31050 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31097 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31113 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31115 | 5 | — | 0460-statistics-1.js |
| statNum | 31121 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31136 | 5 | — | 0460-statistics-1.js |
| statVal | 31145 | 4 | — | 0460-statistics-1.js |
| statPlain | 31157 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31168 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31180 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31192 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31205 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31212 | 4 | — | 0460-statistics-1.js |
| statMedian | 31222 | 1 | — | 0460-statistics-1.js |
| statSum | 31226 | 5 | — | 0460-statistics-1.js |
| statOne | 31232 | 17 | — | 0460-statistics-1.js |
| allSame | 31252 | 1 | — | 0460-statistics-1.js |
| statLine | 31255 | 17 | — | 0460-statistics-1.js |
| statR2 | 31274 | 10 | — | 0460-statistics-1.js |
| statModels | 31285 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31402 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31416 | 1 | — | 0460-statistics-1.js |
| notePut | 31417 | 1 | — | 0460-statistics-1.js |
| noteSum | 31418 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31419 | 21 | — | 0460-statistics-1.js |
| slipKey | 31468 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31470 | 155 | — | 0460-statistics-1.js |
| importDecode | 31640 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31658 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31679 | 7 | — | 0460-statistics-1.js |
| importParse | 31687 | 33 | — | 0460-statistics-1.js |
| importFailText | 31720 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31733 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31748 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31824 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31848 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31854 | 2 | — | 0460-statistics-1.js |
| noteWord | 31858 | 1 | — | 0460-statistics-1.js |
| noteUses | 31860 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31874 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32563 | 9 | — | 0470-statistics-2.js |
| DISTS | 32573 | 7 | — | 0470-statistics-2.js |
| distCheck | 32582 | 7 | — | 0470-statistics-2.js |
| distPdf | 32590 | 14 | — | 0470-statistics-2.js |
| distMoments | 32625 | 7 | — | 0470-statistics-2.js |
| distRange | 32632 | 8 | — | 0470-statistics-2.js |
| distExpr | 32646 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32663 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32706 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32734 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32750 | 8 | — | 0470-statistics-2.js |
| tickNum | 32758 | 1 | — | 0470-statistics-2.js |
| binStep | 32762 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32773 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32775 | 1 | — | 0470-statistics-2.js |
| statsNow | 32781 | 1 | — | 0470-statistics-2.js |
| statsWith | 32788 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32800 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32823 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32837 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33588 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33594 | 5 | — | 0470-statistics-2.js |
| unitKind | 33609 | 1 | — | 0470-statistics-2.js |
| convUnits | 33612 | 1 | — | 0470-statistics-2.js |
| unitShort | 33614 | 1 | — | 0470-statistics-2.js |
| unitName | 33616 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33618 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33619 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33621 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33623 | 4 | — | 0470-statistics-2.js |
| plainText | 33633 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33635 | 6 | — | 0470-statistics-2.js |
| currencySign | 33642 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33649 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33651 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33654 | 1 | — | 0470-statistics-2.js |
| unitParts | 33656 | 12 | — | 0470-statistics-2.js |
| unitWords | 33669 | 1 | — | 0470-statistics-2.js |
| unitFind | 33671 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33693 | 33 | — | 0470-statistics-2.js |
| openConverter | 33728 | 5 | — | 0470-statistics-2.js |
| convertPane | 33740 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33747 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34208 | 1 | — | 0480-tools-1.js |
| toolMatches | 34209 | 6 | — | 0480-tools-1.js |
| toolTexts | 34220 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34233 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34242 | 4 | — | 0480-tools-1.js |
| toolMoment | 34251 | 1 | — | 0480-tools-1.js |
| toolCopy | 34252 | 1 | — | 0480-tools-1.js |
| toolKeep | 34253 | 1 | — | 0480-tools-1.js |
| toolMemo | 34255 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34256 | 1 | — | 0480-tools-1.js |
| itApi | 34257 | 8 | — | 0480-tools-1.js |
| loadCAD | 34266 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34272 | 4 | — | 0480-tools-1.js |
| cadApi | 34276 | 12 | — | 0480-tools-1.js |
| openCAD | 34288 | 4 | — | 0480-tools-1.js |
| pickCad | 34294 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34319 | 8 | — | 0480-tools-1.js |
| cadArrived | 34327 | 26 | — | 0480-tools-1.js |
| loadAR | 34354 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34357 | 4 | — | 0480-tools-1.js |
| arApi | 34363 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34370 | 3 | — | 0480-tools-1.js |
| loadTech | 34376 | 4 | — | 0480-tools-1.js |
| jsonOf | 34380 | 1 | — | 0480-tools-1.js |
| techApi | 34381 | 23 | — | 0480-tools-1.js |
| openTech | 34404 | 3 | — | 0480-tools-1.js |
| openToolLine | 34408 | 1 | — | 0480-tools-1.js |
| itKindOf | 34413 | 17 | — | 0480-tools-1.js |
| itWork | 34430 | 4 | — | 0480-tools-1.js |
| itPreview | 34435 | 8 | — | 0480-tools-1.js |
| itCommit | 34444 | 13 | — | 0480-tools-1.js |
| updateItBand | 34460 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34476 | 3 | — | 0480-tools-1.js |
| useTool | 34479 | 11 | — | 0480-tools-1.js |
| toolRow | 34490 | 5 | — | 0480-tools-1.js |
| openTools | 34495 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34561 | 2 | — | 0480-tools-1.js |
| PV | 34564 | 23 | — | 0480-tools-1.js |
| PHYS | 34589 | 146 | — | 0480-tools-1.js |
| sigDigits | 34736 | 8 | — | 0480-tools-1.js |
| sigRound | 34748 | 17 | — | 0480-tools-1.js |
| unitShow | 34766 | 1 | — | 0480-tools-1.js |
| supNum | 34767 | 1 | — | 0480-tools-1.js |
| unitDim | 34770 | 8 | — | 0480-tools-1.js |
| closedExpr | 34781 | 1 | — | 0480-tools-1.js |
| physValue | 34782 | 16 | — | 0480-tools-1.js |
| physParse | 34799 | 6 | — | 0480-tools-1.js |
| physAsk | 34818 | 1 | — | 0480-tools-1.js |
| physGate | 34820 | 21 | — | 0480-tools-1.js |
| physSolve | 34841 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34893 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35090 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35091 | 1 | — | 0480-tools-1.js |
| prRng | 35094 | 5 | — | 0480-tools-1.js |
| prGcd | 35099 | 1 | — | 0480-tools-1.js |
| prQ | 35100 | 1 | — | 0480-tools-1.js |
| prQtext | 35101 | 1 | — | 0480-tools-1.js |
| prPoly | 35104 | 9 | — | 0480-tools-1.js |
| prMake | 35114 | 75 | — | 0480-tools-1.js |
| prSteps | 35190 | 1 | — | 0480-tools-1.js |
| prAsk | 35191 | 6 | — | 0480-tools-1.js |
| prAnswer | 35198 | 8 | — | 0480-tools-1.js |
| prParts | 35207 | 7 | — | 0480-tools-1.js |
| prJudge | 35215 | 23 | — | 0480-tools-1.js |
| prHint | 35239 | 11 | — | 0480-tools-1.js |
| prRedo | 35250 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35251 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35252 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35256 | 2 | — | 0480-tools-1.js |
| prIsIT | 35258 | 1 | — | 0480-tools-1.js |
| prSub | 35259 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35260 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35261 | 76 | — | 0480-tools-1.js |
| prAskIT | 35337 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35363 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35375 | 18 | — | 0480-tools-1.js |
| prHintIT | 35394 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35422 | 32 | — | 0480-tools-1.js |
| itGoName | 35570 | 6 | — | 0490-tools-2.js |
| itGo | 35576 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35581 | 23 | — | 0490-tools-2.js |
| openITIndex | 35604 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35618 | 13 | — | 0490-tools-2.js |
| prPrint | 35631 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35641 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35751 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35835 | 1 | — | 0490-tools-2.js |
| cardOf | 35844 | 1 | — | 0490-tools-2.js |
| levelName | 35845 | 1 | — | 0490-tools-2.js |
| openLearn | 35846 | 30 | — | 0490-tools-2.js |
| cardGraph | 35877 | 37 | — | 0490-tools-2.js |
| cardExample | 35918 | 18 | — | 0490-tools-2.js |
| cardSection | 35936 | 1 | — | 0490-tools-2.js |
| symLearned | 35953 | 1 | — | 0490-tools-2.js |
| symDictInto | 35954 | 25 | — | 0490-tools-2.js |
| symExample | 35983 | 7 | — | 0490-tools-2.js |
| symSlider | 35991 | 28 | — | 0490-tools-2.js |
| openSymCard | 36020 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36047 | 33 | — | 0490-tools-2.js |
| openCard | 36081 | 34 | — | 0490-tools-2.js |
| autoArgs | 36116 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36117 | 27 | — | 0490-tools-2.js |
| keyWhere | 36148 | 8 | — | 0490-tools-2.js |
| howShown | 36156 | 1 | — | 0490-tools-2.js |
| howGo | 36157 | 1 | — | 0490-tools-2.js |
| howRow | 36158 | 9 | — | 0490-tools-2.js |
| cardForLine | 36168 | 24 | — | 0490-tools-2.js |
| cardKeys | 36193 | 1 | — | 0490-tools-2.js |
| cardHow | 36198 | 7 | — | 0490-tools-2.js |
| lsE | 36206 | 1 | — | 0490-tools-2.js |
| lsS | 36207 | 1 | — | 0490-tools-2.js |
| ownText | 36209 | 1 | — | 0490-tools-2.js |
| lessonFill | 36220 | 10 | — | 0490-tools-2.js |
| prHow | 36232 | 1 | — | 0490-tools-2.js |
| unitSheet | 36235 | 10 | — | 0490-tools-2.js |
| newestLine | 36248 | 1 | — | 0490-tools-2.js |
| openToolId | 36249 | 1 | — | 0490-tools-2.js |
| open3dTry | 36250 | 7 | — | 0490-tools-2.js |
| needLine | 36257 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36258 | 36 | — | 0490-tools-2.js |
| openAppCard | 36294 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36313 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36318 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36326 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36338 | 8 | — | 0500-lists.js |
| openLists | 36346 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36370 | 2 | — | 0510-result-actions.js |
| copyActs | 36372 | 1 | — | 0510-result-actions.js |
| valueSheet | 36373 | 6 | — | 0510-result-actions.js |
| resultSheet | 36387 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36400 | 7 | — | 0510-result-actions.js |
| keepResult | 36415 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36425 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36601 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36809 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36851 | 1 | — | 0520-settings.js |
| updateChips | 36852 | 12 | — | 0520-settings.js |
| fitBar | 36872 | 6 | — | 0520-settings.js |
| fitEntry | 36897 | 27 | — | 0520-settings.js |
| fieldInSight | 36926 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36936 | 10 | — | 0520-settings.js |
| precisionOther | 36947 | 6 | — | 0520-settings.js |
| cycle | 36953 | 7 | — | 0520-settings.js |
| quickNow | 36964 | 1 | — | 0520-settings.js |
| quickSheet | 36965 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36987 | 6 | — | 0520-settings.js |
| saveSettings | 36998 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37016 | 5 | — | 0530-about.js |
| shareApp | 37022 | 6 | — | 0530-about.js |
| sendFeedback | 37030 | 9 | — | 0530-about.js |
| openAbout | 37039 | 51 | — | 0530-about.js |
| loadLicenses | 37091 | 10 | — | 0530-about.js |
| openLicenses | 37101 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37130 | 1 | — | 0540-pro.js |
| proPrompt | 37136 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37173 | 5 | — | 0540-pro.js |
| openTerms | 37181 | 1 | — | 0540-pro.js |
| cautionLine | 37187 | 4 | — | 0540-pro.js |
| joinSentences | 37192 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37197 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37209 | 1 | — | 0540-pro.js |
| PRO_LINE | 37211 | 24 | — | 0540-pro.js |
| PRO_INFO | 37236 | 32 | — | 0540-pro.js |
| proFeatures | 37272 | 7 | — | 0540-pro.js |
| proIco | 37302 | 6 | — | 0540-pro.js |
| freeFeatures | 37309 | 6 | — | 0540-pro.js |
| openPro | 37315 | 7 | — | 0540-pro.js |
| proStrip | 37326 | 18 | — | 0540-pro.js |
| fillPro | 37344 | 78 | — | 0540-pro.js |
| buyPro | 37422 | 4 | — | 0540-pro.js |
| restorePro | 37426 | 5 | — | 0540-pro.js |
| proChanged | 37432 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37448 | 30 | — | 0550-export.js |
| plainNumber | 37483 | 4 | — | 0550-export.js |
| clearHistImport | 37495 | 4 | histImport | 0550-export.js |
| importHistory | 37499 | 6 | histImport | 0550-export.js |
| csvContext | 37520 | 6 | — | 0550-export.js |
| readContext | 37526 | 13 | — | 0550-export.js |
| mapSnapshot | 37539 | 1 | — | 0550-export.js |
| fitFormOk | 37544 | 1 | — | 0550-export.js |
| histArith | 37545 | 1 | — | 0550-export.js |
| histValueOk | 37546 | 1 | — | 0550-export.js |
| saysExact | 37549 | 1 | — | 0550-export.js |
| keptValueOk | 37550 | 1 | — | 0550-export.js |
| histDec | 37558 | 1 | — | 0550-export.js |
| histKindCell | 37566 | 1 | — | 0550-export.js |
| histValueCell | 37574 | 1 | — | 0550-export.js |
| histSolFits | 37577 | 9 | — | 0550-export.js |
| histValueFits | 37589 | 21 | — | 0550-export.js |
| histToolFromFile | 37614 | 15 | — | 0550-export.js |
| exprForm | 37633 | 1 | — | 0550-export.js |
| histKeyExpr | 37634 | 1 | — | 0550-export.js |
| histFromComma | 37636 | 7 | — | 0550-export.js |
| histFromFile | 37647 | 6 | — | 0550-export.js |
| histExprFromFile | 37656 | 4 | — | 0550-export.js |
| histMinute | 37662 | 1 | — | 0550-export.js |
| histFileSame | 37675 | 23 | — | 0550-export.js |
| histAnswerKey | 37701 | 6 | — | 0550-export.js |
| histSameLine | 37710 | 2 | — | 0550-export.js |
| renumberRead | 37716 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37731 | 6 | — | 0550-export.js |
| parseHistoryFile | 37738 | 94 | — | 0550-export.js |
| histCsvKey | 37857 | 1 | — | 0550-export.js |
| readHistoryFile | 37866 | 85 | histPinned | 0550-export.js |
| historyFileText | 37955 | 1 | — | 0550-export.js |
| exportHistory | 37958 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37982 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37987 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37995 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38005 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38011 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38020 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38038 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38068 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38091 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38103 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38114 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38152 | 7 | — | 0570-back-pause.js |
| resetKeys | 38163 | 5 | — | 0570-back-pause.js |
| resetSheet | 38168 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38193 | 12 | — | 0570-back-pause.js |
| undoReady | 38207 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38211 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38213 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38216 | 7 | — | 0570-back-pause.js |
| resetAll | 38223 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38253 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38262 | 23 | — | 0570-back-pause.js |
| defsOf | 38285 | 1 | — | 0570-back-pause.js |
| namesGone | 38287 | 10 | — | 0570-back-pause.js |
| putBackLater | 38300 | 7 | — | 0570-back-pause.js |
| lostSheet | 38309 | 10 | — | 0570-back-pause.js |
| resetUndo | 38319 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38380 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38389 | 4 | — | 0570-back-pause.js |
| plainObj | 38393 | 1 | — | 0570-back-pause.js |
| keptInner | 38395 | 1 | — | 0570-back-pause.js |
| nameOk | 38397 | 1 | — | 0570-back-pause.js |
| textOk | 38398 | 1 | — | 0570-back-pause.js |
| defVarOk | 38399 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38400 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38403 | 2 | — | 0570-back-pause.js |
| backupValue | 38406 | 57 | — | 0570-back-pause.js |
| backupCheck | 38466 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38515 | 4 | — | 0570-back-pause.js |
| utf8Size | 38540 | 10 | — | 0570-back-pause.js |
| megabytes | 38550 | 1 | — | 0570-back-pause.js |
| groupedInt | 38551 | 1 | — | 0570-back-pause.js |
| backupOver | 38553 | 35 | — | 0570-back-pause.js |
| backupData | 38589 | 24 | — | 0570-back-pause.js |
| backupExport | 38613 | 31 | — | 0570-back-pause.js |
| backupSaved | 38645 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38659 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38677 | 13 | — | 0570-back-pause.js |
| backupArrived | 38691 | 7 | — | 0570-back-pause.js |
| backupSheet | 38699 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38729 | 1 | — | 0570-back-pause.js |
| defineEach | 38731 | 13 | — | 0570-back-pause.js |
| backupApply | 38744 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38795 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38796 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38829 | 3 | — | 0580-boot.js |
| activeSkin | 38832 | 1 | — | 0580-boot.js |
| skinFace | 38834 | 6 | — | 0580-boot.js |
| openSettingAt | 38841 | 8 | — | 0580-boot.js |
| openThemes | 38850 | 5 | — | 0580-boot.js |
| closeSkinTip | 38860 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38861 | 21 | skinTip | 0580-boot.js |
| tellBars | 38885 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38895 | 7 | — | 0580-boot.js |
| addKeyHint | 38903 | 4 | — | 0580-boot.js |
| syncKeyHints | 38907 | 6 | — | 0580-boot.js |
| fitKeyHints | 38915 | 13 | — | 0580-boot.js |
| applyTheme | 38929 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38960 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38985 | 19 | — | 0580-boot.js |
| chooseLanguage | 39007 | 5 | — | 0580-boot.js |
| langAutoLabel | 39013 | 5 | — | 0580-boot.js |
| langAutoNote | 39018 | 1 | — | 0580-boot.js |
| setLanguage | 39019 | 25 | — | 0580-boot.js |
| boot | 39068 | 29 | — | 0580-boot.js |
| startupMark | 39102 | 8 | — | 0580-boot.js |
| startEngine | 39110 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

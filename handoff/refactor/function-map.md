# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,157、ページの関数の一番上の関数 1,798、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24696 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32821 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31858 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26116 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5728 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33731 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24440 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27570 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29668 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14774 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36585 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18142 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26785 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23525 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9697 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20831 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34877 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22518 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21603 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18365 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12212 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23317 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31454 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27999 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18929 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34573 | 146 | tools | 0480-tools-1.js |
| revShells | 17621 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17885 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5038 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15478 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12382 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11439 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28180 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8812 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28293 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31730 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13524 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38778 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5657 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5657 | 3 | 2 | commit, commitWork |
| skinTip | 38843 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5657 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12871 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13524 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37476 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38086 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29090 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 36990 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5657 | 2 | 1 | commitWork |
| flashTimer | 6021 | 2 | 1 | flashRecorded |
| iRad | 15889 | 2 | 1 | computeCurveSolid |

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
| undoneMessage | 5209 | 64 | — | 0100-giac-1.js |
| whyNone | 5274 | 6 | — | 0100-giac-1.js |
| topArgs | 5281 | 10 | — | 0100-giac-1.js |
| orderNote | 5293 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5296 | 1 | — | 0100-giac-1.js |
| engineForm | 5297 | 1 | — | 0100-giac-1.js |
| exactAgain | 5308 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5319 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5357 | 15 | — | 0100-giac-1.js |
| quantityName | 5372 | 1 | — | 0100-giac-1.js |
| dimText | 5374 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5386 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5396 | 11 | — | 0100-giac-1.js |
| targetOf | 5408 | 19 | — | 0100-giac-1.js |
| dimSum | 5428 | 1 | — | 0100-giac-1.js |
| powersOf | 5429 | 1 | — | 0100-giac-1.js |
| sourceOf | 5431 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5450 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5451 | 1 | — | 0100-giac-1.js |
| otherKind | 5452 | 1 | — | 0100-giac-1.js |
| nearKind | 5455 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5507 | 25 | — | 0100-giac-1.js |
| showPreview | 5540 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5552 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5553 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5554 | 39 | — | 0100-giac-1.js |
| inchHint | 5596 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5610 | 1 | — | 0100-giac-1.js |
| symbolNote | 5613 | 21 | — | 0100-giac-1.js |
| inNote | 5635 | 4 | — | 0100-giac-1.js |
| inchNote | 5639 | 10 | — | 0100-giac-1.js |
| cutMessage | 5650 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5672 | 1 | — | 0100-giac-1.js |
| fieldStep | 5673 | 1 | — | 0100-giac-1.js |
| later | 5674 | 1 | — | 0100-giac-1.js |
| waits | 5675 | 1 | — | 0100-giac-1.js |
| commit | 5696 | 17 | committing, stopping | 0100-giac-1.js |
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
| openDetails | 9888 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9950 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9985 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10006 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11120 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11134 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11137 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11143 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11144 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11161 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11165 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11166 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11178 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11188 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11250 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11290 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11423 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11465 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11472 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11473 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11485 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11486 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11487 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11488 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11494 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11520 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11534 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11541 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11557 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11626 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11668 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11677 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11686 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11695 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11705 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11721 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11729 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11735 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11751 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11756 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11768 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11769 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11771 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11774 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11780 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11793 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11794 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11796 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11803 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11821 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11832 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11837 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11858 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11868 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11878 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11885 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11893 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11894 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11943 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11947 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11957 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12006 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12024 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12025 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12026 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12027 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12030 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12035 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12042 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12045 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12058 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12060 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12071 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12079 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12107 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12109 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12123 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12139 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12173 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12187 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12194 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12195 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12207 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12212 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12374 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12384 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12402 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12411 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12432 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12438 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12459 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12465 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12475 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12490 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12522 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12527 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12566 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12596 | 4 | — | 0150-a-line-of-the.js |
| layers | 12600 | 17 | — | 0150-a-line-of-the.js |
| panel | 12619 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12664 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12739 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12747 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12764 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12815 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12845 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12872 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12877 | 14 | — | 0160-examples.js |
| runStarter | 12891 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12901 | 1 | — | 0160-examples.js |
| useExample | 13043 | 4 | — | 0160-examples.js |
| openExamples | 13047 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13083 | 8 | — | 0170-catalogs.js |
| readCatalog | 13091 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13145 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13153 | 7 | — | 0170-catalogs.js |
| catName | 13201 | 1 | — | 0170-catalogs.js |
| openCatalog | 13363 | 68 | — | 0170-catalogs.js |
| localName | 13436 | 8 | — | 0170-catalogs.js |
| catalogRow | 13444 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13484 | 6 | — | 0170-catalogs.js |
| argSep | 13492 | 1 | — | 0170-catalogs.js |
| syntaxText | 13493 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13504 | 4 | — | 0170-catalogs.js |
| useItem | 13508 | 5 | — | 0170-catalogs.js |
| unitText | 13551 | 5 | — | 0170-catalogs.js |
| loadSugData | 13556 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13563 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13591 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13607 | 15 | — | 0170-catalogs.js |
| unitsIn | 13624 | 14 | — | 0170-catalogs.js |
| unitNote | 13638 | 1 | — | 0170-catalogs.js |
| conversionChips | 13668 | 13 | — | 0170-catalogs.js |
| nameChips | 13683 | 40 | — | 0170-catalogs.js |
| unitCategory | 13724 | 4 | — | 0170-catalogs.js |
| showSuggest | 13728 | 11 | — | 0170-catalogs.js |
| applySuggest | 13740 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13767 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13809 | 62 | — | 0170-catalogs.js |
| argContext | 13877 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13895 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13932 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13964 | 1 | — | 0180-plot.js |
| topParts | 13966 | 12 | — | 0180-plot.js |
| topEquals | 13979 | 9 | — | 0180-plot.js |
| polarText | 13989 | 1 | — | 0180-plot.js |
| lineItems | 13991 | 28 | — | 0180-plot.js |
| equal2dKey | 14023 | 1 | — | 0180-plot.js |
| equal2dFor | 14024 | 9 | — | 0180-plot.js |
| plotItems | 14033 | 7 | — | 0180-plot.js |
| itemDefines | 14043 | 1 | — | 0180-plot.js |
| boxKind | 14058 | 1 | — | 0180-plot.js |
| tRange | 14060 | 1 | — | 0180-plot.js |
| sampleCurve | 14062 | 28 | — | 0180-plot.js |
| marchCells | 14092 | 48 | — | 0180-plot.js |
| gridAxis | 14140 | 1 | — | 0180-plot.js |
| computeImplicit | 14142 | 50 | — | 0180-plot.js |
| implicitWindow | 14193 | 8 | — | 0180-plot.js |
| shownExpr | 14204 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14216 | 1 | — | 0190-sliders.js |
| fkLetters | 14219 | 4 | — | 0190-sliders.js |
| sliderLetters | 14223 | 10 | — | 0190-sliders.js |
| withSliders | 14234 | 4 | — | 0190-sliders.js |
| sliderOf | 14241 | 9 | — | 0190-sliders.js |
| sliderSet | 14250 | 5 | — | 0190-sliders.js |
| sliderValues | 14255 | 5 | — | 0190-sliders.js |
| sliderShown | 14260 | 1 | — | 0190-sliders.js |
| sliderBox | 14263 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14391 | 22 | — | 0190-sliders.js |
| sliderGif | 14415 | 39 | — | 0190-sliders.js |
| frameWithBand | 14455 | 12 | — | 0190-sliders.js |
| closedCurve | 14469 | 6 | — | 0190-sliders.js |
| selfCrossings | 14481 | 35 | — | 0190-sliders.js |
| crossesItself | 14516 | 40 | — | 0190-sliders.js |
| polarCover | 14565 | 42 | — | 0190-sliders.js |
| overlapShare | 14607 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14647 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14678 | 1 | — | 0190-sliders.js |
| curveValue | 14679 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14700 | 23 | — | 0190-sliders.js |
| computeCurves | 14723 | 12 | — | 0190-sliders.js |
| curvesBox | 14736 | 8 | — | 0190-sliders.js |
| drawCurves | 14744 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14764 | 10 | — | 0190-sliders.js |
| openPlot | 14774 | 213 | — | 0190-sliders.js |
| openPlotWith | 14995 | 30 | — | 0190-sliders.js |
| askEngine | 15030 | 4 | — | 0190-sliders.js |
| askNumber | 15039 | 4 | — | 0190-sliders.js |
| askText | 15045 | 1 | — | 0190-sliders.js |
| withoutC | 15049 | 8 | — | 0190-sliders.js |
| applyPending | 15058 | 45 | — | 0190-sliders.js |
| compute | 15103 | 98 | — | 0190-sliders.js |
| autoView | 15201 | 50 | — | 0190-sliders.js |
| ctlRoom | 15252 | 4 | — | 0190-sliders.js |
| withoutRoom | 15257 | 5 | — | 0190-sliders.js |
| gifRoom | 15263 | 5 | — | 0190-sliders.js |
| niceStep | 15268 | 6 | — | 0190-sliders.js |
| fmt | 15275 | 7 | — | 0190-sliders.js |
| gridValues | 15284 | 8 | — | 0190-sliders.js |
| viewOk | 15293 | 4 | — | 0190-sliders.js |
| draw | 15297 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15408 | 27 | — | 0190-sliders.js |
| shortValue | 15437 | 10 | — | 0190-sliders.js |
| zoom | 15447 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15478 | 134 | — | 0190-sliders.js |
| showPoint | 15612 | 22 | — | 0190-sliders.js |
| setItems | 15635 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15667 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15715 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15716 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15721 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15737 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15741 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15742 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15757 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15786 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15800 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15825 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15887 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15892 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15895 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15899 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15910 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15921 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15931 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15957 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15975 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15999 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16011 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16033 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16053 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16076 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16084 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16086 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16100 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16128 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16134 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16157 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16159 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16179 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16202 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16208 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16215 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16237 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16268 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16274 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16284 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16316 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16336 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16338 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16348 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16366 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16374 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16381 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16398 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16410 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16423 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16425 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16430 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16436 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16437 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16439 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16440 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16447 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16457 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16465 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16517 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16522 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16530 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16545 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16577 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16646 | 65 | — | 0230-area.js |
| syncAreaBox | 16712 | 8 | — | 0230-area.js |
| setAreaOpen | 16722 | 11 | — | 0230-area.js |
| revToggled | 16735 | 11 | — | 0230-area.js |
| revFailed | 16754 | 6 | — | 0230-area.js |
| revLit | 16760 | 1 | — | 0230-area.js |
| revTo3d | 16761 | 25 | — | 0230-area.js |
| revHint | 16788 | 13 | — | 0230-area.js |
| revReady | 16803 | 7 | — | 0230-area.js |
| buildShapes | 16814 | 27 | — | 0230-area.js |
| buildShapes2d | 16841 | 1 | — | 0230-area.js |
| drawShape2d | 16844 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16856 | 23 | — | 0230-area.js |
| areaG | 16879 | 1 | — | 0230-area.js |
| areaTyped | 16883 | 1 | — | 0230-area.js |
| areaPairChanged | 16884 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16956 | 16 | — | 0230-area.js |
| findCrossings | 16976 | 44 | — | 0230-area.js |
| crossingsOver | 17023 | 12 | — | 0230-area.js |
| niceNumber | 17037 | 14 | — | 0230-area.js |
| short | 17051 | 1 | — | 0230-area.js |
| splitRoots | 17053 | 8 | — | 0230-area.js |
| computeArea | 17064 | 12 | — | 0230-area.js |
| areaNotDrawn | 17077 | 10 | — | 0230-area.js |
| areaKey | 17088 | 4 | — | 0230-area.js |
| showAreaMode | 17092 | 7 | — | 0230-area.js |
| setAreaMode | 17099 | 11 | — | 0230-area.js |
| revealArea | 17111 | 9 | — | 0230-area.js |
| computeAreaOnly | 17121 | 95 | — | 0230-area.js |
| seriesY | 17218 | 11 | — | 0230-area.js |
| drawArea | 17229 | 88 | — | 0230-area.js |
| fmtK | 17318 | 5 | — | 0230-area.js |
| revState | 17324 | 4 | — | 0230-area.js |
| revUndoable | 17328 | 12 | — | 0230-area.js |
| revRestore | 17340 | 7 | — | 0230-area.js |
| revOpen | 17348 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17367 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17368 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17370 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17375 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17387 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17390 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17403 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17418 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17467 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17474 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17481 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17492 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17515 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17536 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17550 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17560 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17564 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17619 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17621 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17767 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17794 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17885 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18031 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18063 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18076 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18092 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18093 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18095 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18107 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18120 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18127 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18131 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18142 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18348 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18365 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18531 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18549 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18552 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18576 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18596 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18603 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18628 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18641 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18707 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18820 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18855 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18868 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18898 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18920 | 1 | — | 0260-volume.js |
| shapeTo3d | 18922 | 7 | — | 0260-volume.js |
| buildVolume3d | 18929 | 146 | — | 0260-volume.js |
| volumeAuto | 19077 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19089 | 7 | — | 0260-volume.js |
| drawSphere | 19098 | 26 | — | 0260-volume.js |
| clearVolume | 19125 | 8 | — | 0260-volume.js |
| setVolumeShade | 19135 | 15 | — | 0260-volume.js |
| solidNow | 19158 | 7 | — | 0260-volume.js |
| showSolidValues | 19165 | 17 | — | 0260-volume.js |
| solidRefresh | 19183 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19188 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19195 | 30 | — | 0260-volume.js |
| volumeSetup | 19226 | 10 | — | 0260-volume.js |
| realRegion | 19246 | 10 | — | 0260-volume.js |
| findRealRegion | 19256 | 58 | — | 0260-volume.js |
| signChanges | 19315 | 9 | — | 0260-volume.js |
| polar | 19324 | 1 | — | 0260-volume.js |
| regionExpr | 19327 | 6 | — | 0260-volume.js |
| regionNumeric | 19335 | 10 | — | 0260-volume.js |
| regionDigits | 19346 | 1 | — | 0260-volume.js |
| regionExact | 19352 | 1 | — | 0260-volume.js |
| regionIntegral | 19355 | 8 | — | 0260-volume.js |
| aboutValue | 19364 | 1 | — | 0260-volume.js |
| computeVolume | 19367 | 32 | — | 0260-volume.js |
| encOffer | 19402 | 9 | — | 0260-volume.js |
| computeSurface | 19413 | 71 | — | 0260-volume.js |
| encD | 19507 | 1 | — | 0260-volume.js |
| encGrid | 19509 | 5 | — | 0260-volume.js |
| encParts | 19515 | 22 | — | 0260-volume.js |
| encEdge | 19539 | 14 | — | 0260-volume.js |
| nearSimples | 19554 | 12 | — | 0260-volume.js |
| nearSimple | 19566 | 1 | — | 0260-volume.js |
| shiftSq | 19568 | 1 | — | 0260-volume.js |
| encValues | 19570 | 1 | — | 0260-volume.js |
| encRound | 19572 | 39 | — | 0260-volume.js |
| encRect | 19613 | 33 | — | 0260-volume.js |
| encSum | 19648 | 28 | — | 0260-volume.js |
| encNumeric | 19678 | 6 | — | 0260-volume.js |
| encText | 19685 | 12 | — | 0260-volume.js |
| encExpr | 19699 | 13 | — | 0260-volume.js |
| encIntegral | 19714 | 20 | — | 0260-volume.js |
| encRegion | 19737 | 34 | — | 0260-volume.js |
| computeEnclosed | 19772 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19862 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19863 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19876 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19888 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19909 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19911 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20011 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20084 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20101 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20101 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20103 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20111 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20126 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20134 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20140 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20175 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20185 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20197 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20281 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20287 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20296 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20375 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20377 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20386 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20411 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20442 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20508 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20528 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20541 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20552 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20553 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20559 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20617 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20618 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20618 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20619 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20620 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20621 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20659 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20673 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20674 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20680 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20704 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20713 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20748 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20755 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20758 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20765 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20783 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20790 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20818 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20825 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20830 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20831 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21021 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21034 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21084 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21092 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21108 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21142 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21160 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21161 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21168 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21174 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21186 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21191 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21206 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21225 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21246 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21296 | 10 | — | 0290-3d-plot-1.js |
| labText | 21307 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21310 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21311 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21322 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21337 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21342 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21361 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21376 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21405 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21407 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21409 | 1 | — | 0290-3d-plot-1.js |
| digits | 21411 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21421 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21425 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21432 | 29 | — | 0290-3d-plot-1.js |
| digText | 21462 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21471 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21473 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21475 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21479 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21491 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21571 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21580 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21596 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21603 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21776 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21803 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21832 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21853 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21865 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21878 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21891 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21949 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21952 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21981 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22059 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22090 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22131 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22176 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22183 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22189 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22198 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22203 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22209 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22210 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22211 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22215 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22216 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22217 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22225 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22277 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22301 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22358 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22388 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22421 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22445 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22452 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22511 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22518 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22729 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22748 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22791 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22794 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22795 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22797 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22801 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22807 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22922 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22971 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22991 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23126 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23139 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23196 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23317 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23482 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23525 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23726 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23747 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23749 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23760 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23779 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23810 | 1 | — | 0310-3d-plot-3.js |
| pp | 23812 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23815 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23822 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23832 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23839 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23877 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23917 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23925 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23932 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23962 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23964 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23971 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23988 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24002 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24077 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24192 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24262 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24291 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24344 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24369 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24428 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24440 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24692 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24696 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25483 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25496 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25517 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25548 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25768 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25769 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25771 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25780 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25781 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25783 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25786 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25787 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25793 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25804 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25805 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25851 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25865 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25885 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25908 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25932 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25952 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25969 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25974 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25980 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25994 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25995 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26012 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26038 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26052 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26076 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26089 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26116 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26659 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26665 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26669 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26670 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26671 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26677 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26696 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26754 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26758 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26764 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26772 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26785 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26990 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27047 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27050 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27053 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27054 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27055 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27081 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27088 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27100 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27109 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27129 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27152 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27158 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27162 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27181 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27219 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27263 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27297 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27299 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27300 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27306 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27308 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27320 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27333 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27345 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27356 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27375 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27388 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27410 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27417 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27429 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27434 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27479 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27507 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27522 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27570 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27818 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27843 | 14 | — | 0380-user-definitions.js |
| noteNames | 27858 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27877 | 8 | — | 0380-user-definitions.js |
| noArgument | 27886 | 1 | — | 0380-user-definitions.js |
| savedForm | 27888 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27893 | 30 | — | 0380-user-definitions.js |
| renameDef | 27927 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27938 | 5 | — | 0380-user-definitions.js |
| defsNow | 27976 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27982 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27998 | 1 | — | 0380-user-definitions.js |
| openDefs | 27999 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28154 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28162 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28181 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28209 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28219 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28220 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28229 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28240 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28250 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28294 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28315 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28327 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28340 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28353 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28354 | 28 | — | 0400-history-search-selection.js |
| selKey | 28387 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28388 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28412 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28437 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28445 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28474 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28482 | 12 | — | 0400-history-search-selection.js |
| selMore | 28494 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28567 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28572 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28584 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28585 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28601 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28610 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28640 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28654 | 7 | — | 0410-memory-keys.js |
| showMemory | 28661 | 10 | — | 0410-memory-keys.js |
| memOp | 28677 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28696 | 1 | — | 0410-memory-keys.js |
| memRecall | 28705 | 3 | — | 0410-memory-keys.js |
| memAdd | 28710 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28780 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28794 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28811 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28816 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28833 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28843 | 5 | — | 0420-what-is-new.js |
| CARDS | 28850 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28858 | 5 | — | 0420-what-is-new.js |
| closeNews | 28865 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28866 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28910 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28933 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28934 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28937 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28948 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28950 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28979 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28989 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28994 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29003 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29053 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29055 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29071 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29081 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29091 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29099 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29101 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29122 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29144 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29162 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29171 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29188 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29191 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29197 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29206 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29227 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29252 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29263 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29284 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29285 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29299 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29305 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29311 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29326 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29430 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29437 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29465 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29471 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29480 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29487 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29494 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29496 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29502 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29507 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29512 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29513 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29514 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29523 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29528 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29539 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29546 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29570 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29573 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29590 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29621 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29628 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29631 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29634 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29638 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29649 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29668 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29890 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29907 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29909 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29917 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29921 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29928 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29937 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29944 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29951 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29974 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29975 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29979 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29991 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30005 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30067 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30100 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30187 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30200 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30237 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30239 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30241 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30244 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30251 | 1 | — | 0440-everyday-calculations.js |
| grown | 30254 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30256 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30335 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30337 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30376 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30383 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30385 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30386 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30395 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30405 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30407 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30429 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30488 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30498 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30508 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30606 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30680 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30729 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30806 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30850 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30860 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30920 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30929 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30949 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30950 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30951 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30957 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31003 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31022 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31028 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31034 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31081 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31097 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31099 | 5 | — | 0460-statistics-1.js |
| statNum | 31105 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31120 | 5 | — | 0460-statistics-1.js |
| statVal | 31129 | 4 | — | 0460-statistics-1.js |
| statPlain | 31141 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31152 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31164 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31176 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31189 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31196 | 4 | — | 0460-statistics-1.js |
| statMedian | 31206 | 1 | — | 0460-statistics-1.js |
| statSum | 31210 | 5 | — | 0460-statistics-1.js |
| statOne | 31216 | 17 | — | 0460-statistics-1.js |
| allSame | 31236 | 1 | — | 0460-statistics-1.js |
| statLine | 31239 | 17 | — | 0460-statistics-1.js |
| statR2 | 31258 | 10 | — | 0460-statistics-1.js |
| statModels | 31269 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31386 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31400 | 1 | — | 0460-statistics-1.js |
| notePut | 31401 | 1 | — | 0460-statistics-1.js |
| noteSum | 31402 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31403 | 21 | — | 0460-statistics-1.js |
| slipKey | 31452 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31454 | 155 | — | 0460-statistics-1.js |
| importDecode | 31624 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31642 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31663 | 7 | — | 0460-statistics-1.js |
| importParse | 31671 | 33 | — | 0460-statistics-1.js |
| importFailText | 31704 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31717 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31732 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31808 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31832 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31838 | 2 | — | 0460-statistics-1.js |
| noteWord | 31842 | 1 | — | 0460-statistics-1.js |
| noteUses | 31844 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31858 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32547 | 9 | — | 0470-statistics-2.js |
| DISTS | 32557 | 7 | — | 0470-statistics-2.js |
| distCheck | 32566 | 7 | — | 0470-statistics-2.js |
| distPdf | 32574 | 14 | — | 0470-statistics-2.js |
| distMoments | 32609 | 7 | — | 0470-statistics-2.js |
| distRange | 32616 | 8 | — | 0470-statistics-2.js |
| distExpr | 32630 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32647 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32690 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32718 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32734 | 8 | — | 0470-statistics-2.js |
| tickNum | 32742 | 1 | — | 0470-statistics-2.js |
| binStep | 32746 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32757 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32759 | 1 | — | 0470-statistics-2.js |
| statsNow | 32765 | 1 | — | 0470-statistics-2.js |
| statsWith | 32772 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32784 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32807 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32821 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33572 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33578 | 5 | — | 0470-statistics-2.js |
| unitKind | 33593 | 1 | — | 0470-statistics-2.js |
| convUnits | 33596 | 1 | — | 0470-statistics-2.js |
| unitShort | 33598 | 1 | — | 0470-statistics-2.js |
| unitName | 33600 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33602 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33603 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33605 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33607 | 4 | — | 0470-statistics-2.js |
| plainText | 33617 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33619 | 6 | — | 0470-statistics-2.js |
| currencySign | 33626 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33633 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33635 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33638 | 1 | — | 0470-statistics-2.js |
| unitParts | 33640 | 12 | — | 0470-statistics-2.js |
| unitWords | 33653 | 1 | — | 0470-statistics-2.js |
| unitFind | 33655 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33677 | 33 | — | 0470-statistics-2.js |
| openConverter | 33712 | 5 | — | 0470-statistics-2.js |
| convertPane | 33724 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33731 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34192 | 1 | — | 0480-tools-1.js |
| toolMatches | 34193 | 6 | — | 0480-tools-1.js |
| toolTexts | 34204 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34217 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34226 | 4 | — | 0480-tools-1.js |
| toolMoment | 34235 | 1 | — | 0480-tools-1.js |
| toolCopy | 34236 | 1 | — | 0480-tools-1.js |
| toolKeep | 34237 | 1 | — | 0480-tools-1.js |
| toolMemo | 34239 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34240 | 1 | — | 0480-tools-1.js |
| itApi | 34241 | 8 | — | 0480-tools-1.js |
| loadCAD | 34250 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34256 | 4 | — | 0480-tools-1.js |
| cadApi | 34260 | 12 | — | 0480-tools-1.js |
| openCAD | 34272 | 4 | — | 0480-tools-1.js |
| pickCad | 34278 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34303 | 8 | — | 0480-tools-1.js |
| cadArrived | 34311 | 26 | — | 0480-tools-1.js |
| loadAR | 34338 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34341 | 4 | — | 0480-tools-1.js |
| arApi | 34347 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34354 | 3 | — | 0480-tools-1.js |
| loadTech | 34360 | 4 | — | 0480-tools-1.js |
| jsonOf | 34364 | 1 | — | 0480-tools-1.js |
| techApi | 34365 | 23 | — | 0480-tools-1.js |
| openTech | 34388 | 3 | — | 0480-tools-1.js |
| openToolLine | 34392 | 1 | — | 0480-tools-1.js |
| itKindOf | 34397 | 17 | — | 0480-tools-1.js |
| itWork | 34414 | 4 | — | 0480-tools-1.js |
| itPreview | 34419 | 8 | — | 0480-tools-1.js |
| itCommit | 34428 | 13 | — | 0480-tools-1.js |
| updateItBand | 34444 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34460 | 3 | — | 0480-tools-1.js |
| useTool | 34463 | 11 | — | 0480-tools-1.js |
| toolRow | 34474 | 5 | — | 0480-tools-1.js |
| openTools | 34479 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34545 | 2 | — | 0480-tools-1.js |
| PV | 34548 | 23 | — | 0480-tools-1.js |
| PHYS | 34573 | 146 | — | 0480-tools-1.js |
| sigDigits | 34720 | 8 | — | 0480-tools-1.js |
| sigRound | 34732 | 17 | — | 0480-tools-1.js |
| unitShow | 34750 | 1 | — | 0480-tools-1.js |
| supNum | 34751 | 1 | — | 0480-tools-1.js |
| unitDim | 34754 | 8 | — | 0480-tools-1.js |
| closedExpr | 34765 | 1 | — | 0480-tools-1.js |
| physValue | 34766 | 16 | — | 0480-tools-1.js |
| physParse | 34783 | 6 | — | 0480-tools-1.js |
| physAsk | 34802 | 1 | — | 0480-tools-1.js |
| physGate | 34804 | 21 | — | 0480-tools-1.js |
| physSolve | 34825 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34877 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35074 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35075 | 1 | — | 0480-tools-1.js |
| prRng | 35078 | 5 | — | 0480-tools-1.js |
| prGcd | 35083 | 1 | — | 0480-tools-1.js |
| prQ | 35084 | 1 | — | 0480-tools-1.js |
| prQtext | 35085 | 1 | — | 0480-tools-1.js |
| prPoly | 35088 | 9 | — | 0480-tools-1.js |
| prMake | 35098 | 75 | — | 0480-tools-1.js |
| prSteps | 35174 | 1 | — | 0480-tools-1.js |
| prAsk | 35175 | 6 | — | 0480-tools-1.js |
| prAnswer | 35182 | 8 | — | 0480-tools-1.js |
| prParts | 35191 | 7 | — | 0480-tools-1.js |
| prJudge | 35199 | 23 | — | 0480-tools-1.js |
| prHint | 35223 | 11 | — | 0480-tools-1.js |
| prRedo | 35234 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35235 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35236 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35240 | 2 | — | 0480-tools-1.js |
| prIsIT | 35242 | 1 | — | 0480-tools-1.js |
| prSub | 35243 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35244 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35245 | 76 | — | 0480-tools-1.js |
| prAskIT | 35321 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35347 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35359 | 18 | — | 0480-tools-1.js |
| prHintIT | 35378 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35406 | 32 | — | 0480-tools-1.js |
| itGoName | 35554 | 6 | — | 0490-tools-2.js |
| itGo | 35560 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35565 | 23 | — | 0490-tools-2.js |
| openITIndex | 35588 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35602 | 13 | — | 0490-tools-2.js |
| prPrint | 35615 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35625 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35735 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35819 | 1 | — | 0490-tools-2.js |
| cardOf | 35828 | 1 | — | 0490-tools-2.js |
| levelName | 35829 | 1 | — | 0490-tools-2.js |
| openLearn | 35830 | 30 | — | 0490-tools-2.js |
| cardGraph | 35861 | 37 | — | 0490-tools-2.js |
| cardExample | 35902 | 18 | — | 0490-tools-2.js |
| cardSection | 35920 | 1 | — | 0490-tools-2.js |
| symLearned | 35937 | 1 | — | 0490-tools-2.js |
| symDictInto | 35938 | 25 | — | 0490-tools-2.js |
| symExample | 35967 | 7 | — | 0490-tools-2.js |
| symSlider | 35975 | 28 | — | 0490-tools-2.js |
| openSymCard | 36004 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36031 | 33 | — | 0490-tools-2.js |
| openCard | 36065 | 34 | — | 0490-tools-2.js |
| autoArgs | 36100 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36101 | 27 | — | 0490-tools-2.js |
| keyWhere | 36132 | 8 | — | 0490-tools-2.js |
| howShown | 36140 | 1 | — | 0490-tools-2.js |
| howGo | 36141 | 1 | — | 0490-tools-2.js |
| howRow | 36142 | 9 | — | 0490-tools-2.js |
| cardForLine | 36152 | 24 | — | 0490-tools-2.js |
| cardKeys | 36177 | 1 | — | 0490-tools-2.js |
| cardHow | 36182 | 7 | — | 0490-tools-2.js |
| lsE | 36190 | 1 | — | 0490-tools-2.js |
| lsS | 36191 | 1 | — | 0490-tools-2.js |
| ownText | 36193 | 1 | — | 0490-tools-2.js |
| lessonFill | 36204 | 10 | — | 0490-tools-2.js |
| prHow | 36216 | 1 | — | 0490-tools-2.js |
| unitSheet | 36219 | 10 | — | 0490-tools-2.js |
| newestLine | 36232 | 1 | — | 0490-tools-2.js |
| openToolId | 36233 | 1 | — | 0490-tools-2.js |
| open3dTry | 36234 | 7 | — | 0490-tools-2.js |
| needLine | 36241 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36242 | 36 | — | 0490-tools-2.js |
| openAppCard | 36278 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36297 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36302 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36310 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36322 | 8 | — | 0500-lists.js |
| openLists | 36330 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36354 | 2 | — | 0510-result-actions.js |
| copyActs | 36356 | 1 | — | 0510-result-actions.js |
| valueSheet | 36357 | 6 | — | 0510-result-actions.js |
| resultSheet | 36371 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36384 | 7 | — | 0510-result-actions.js |
| keepResult | 36399 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36409 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36585 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36793 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36835 | 1 | — | 0520-settings.js |
| updateChips | 36836 | 12 | — | 0520-settings.js |
| fitBar | 36856 | 6 | — | 0520-settings.js |
| fitEntry | 36881 | 27 | — | 0520-settings.js |
| fieldInSight | 36910 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36920 | 10 | — | 0520-settings.js |
| precisionOther | 36931 | 6 | — | 0520-settings.js |
| cycle | 36937 | 7 | — | 0520-settings.js |
| quickNow | 36948 | 1 | — | 0520-settings.js |
| quickSheet | 36949 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36971 | 6 | — | 0520-settings.js |
| saveSettings | 36982 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37000 | 5 | — | 0530-about.js |
| shareApp | 37006 | 6 | — | 0530-about.js |
| sendFeedback | 37014 | 9 | — | 0530-about.js |
| openAbout | 37023 | 51 | — | 0530-about.js |
| loadLicenses | 37075 | 10 | — | 0530-about.js |
| openLicenses | 37085 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37114 | 1 | — | 0540-pro.js |
| proPrompt | 37120 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37157 | 5 | — | 0540-pro.js |
| openTerms | 37165 | 1 | — | 0540-pro.js |
| cautionLine | 37171 | 4 | — | 0540-pro.js |
| joinSentences | 37176 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37181 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37193 | 1 | — | 0540-pro.js |
| PRO_LINE | 37195 | 24 | — | 0540-pro.js |
| PRO_INFO | 37220 | 32 | — | 0540-pro.js |
| proFeatures | 37256 | 7 | — | 0540-pro.js |
| proIco | 37286 | 6 | — | 0540-pro.js |
| freeFeatures | 37293 | 6 | — | 0540-pro.js |
| openPro | 37299 | 7 | — | 0540-pro.js |
| proStrip | 37310 | 18 | — | 0540-pro.js |
| fillPro | 37328 | 78 | — | 0540-pro.js |
| buyPro | 37406 | 4 | — | 0540-pro.js |
| restorePro | 37410 | 5 | — | 0540-pro.js |
| proChanged | 37416 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37432 | 30 | — | 0550-export.js |
| plainNumber | 37467 | 4 | — | 0550-export.js |
| clearHistImport | 37479 | 4 | histImport | 0550-export.js |
| importHistory | 37483 | 6 | histImport | 0550-export.js |
| csvContext | 37504 | 6 | — | 0550-export.js |
| readContext | 37510 | 13 | — | 0550-export.js |
| mapSnapshot | 37523 | 1 | — | 0550-export.js |
| fitFormOk | 37528 | 1 | — | 0550-export.js |
| histArith | 37529 | 1 | — | 0550-export.js |
| histValueOk | 37530 | 1 | — | 0550-export.js |
| saysExact | 37533 | 1 | — | 0550-export.js |
| keptValueOk | 37534 | 1 | — | 0550-export.js |
| histDec | 37542 | 1 | — | 0550-export.js |
| histKindCell | 37550 | 1 | — | 0550-export.js |
| histValueCell | 37558 | 1 | — | 0550-export.js |
| histSolFits | 37561 | 9 | — | 0550-export.js |
| histValueFits | 37573 | 21 | — | 0550-export.js |
| histToolFromFile | 37598 | 15 | — | 0550-export.js |
| exprForm | 37617 | 1 | — | 0550-export.js |
| histKeyExpr | 37618 | 1 | — | 0550-export.js |
| histFromComma | 37620 | 7 | — | 0550-export.js |
| histFromFile | 37631 | 6 | — | 0550-export.js |
| histExprFromFile | 37640 | 4 | — | 0550-export.js |
| histMinute | 37646 | 1 | — | 0550-export.js |
| histFileSame | 37659 | 23 | — | 0550-export.js |
| histAnswerKey | 37685 | 6 | — | 0550-export.js |
| histSameLine | 37694 | 2 | — | 0550-export.js |
| renumberRead | 37700 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37715 | 6 | — | 0550-export.js |
| parseHistoryFile | 37722 | 94 | — | 0550-export.js |
| histCsvKey | 37841 | 1 | — | 0550-export.js |
| readHistoryFile | 37850 | 85 | histPinned | 0550-export.js |
| historyFileText | 37939 | 1 | — | 0550-export.js |
| exportHistory | 37942 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37966 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37971 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37979 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37989 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37995 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38004 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38022 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38052 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38075 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38087 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38098 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38136 | 7 | — | 0570-back-pause.js |
| resetKeys | 38147 | 5 | — | 0570-back-pause.js |
| resetSheet | 38152 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38177 | 12 | — | 0570-back-pause.js |
| undoReady | 38191 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38195 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38197 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38200 | 7 | — | 0570-back-pause.js |
| resetAll | 38207 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38237 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38246 | 23 | — | 0570-back-pause.js |
| defsOf | 38269 | 1 | — | 0570-back-pause.js |
| namesGone | 38271 | 10 | — | 0570-back-pause.js |
| putBackLater | 38284 | 7 | — | 0570-back-pause.js |
| lostSheet | 38293 | 10 | — | 0570-back-pause.js |
| resetUndo | 38303 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38364 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38373 | 4 | — | 0570-back-pause.js |
| plainObj | 38377 | 1 | — | 0570-back-pause.js |
| keptInner | 38379 | 1 | — | 0570-back-pause.js |
| nameOk | 38381 | 1 | — | 0570-back-pause.js |
| textOk | 38382 | 1 | — | 0570-back-pause.js |
| defVarOk | 38383 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38384 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38387 | 2 | — | 0570-back-pause.js |
| backupValue | 38390 | 57 | — | 0570-back-pause.js |
| backupCheck | 38450 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38499 | 4 | — | 0570-back-pause.js |
| utf8Size | 38524 | 10 | — | 0570-back-pause.js |
| megabytes | 38534 | 1 | — | 0570-back-pause.js |
| groupedInt | 38535 | 1 | — | 0570-back-pause.js |
| backupOver | 38537 | 35 | — | 0570-back-pause.js |
| backupData | 38573 | 24 | — | 0570-back-pause.js |
| backupExport | 38597 | 31 | — | 0570-back-pause.js |
| backupSaved | 38629 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38643 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38661 | 13 | — | 0570-back-pause.js |
| backupArrived | 38675 | 7 | — | 0570-back-pause.js |
| backupSheet | 38683 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38713 | 1 | — | 0570-back-pause.js |
| defineEach | 38715 | 13 | — | 0570-back-pause.js |
| backupApply | 38728 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38779 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38780 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38813 | 3 | — | 0580-boot.js |
| activeSkin | 38816 | 1 | — | 0580-boot.js |
| skinFace | 38818 | 6 | — | 0580-boot.js |
| openSettingAt | 38825 | 8 | — | 0580-boot.js |
| openThemes | 38834 | 5 | — | 0580-boot.js |
| closeSkinTip | 38844 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38845 | 21 | skinTip | 0580-boot.js |
| tellBars | 38869 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38879 | 7 | — | 0580-boot.js |
| addKeyHint | 38887 | 4 | — | 0580-boot.js |
| syncKeyHints | 38891 | 6 | — | 0580-boot.js |
| fitKeyHints | 38899 | 13 | — | 0580-boot.js |
| applyTheme | 38913 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38944 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38969 | 19 | — | 0580-boot.js |
| chooseLanguage | 38991 | 5 | — | 0580-boot.js |
| langAutoLabel | 38997 | 5 | — | 0580-boot.js |
| langAutoNote | 39002 | 1 | — | 0580-boot.js |
| setLanguage | 39003 | 25 | — | 0580-boot.js |
| boot | 39052 | 29 | — | 0580-boot.js |
| startupMark | 39086 | 8 | — | 0580-boot.js |
| startEngine | 39094 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

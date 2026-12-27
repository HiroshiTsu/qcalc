# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,196、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24731 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32856 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31893 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26151 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5735 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33770 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24475 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27605 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29703 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14800 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36624 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18177 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26820 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23560 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9704 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20866 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34916 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22553 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21638 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18400 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12219 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23352 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31489 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28034 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18964 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34612 | 146 | tools | 0480-tools-1.js |
| revShells | 17656 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17920 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5041 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15504 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12389 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11446 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28215 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8819 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28328 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31765 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13550 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38817 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5664 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5664 | 3 | 2 | commit, commitWork |
| skinTip | 38882 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3588 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5664 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12878 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13550 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37515 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38125 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3588 | 11 | 1 | startEngine |
| ansNos | 1712 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2372 | 6 | 1 | applyDualKeys |
| keysFolded | 2416 | 6 | 1 | foldKeys |
| rpnKeys | 2327 | 5 | 1 | buildKeypad |
| histTouching | 1895 | 4 | 1 | histTouchEnd |
| digitsSeen | 29125 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37029 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3588 | 2 | 1 | exprChanged |
| busyTimer | 5664 | 2 | 1 | commitWork |
| flashTimer | 6028 | 2 | 1 | flashRecorded |
| iRad | 15915 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3554 | 24 | — | 0090-elements-2.js |
| normalizeField | 3578 | 7 | — | 0090-elements-2.js |
| noteField | 3595 | 9 | — | 0090-elements-2.js |
| stepField | 3604 | 13 | — | 0090-elements-2.js |
| syncTyping | 3619 | 1 | — | 0090-elements-2.js |
| exprChanged | 3620 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3641 | 1 | — | 0090-elements-2.js |
| asRead | 3642 | 1 | — | 0090-elements-2.js |
| treeProblem | 3644 | 23 | — | 0090-elements-2.js |
| isOpen | 3668 | 1 | — | 0090-elements-2.js |
| updateMathView | 3672 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3705 | 9 | — | 0090-elements-2.js |
| mathMarks | 3717 | 9 | — | 0090-elements-2.js |
| naturalSource | 3730 | 8 | — | 0090-elements-2.js |
| revealAt | 3738 | 10 | — | 0090-elements-2.js |
| revealIn | 3749 | 5 | — | 0090-elements-2.js |
| inputNotes | 3800 | 72 | — | 0090-elements-2.js |
| withNotes | 3874 | 10 | — | 0090-elements-2.js |
| previewFor | 3886 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3911 | 9 | — | 0090-elements-2.js |
| previewRefs | 3923 | 9 | — | 0090-elements-2.js |
| stopPreview | 3934 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3935 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3974 | 17 | — | 0090-elements-2.js |
| resultOf | 3993 | 1 | — | 0090-elements-2.js |
| shownText | 3994 | 6 | — | 0090-elements-2.js |
| displayResult | 4000 | 7 | — | 0090-elements-2.js |
| typedAgain | 4011 | 5 | — | 0090-elements-2.js |
| copyResultText | 4016 | 5 | — | 0090-elements-2.js |
| latexOf | 4024 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4058 | 20 | — | 0090-elements-2.js |
| ungroupText | 4080 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4086 | 4 | — | 0090-elements-2.js |
| resultText | 4090 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4101 | 40 | — | 0090-elements-2.js |
| supText | 4154 | 1 | — | 0090-elements-2.js |
| topApprox | 4156 | 13 | — | 0090-elements-2.js |
| answerWords | 4172 | 6 | — | 0090-elements-2.js |
| resultLines | 4179 | 7 | — | 0090-elements-2.js |
| hasUnits | 4187 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4195 | 7 | — | 0090-elements-2.js |
| numberNodes | 4205 | 41 | — | 0090-elements-2.js |
| plainInto | 4247 | 14 | — | 0090-elements-2.js |
| groupText | 4267 | 14 | — | 0090-elements-2.js |
| mathWords | 4285 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4349 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4380 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4417 | 7 | — | 0090-elements-2.js |
| showResult | 4424 | 20 | — | 0090-elements-2.js |
| showReply | 4444 | 1 | — | 0090-elements-2.js |
| fitLines | 4447 | 34 | — | 0090-elements-2.js |
| isMathWord | 4484 | 1 | — | 0090-elements-2.js |
| mathResult | 4487 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4698 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4699 | 6 | — | 0090-elements-2.js |
| argName | 4785 | 8 | — | 0090-elements-2.js |
| argNames | 4793 | 1 | — | 0090-elements-2.js |
| kindText | 4794 | 7 | — | 0090-elements-2.js |
| localMessage | 4803 | 16 | — | 0090-elements-2.js |
| sayable | 4827 | 1 | — | 0090-elements-2.js |
| POLE | 4828 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4829 | 1 | — | 0090-elements-2.js |
| typedCall | 4831 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4835 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4846 | 1 | — | 0100-giac-1.js |
| casKind | 4850 | 4 | — | 0100-giac-1.js |
| lateReply | 4854 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4856 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4869 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4870 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4880 | 7 | — | 0100-giac-1.js |
| casHint | 4888 | 13 | — | 0100-giac-1.js |
| casLoad | 4904 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4908 | 9 | — | 0100-giac-1.js |
| casFailText | 4919 | 1 | — | 0100-giac-1.js |
| casPlain | 4926 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4927 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4932 | 6 | — | 0100-giac-1.js |
| casChecks | 4941 | 1 | — | 0100-giac-1.js |
| casSame | 4942 | 1 | — | 0100-giac-1.js |
| casClose | 4942 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4943 | 1 | — | 0100-giac-1.js |
| casCheck | 4943 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4950 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4980 | 21 | — | 0100-giac-1.js |
| casAngled | 5006 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5012 | 16 | — | 0100-giac-1.js |
| casSigned | 5031 | 9 | — | 0100-giac-1.js |
| casTry | 5041 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5189 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5212 | 64 | — | 0100-giac-1.js |
| whyNone | 5277 | 6 | — | 0100-giac-1.js |
| topArgs | 5284 | 10 | — | 0100-giac-1.js |
| orderNote | 5296 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5299 | 1 | — | 0100-giac-1.js |
| engineForm | 5300 | 1 | — | 0100-giac-1.js |
| exactAgain | 5311 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5322 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5360 | 15 | — | 0100-giac-1.js |
| quantityName | 5375 | 1 | — | 0100-giac-1.js |
| dimText | 5377 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5389 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5399 | 11 | — | 0100-giac-1.js |
| targetOf | 5411 | 19 | — | 0100-giac-1.js |
| dimSum | 5431 | 1 | — | 0100-giac-1.js |
| powersOf | 5432 | 1 | — | 0100-giac-1.js |
| sourceOf | 5434 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5453 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5454 | 1 | — | 0100-giac-1.js |
| otherKind | 5455 | 1 | — | 0100-giac-1.js |
| nearKind | 5458 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5514 | 25 | — | 0100-giac-1.js |
| showPreview | 5547 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5559 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5560 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5561 | 39 | — | 0100-giac-1.js |
| inchHint | 5603 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5617 | 1 | — | 0100-giac-1.js |
| symbolNote | 5620 | 21 | — | 0100-giac-1.js |
| inNote | 5642 | 4 | — | 0100-giac-1.js |
| inchNote | 5646 | 10 | — | 0100-giac-1.js |
| cutMessage | 5657 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5679 | 1 | — | 0100-giac-1.js |
| fieldStep | 5680 | 1 | — | 0100-giac-1.js |
| later | 5681 | 1 | — | 0100-giac-1.js |
| waits | 5682 | 1 | — | 0100-giac-1.js |
| commit | 5703 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5722 | 7 | — | 0100-giac-1.js |
| exactCame | 5732 | 3 | — | 0100-giac-1.js |
| commitWork | 5735 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6020 | 1 | — | 0100-giac-1.js |
| keptStale | 6021 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6025 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6029 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6039 | 12 | — | 0100-giac-1.js |
| keepLine | 6051 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6092 | 20 | — | 0100-giac-1.js |
| releaseKept | 6114 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6146 | 1 | — | 0100-giac-1.js |
| keptCut | 6153 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6204 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6229 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6262 | 16 | — | 0100-giac-1.js |
| definitionKept | 6280 | 23 | — | 0100-giac-1.js |
| definitionMade | 6303 | 11 | — | 0100-giac-1.js |
| setInput | 6314 | 12 | — | 0100-giac-1.js |
| hasAns | 6332 | 1 | — | 0110-giac-2.js |
| ansResolved | 6333 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6354 | 7 | — | 0110-giac-2.js |
| announce | 6386 | 7 | — | 0110-giac-2.js |
| formBoxes | 6419 | 1 | — | 0110-giac-2.js |
| cfRow | 6421 | 1 | — | 0110-giac-2.js |
| cfCol | 6422 | 1 | — | 0110-giac-2.js |
| cfOp | 6423 | 1 | — | 0110-giac-2.js |
| cfBig | 6424 | 1 | — | 0110-giac-2.js |
| cfT | 6425 | 1 | — | 0110-giac-2.js |
| cfLbl | 6426 | 1 | — | 0110-giac-2.js |
| textWidth | 6526 | 1 | — | 0110-giac-2.js |
| cfTeX | 6528 | 1 | — | 0110-giac-2.js |
| renderTeX | 6529 | 4 | — | 0110-giac-2.js |
| scanBox | 6537 | 11 | — | 0110-giac-2.js |
| boxText | 6549 | 5 | — | 0110-giac-2.js |
| asUnknown | 6557 | 5 | — | 0110-giac-2.js |
| formUnknown | 6565 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6567 | 9 | — | 0110-giac-2.js |
| formVar | 6577 | 5 | — | 0110-giac-2.js |
| formValue | 6582 | 10 | — | 0110-giac-2.js |
| eqNames | 6593 | 4 | — | 0110-giac-2.js |
| countEq | 6597 | 1 | — | 0110-giac-2.js |
| formProblems | 6599 | 36 | — | 0110-giac-2.js |
| formMissing | 6636 | 9 | — | 0110-giac-2.js |
| openForm | 6646 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6769 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6831 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6855 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6905 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6909 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6944 | 7 | — | 0110-giac-2.js |
| showCellPos | 6951 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6956 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6985 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6995 | 1 | — | 0110-giac-2.js |
| buildEquations | 6996 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7030 | 2 | — | 0110-giac-2.js |
| removeEquation | 7032 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7043 | 6 | — | 0110-giac-2.js |
| eqSide | 7050 | 5 | — | 0110-giac-2.js |
| solveExpr | 7055 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7069 | 4 | — | 0110-giac-2.js |
| closeForm | 7073 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7085 | 4 | — | 0110-giac-2.js |
| focusBox | 7092 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7101 | 11 | — | 0110-giac-2.js |
| formEnter | 7115 | 17 | — | 0110-giac-2.js |
| formChanged | 7132 | 68 | — | 0110-giac-2.js |
| revealResult | 7204 | 14 | — | 0110-giac-2.js |
| formInsert | 7219 | 17 | — | 0110-giac-2.js |
| formCalculate | 7236 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7269 | 8 | — | 0110-giac-2.js |
| formRestore | 7277 | 8 | — | 0110-giac-2.js |
| formRemember | 7286 | 19 | — | 0110-giac-2.js |
| keepDraft | 7308 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7313 | 5 | — | 0110-giac-2.js |
| formStep | 7319 | 14 | — | 0110-giac-2.js |
| formClear | 7333 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7344 | 23 | — | 0110-giac-2.js |
| matrixCells | 7368 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7378 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7391 | 8 | — | 0110-giac-2.js |
| tableIn | 7408 | 18 | — | 0110-giac-2.js |
| splitRow | 7426 | 1 | — | 0110-giac-2.js |
| pasteValue | 7442 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7450 | 10 | — | 0110-giac-2.js |
| pastedValues | 7461 | 7 | — | 0110-giac-2.js |
| pastedCells | 7469 | 8 | — | 0110-giac-2.js |
| pasteText | 7479 | 6 | — | 0110-giac-2.js |
| clipApi | 7488 | 1 | — | 0110-giac-2.js |
| clipShow | 7491 | 4 | — | 0110-giac-2.js |
| clipLook | 7495 | 8 | — | 0110-giac-2.js |
| clipPaste | 7503 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7516 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7585 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7594 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7623 | 27 | — | 0110-giac-2.js |
| parseBlock | 7651 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7665 | 21 | — | 0110-giac-2.js |
| formPaste | 7686 | 28 | — | 0110-giac-2.js |
| splitTop | 7716 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7727 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7770 | 9 | — | 0110-giac-2.js |
| hasX | 7785 | 1 | — | 0110-giac-2.js |
| r6 | 7786 | 1 | — | 0110-giac-2.js |
| eqVars | 7787 | 4 | — | 0110-giac-2.js |
| formGraphable | 7791 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7811 | 12 | — | 0110-giac-2.js |
| around | 7823 | 1 | — | 0110-giac-2.js |
| pairText | 7824 | 1 | — | 0110-giac-2.js |
| formGraph | 7825 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7909 | 11 | — | 0120-giac-3.js |
| plotSystem | 7921 | 15 | — | 0120-giac-3.js |
| matrixRows | 7947 | 15 | — | 0120-giac-3.js |
| graphRoute | 7962 | 39 | — | 0120-giac-3.js |
| graphOf | 8001 | 23 | — | 0120-giac-3.js |
| graphLabel | 8025 | 2 | — | 0120-giac-3.js |
| plottable | 8032 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8041 | 1 | — | 0120-giac-3.js |
| beforeClose | 8043 | 4 | — | 0120-giac-3.js |
| selectBox | 8049 | 17 | — | 0120-giac-3.js |
| firstPart | 8068 | 1 | — | 0120-giac-3.js |
| referenceParts | 8082 | 1 | — | 0120-giac-3.js |
| referenceText | 8083 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8084 | 1 | — | 0120-giac-3.js |
| lineRefs | 8086 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8087 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8114 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8136 | 1 | — | 0120-giac-3.js |
| asValue | 8139 | 1 | — | 0120-giac-3.js |
| refsPut | 8141 | 23 | — | 0120-giac-3.js |
| putAns | 8170 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8181 | 1 | — | 0120-giac-3.js |
| isOwnName | 8192 | 1 | — | 0120-giac-3.js |
| ansApart | 8193 | 1 | — | 0120-giac-3.js |
| ansFixed | 8194 | 12 | — | 0120-giac-3.js |
| ansNot | 8206 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8220 | 1 | — | 0120-giac-3.js |
| hasConstant | 8253 | 4 | — | 0120-giac-3.js |
| rowValue | 8258 | 9 | — | 0120-giac-3.js |
| insertText | 8271 | 1 | — | 0120-giac-3.js |
| wrapValue | 8272 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8275 | 7 | — | 0120-giac-3.js |
| roundHowText | 8283 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8289 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8295 | 1 | — | 0120-giac-3.js |
| sureZeros | 8300 | 5 | — | 0120-giac-3.js |
| farFrom | 8306 | 8 | — | 0120-giac-3.js |
| halfUlp | 8315 | 1 | — | 0120-giac-3.js |
| keptValue | 8323 | 10 | — | 0120-giac-3.js |
| applyUnc | 8335 | 1 | — | 0120-giac-3.js |
| settlePM | 8340 | 1 | — | 0120-giac-3.js |
| settleUnc | 8345 | 23 | — | 0120-giac-3.js |
| pmRight | 8385 | 1 | — | 0120-giac-3.js |
| lossKind | 8386 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8401 | 1 | — | 0120-giac-3.js |
| lossFound | 8405 | 18 | — | 0120-giac-3.js |
| settleLoss | 8425 | 35 | — | 0120-giac-3.js |
| lossPreview | 8462 | 6 | — | 0120-giac-3.js |
| decParts | 8470 | 1 | — | 0120-giac-3.js |
| sigDigits | 8472 | 1 | — | 0120-giac-3.js |
| roundSig | 8474 | 1 | — | 0120-giac-3.js |
| decAgree | 8476 | 1 | — | 0120-giac-3.js |
| curPrecision | 8478 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8482 | 1 | — | 0120-giac-3.js |
| ansBack | 8498 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8516 | 1 | — | 0120-giac-3.js |
| bigGet | 8522 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8525 | 1 | — | 0120-giac-3.js |
| bigTried | 8526 | 1 | — | 0120-giac-3.js |
| hpGet | 8527 | 1 | — | 0120-giac-3.js |
| selUnc | 8531 | 5 | — | 0120-giac-3.js |
| lineUsable | 8537 | 1 | — | 0120-giac-3.js |
| refApprox | 8539 | 7 | — | 0120-giac-3.js |
| refineRefs | 8550 | 36 | — | 0120-giac-3.js |
| askExact | 8596 | 8 | — | 0120-giac-3.js |
| askValue | 8604 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8618 | 23 | — | 0120-giac-3.js |
| knowSure | 8643 | 26 | — | 0120-giac-3.js |
| sureRefs | 8670 | 6 | — | 0120-giac-3.js |
| lineAgain | 8681 | 1 | — | 0120-giac-3.js |
| ungrouped | 8682 | 1 | — | 0120-giac-3.js |
| bigExact | 8683 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8724 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8736 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8742 | 4 | — | 0120-giac-3.js |
| insertResult | 8747 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8786 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8795 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8797 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8803 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8804 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8812 | 1 | — | 0120-giac-3.js |
| renderHistory | 8820 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8859 | 4 | — | 0120-giac-3.js |
| drawOlder | 8863 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8878 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8882 | 12 | — | 0120-giac-3.js |
| historyItem | 8895 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8958 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8984 | 16 | — | 0120-giac-3.js |
| oneItems | 9007 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9008 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9009 | 11 | — | 0120-giac-3.js |
| oneLines | 9020 | 14 | — | 0120-giac-3.js |
| edgeFade | 9036 | 6 | — | 0120-giac-3.js |
| fadeSel | 9046 | 1 | — | 0120-giac-3.js |
| fadesIn | 9047 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9060 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9072 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9103 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9155 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9156 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9164 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9199 | 1 | — | 0120-giac-3.js |
| historyMenu | 9200 | 93 | — | 0120-giac-3.js |
| functionOfX | 9296 | 8 | — | 0120-giac-3.js |
| outerParens | 9305 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9324 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9383 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9393 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9403 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9416 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9421 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9433 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9435 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9448 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9451 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9471 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9477 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9478 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9485 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9515 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9516 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9520 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9538 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9656 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9704 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9895 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9957 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9992 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10013 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11127 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11141 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11144 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11150 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11151 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11168 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11173 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11185 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11195 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11257 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11297 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11430 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11472 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11479 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11480 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11492 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11493 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11494 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11495 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11501 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11527 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11541 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11548 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11564 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11633 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11675 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11684 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11693 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11702 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11712 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11728 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11736 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11742 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11758 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11763 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11775 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11776 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11778 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11781 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11787 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11800 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11801 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11803 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11810 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11828 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11839 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11844 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11865 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11875 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11885 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11892 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11900 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11901 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11950 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11954 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11964 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12013 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12031 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12032 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12033 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12034 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12037 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12042 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12049 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12052 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12065 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12067 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12078 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12086 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12114 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12116 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12130 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12146 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12180 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12194 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12201 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12202 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12214 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12219 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12381 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12391 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12409 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12418 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12439 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12445 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12466 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12472 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12482 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12497 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12529 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12534 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12573 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12603 | 4 | — | 0150-a-line-of-the.js |
| layers | 12607 | 17 | — | 0150-a-line-of-the.js |
| panel | 12626 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12671 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12746 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12754 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12771 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12822 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12852 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12879 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12884 | 14 | — | 0160-examples.js |
| runStarter | 12898 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12908 | 1 | — | 0160-examples.js |
| useExample | 13050 | 4 | — | 0160-examples.js |
| openExamples | 13054 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13090 | 8 | — | 0170-catalogs.js |
| readCatalog | 13098 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13163 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13171 | 7 | — | 0170-catalogs.js |
| catName | 13219 | 1 | — | 0170-catalogs.js |
| openCatalog | 13389 | 68 | — | 0170-catalogs.js |
| localName | 13462 | 8 | — | 0170-catalogs.js |
| catalogRow | 13470 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13510 | 6 | — | 0170-catalogs.js |
| argSep | 13518 | 1 | — | 0170-catalogs.js |
| syntaxText | 13519 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13530 | 4 | — | 0170-catalogs.js |
| useItem | 13534 | 5 | — | 0170-catalogs.js |
| unitText | 13577 | 5 | — | 0170-catalogs.js |
| loadSugData | 13582 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13589 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13617 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13633 | 15 | — | 0170-catalogs.js |
| unitsIn | 13650 | 14 | — | 0170-catalogs.js |
| unitNote | 13664 | 1 | — | 0170-catalogs.js |
| conversionChips | 13694 | 13 | — | 0170-catalogs.js |
| nameChips | 13709 | 40 | — | 0170-catalogs.js |
| unitCategory | 13750 | 4 | — | 0170-catalogs.js |
| showSuggest | 13754 | 11 | — | 0170-catalogs.js |
| applySuggest | 13766 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13793 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13835 | 62 | — | 0170-catalogs.js |
| argContext | 13903 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13921 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13958 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13990 | 1 | — | 0180-plot.js |
| topParts | 13992 | 12 | — | 0180-plot.js |
| topEquals | 14005 | 9 | — | 0180-plot.js |
| polarText | 14015 | 1 | — | 0180-plot.js |
| lineItems | 14017 | 28 | — | 0180-plot.js |
| equal2dKey | 14049 | 1 | — | 0180-plot.js |
| equal2dFor | 14050 | 9 | — | 0180-plot.js |
| plotItems | 14059 | 7 | — | 0180-plot.js |
| itemDefines | 14069 | 1 | — | 0180-plot.js |
| boxKind | 14084 | 1 | — | 0180-plot.js |
| tRange | 14086 | 1 | — | 0180-plot.js |
| sampleCurve | 14088 | 28 | — | 0180-plot.js |
| marchCells | 14118 | 48 | — | 0180-plot.js |
| gridAxis | 14166 | 1 | — | 0180-plot.js |
| computeImplicit | 14168 | 50 | — | 0180-plot.js |
| implicitWindow | 14219 | 8 | — | 0180-plot.js |
| shownExpr | 14230 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14242 | 1 | — | 0190-sliders.js |
| fkLetters | 14245 | 4 | — | 0190-sliders.js |
| sliderLetters | 14249 | 10 | — | 0190-sliders.js |
| withSliders | 14260 | 4 | — | 0190-sliders.js |
| sliderOf | 14267 | 9 | — | 0190-sliders.js |
| sliderSet | 14276 | 5 | — | 0190-sliders.js |
| sliderValues | 14281 | 5 | — | 0190-sliders.js |
| sliderShown | 14286 | 1 | — | 0190-sliders.js |
| sliderBox | 14289 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14417 | 22 | — | 0190-sliders.js |
| sliderGif | 14441 | 39 | — | 0190-sliders.js |
| frameWithBand | 14481 | 12 | — | 0190-sliders.js |
| closedCurve | 14495 | 6 | — | 0190-sliders.js |
| selfCrossings | 14507 | 35 | — | 0190-sliders.js |
| crossesItself | 14542 | 40 | — | 0190-sliders.js |
| polarCover | 14591 | 42 | — | 0190-sliders.js |
| overlapShare | 14633 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14673 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14704 | 1 | — | 0190-sliders.js |
| curveValue | 14705 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14726 | 23 | — | 0190-sliders.js |
| computeCurves | 14749 | 12 | — | 0190-sliders.js |
| curvesBox | 14762 | 8 | — | 0190-sliders.js |
| drawCurves | 14770 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14790 | 10 | — | 0190-sliders.js |
| openPlot | 14800 | 213 | — | 0190-sliders.js |
| openPlotWith | 15021 | 30 | — | 0190-sliders.js |
| askEngine | 15056 | 4 | — | 0190-sliders.js |
| askNumber | 15065 | 4 | — | 0190-sliders.js |
| askText | 15071 | 1 | — | 0190-sliders.js |
| withoutC | 15075 | 8 | — | 0190-sliders.js |
| applyPending | 15084 | 45 | — | 0190-sliders.js |
| compute | 15129 | 98 | — | 0190-sliders.js |
| autoView | 15227 | 50 | — | 0190-sliders.js |
| ctlRoom | 15278 | 4 | — | 0190-sliders.js |
| withoutRoom | 15283 | 5 | — | 0190-sliders.js |
| gifRoom | 15289 | 5 | — | 0190-sliders.js |
| niceStep | 15294 | 6 | — | 0190-sliders.js |
| fmt | 15301 | 7 | — | 0190-sliders.js |
| gridValues | 15310 | 8 | — | 0190-sliders.js |
| viewOk | 15319 | 4 | — | 0190-sliders.js |
| draw | 15323 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15434 | 27 | — | 0190-sliders.js |
| shortValue | 15463 | 10 | — | 0190-sliders.js |
| zoom | 15473 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15504 | 134 | — | 0190-sliders.js |
| showPoint | 15638 | 22 | — | 0190-sliders.js |
| setItems | 15661 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15693 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15741 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15742 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15747 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15763 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15767 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15768 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15783 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15812 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15826 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15851 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15925 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15937 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15951 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15957 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15966 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15992 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16010 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16034 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16046 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16055 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16058 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16060 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16068 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16088 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16111 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16121 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16135 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16163 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16169 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16192 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16194 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16214 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16237 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16243 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16250 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16272 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16303 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16309 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16319 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16351 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16371 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16373 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16383 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16401 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16409 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16416 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16433 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16445 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16458 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16460 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16465 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16471 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16472 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16474 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16475 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16482 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16492 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16500 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16552 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16557 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16565 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16580 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16612 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16681 | 65 | — | 0230-area.js |
| syncAreaBox | 16747 | 8 | — | 0230-area.js |
| setAreaOpen | 16757 | 11 | — | 0230-area.js |
| revToggled | 16770 | 11 | — | 0230-area.js |
| revFailed | 16789 | 6 | — | 0230-area.js |
| revLit | 16795 | 1 | — | 0230-area.js |
| revTo3d | 16796 | 25 | — | 0230-area.js |
| revHint | 16823 | 13 | — | 0230-area.js |
| revReady | 16838 | 7 | — | 0230-area.js |
| buildShapes | 16849 | 27 | — | 0230-area.js |
| buildShapes2d | 16876 | 1 | — | 0230-area.js |
| drawShape2d | 16879 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16891 | 23 | — | 0230-area.js |
| areaG | 16914 | 1 | — | 0230-area.js |
| areaTyped | 16918 | 1 | — | 0230-area.js |
| areaPairChanged | 16919 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16991 | 16 | — | 0230-area.js |
| findCrossings | 17011 | 44 | — | 0230-area.js |
| crossingsOver | 17058 | 12 | — | 0230-area.js |
| niceNumber | 17072 | 14 | — | 0230-area.js |
| short | 17086 | 1 | — | 0230-area.js |
| splitRoots | 17088 | 8 | — | 0230-area.js |
| computeArea | 17099 | 12 | — | 0230-area.js |
| areaNotDrawn | 17112 | 10 | — | 0230-area.js |
| areaKey | 17123 | 4 | — | 0230-area.js |
| showAreaMode | 17127 | 7 | — | 0230-area.js |
| setAreaMode | 17134 | 11 | — | 0230-area.js |
| revealArea | 17146 | 9 | — | 0230-area.js |
| computeAreaOnly | 17156 | 95 | — | 0230-area.js |
| seriesY | 17253 | 11 | — | 0230-area.js |
| drawArea | 17264 | 88 | — | 0230-area.js |
| fmtK | 17353 | 5 | — | 0230-area.js |
| revState | 17359 | 4 | — | 0230-area.js |
| revUndoable | 17363 | 12 | — | 0230-area.js |
| revRestore | 17375 | 7 | — | 0230-area.js |
| revOpen | 17383 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17402 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17403 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17405 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17410 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17422 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17425 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17438 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17453 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17502 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17509 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17516 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17527 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17550 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17571 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17585 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17595 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17599 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17654 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17656 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17802 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17829 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17920 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18066 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18098 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18111 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18127 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18128 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18130 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18142 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18155 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18162 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18166 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18177 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18383 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18400 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18566 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18584 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18587 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18611 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18631 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18638 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18663 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18676 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18742 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18855 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18890 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18903 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18933 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18955 | 1 | — | 0260-volume.js |
| shapeTo3d | 18957 | 7 | — | 0260-volume.js |
| buildVolume3d | 18964 | 146 | — | 0260-volume.js |
| volumeAuto | 19112 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19124 | 7 | — | 0260-volume.js |
| drawSphere | 19133 | 26 | — | 0260-volume.js |
| clearVolume | 19160 | 8 | — | 0260-volume.js |
| setVolumeShade | 19170 | 15 | — | 0260-volume.js |
| solidNow | 19193 | 7 | — | 0260-volume.js |
| showSolidValues | 19200 | 17 | — | 0260-volume.js |
| solidRefresh | 19218 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19223 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19230 | 30 | — | 0260-volume.js |
| volumeSetup | 19261 | 10 | — | 0260-volume.js |
| realRegion | 19281 | 10 | — | 0260-volume.js |
| findRealRegion | 19291 | 58 | — | 0260-volume.js |
| signChanges | 19350 | 9 | — | 0260-volume.js |
| polar | 19359 | 1 | — | 0260-volume.js |
| regionExpr | 19362 | 6 | — | 0260-volume.js |
| regionNumeric | 19370 | 10 | — | 0260-volume.js |
| regionDigits | 19381 | 1 | — | 0260-volume.js |
| regionExact | 19387 | 1 | — | 0260-volume.js |
| regionIntegral | 19390 | 8 | — | 0260-volume.js |
| aboutValue | 19399 | 1 | — | 0260-volume.js |
| computeVolume | 19402 | 32 | — | 0260-volume.js |
| encOffer | 19437 | 9 | — | 0260-volume.js |
| computeSurface | 19448 | 71 | — | 0260-volume.js |
| encD | 19542 | 1 | — | 0260-volume.js |
| encGrid | 19544 | 5 | — | 0260-volume.js |
| encParts | 19550 | 22 | — | 0260-volume.js |
| encEdge | 19574 | 14 | — | 0260-volume.js |
| nearSimples | 19589 | 12 | — | 0260-volume.js |
| nearSimple | 19601 | 1 | — | 0260-volume.js |
| shiftSq | 19603 | 1 | — | 0260-volume.js |
| encValues | 19605 | 1 | — | 0260-volume.js |
| encRound | 19607 | 39 | — | 0260-volume.js |
| encRect | 19648 | 33 | — | 0260-volume.js |
| encSum | 19683 | 28 | — | 0260-volume.js |
| encNumeric | 19713 | 6 | — | 0260-volume.js |
| encText | 19720 | 12 | — | 0260-volume.js |
| encExpr | 19734 | 13 | — | 0260-volume.js |
| encIntegral | 19749 | 20 | — | 0260-volume.js |
| encRegion | 19772 | 34 | — | 0260-volume.js |
| computeEnclosed | 19807 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19897 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19898 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19911 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19923 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19944 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19946 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20046 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20119 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20136 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20136 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20138 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20146 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20161 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20169 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20175 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20210 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20220 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20232 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20316 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20322 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20331 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20410 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20412 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20421 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20446 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20477 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20543 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20563 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20576 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20587 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20588 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20594 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20694 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20708 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20709 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20715 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20739 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20748 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20783 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20790 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20793 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20800 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20818 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20825 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20853 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20860 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20865 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20866 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21056 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21069 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21119 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21127 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21143 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21177 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21195 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21196 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21203 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21209 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21221 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21226 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21241 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21260 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21281 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21331 | 10 | — | 0290-3d-plot-1.js |
| labText | 21342 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21345 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21346 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21357 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21372 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21377 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21396 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21411 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21440 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21442 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21444 | 1 | — | 0290-3d-plot-1.js |
| digits | 21446 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21456 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21460 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21467 | 29 | — | 0290-3d-plot-1.js |
| digText | 21497 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21506 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21508 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21510 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21514 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21526 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21606 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21615 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21631 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21638 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21811 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21838 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21867 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21888 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21900 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21913 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21926 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21984 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21987 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22016 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22094 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22125 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22166 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22211 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22218 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22224 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22233 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22238 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22244 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22245 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22246 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22250 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22251 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22252 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22260 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22312 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22336 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22393 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22423 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22456 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22480 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22487 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22546 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22553 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22764 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22783 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22826 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22829 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22830 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22832 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22836 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22842 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22957 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23006 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23026 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23161 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23174 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23231 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23352 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23517 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23560 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23761 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23782 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23784 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23795 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23814 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23845 | 1 | — | 0310-3d-plot-3.js |
| pp | 23847 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23850 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23857 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23867 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23874 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23912 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23952 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23960 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23967 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23997 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23999 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24006 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24023 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24037 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24112 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24227 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24297 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24326 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24379 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24404 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24463 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24475 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24727 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24731 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25518 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25531 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25552 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25583 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25803 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25804 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25806 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25816 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25822 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25828 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25840 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25853 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25886 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25900 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25920 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25943 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25967 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25987 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26004 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26009 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26015 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26029 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26030 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26047 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26073 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26087 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26111 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26124 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26151 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26694 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26700 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26704 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26705 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26706 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26712 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26731 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26789 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26793 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26799 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26807 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26820 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27025 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27082 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27085 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27088 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27089 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27090 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27116 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27123 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27135 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27144 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27164 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27187 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27193 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27197 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27216 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27254 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27298 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27332 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27334 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27335 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27341 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27343 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27355 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27368 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27380 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27391 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27410 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27423 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27445 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27452 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27464 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27469 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27514 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27542 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27557 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27605 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27853 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27878 | 14 | — | 0380-user-definitions.js |
| noteNames | 27893 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27912 | 8 | — | 0380-user-definitions.js |
| noArgument | 27921 | 1 | — | 0380-user-definitions.js |
| savedForm | 27923 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27928 | 30 | — | 0380-user-definitions.js |
| renameDef | 27962 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27973 | 5 | — | 0380-user-definitions.js |
| defsNow | 28011 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28017 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28033 | 1 | — | 0380-user-definitions.js |
| openDefs | 28034 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28189 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28197 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28216 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28244 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28254 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28255 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28264 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28275 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28285 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28329 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28350 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28362 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28375 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28388 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28389 | 28 | — | 0400-history-search-selection.js |
| selKey | 28422 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28423 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28447 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28472 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28480 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28509 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28517 | 12 | — | 0400-history-search-selection.js |
| selMore | 28529 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28602 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28607 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28619 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28620 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28636 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28645 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28675 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28689 | 7 | — | 0410-memory-keys.js |
| showMemory | 28696 | 10 | — | 0410-memory-keys.js |
| memOp | 28712 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28731 | 1 | — | 0410-memory-keys.js |
| memRecall | 28740 | 3 | — | 0410-memory-keys.js |
| memAdd | 28745 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28815 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28829 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28846 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28851 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28868 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28878 | 5 | — | 0420-what-is-new.js |
| CARDS | 28885 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28893 | 5 | — | 0420-what-is-new.js |
| closeNews | 28900 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28901 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28945 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28968 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28969 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28972 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28983 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28985 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29014 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29024 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29029 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29038 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29088 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29090 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29106 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29116 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29126 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29134 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29136 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29157 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29179 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29197 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29206 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29223 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29226 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29232 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29241 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29251 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29262 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29287 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29291 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29298 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29319 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29320 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29334 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29340 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29346 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29361 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29465 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29472 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29500 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29506 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29515 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29522 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29529 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29531 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29537 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29542 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29547 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29548 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29549 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29558 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29563 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29574 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29581 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29605 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29608 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29625 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29656 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29663 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29666 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29669 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29673 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29684 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29703 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29925 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29942 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29944 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29952 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29956 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29963 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29972 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29979 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29986 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30009 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30010 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30014 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30026 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30040 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30102 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30135 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30222 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30235 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30272 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30274 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30276 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30279 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30286 | 1 | — | 0440-everyday-calculations.js |
| grown | 30289 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30291 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30370 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30372 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30411 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30421 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30442 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30460 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30464 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30523 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30533 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30543 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30641 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30715 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30764 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30841 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30885 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30895 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30955 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30964 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30986 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30992 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31038 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31053 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31057 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31063 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31069 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31116 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31132 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31134 | 5 | — | 0460-statistics-1.js |
| statNum | 31140 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31155 | 5 | — | 0460-statistics-1.js |
| statVal | 31164 | 4 | — | 0460-statistics-1.js |
| statPlain | 31176 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31187 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31199 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31211 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31224 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31231 | 4 | — | 0460-statistics-1.js |
| statMedian | 31241 | 1 | — | 0460-statistics-1.js |
| statSum | 31245 | 5 | — | 0460-statistics-1.js |
| statOne | 31251 | 17 | — | 0460-statistics-1.js |
| allSame | 31271 | 1 | — | 0460-statistics-1.js |
| statLine | 31274 | 17 | — | 0460-statistics-1.js |
| statR2 | 31293 | 10 | — | 0460-statistics-1.js |
| statModels | 31304 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31421 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31435 | 1 | — | 0460-statistics-1.js |
| notePut | 31436 | 1 | — | 0460-statistics-1.js |
| noteSum | 31437 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31438 | 21 | — | 0460-statistics-1.js |
| slipKey | 31487 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31489 | 155 | — | 0460-statistics-1.js |
| importDecode | 31659 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31677 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31698 | 7 | — | 0460-statistics-1.js |
| importParse | 31706 | 33 | — | 0460-statistics-1.js |
| importFailText | 31739 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31752 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31767 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31843 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31867 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31873 | 2 | — | 0460-statistics-1.js |
| noteWord | 31877 | 1 | — | 0460-statistics-1.js |
| noteUses | 31879 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31893 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32582 | 9 | — | 0470-statistics-2.js |
| DISTS | 32592 | 7 | — | 0470-statistics-2.js |
| distCheck | 32601 | 7 | — | 0470-statistics-2.js |
| distPdf | 32609 | 14 | — | 0470-statistics-2.js |
| distMoments | 32644 | 7 | — | 0470-statistics-2.js |
| distRange | 32651 | 8 | — | 0470-statistics-2.js |
| distExpr | 32665 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32682 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32725 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32753 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32769 | 8 | — | 0470-statistics-2.js |
| tickNum | 32777 | 1 | — | 0470-statistics-2.js |
| binStep | 32781 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32792 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32794 | 1 | — | 0470-statistics-2.js |
| statsNow | 32800 | 1 | — | 0470-statistics-2.js |
| statsWith | 32807 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32819 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32842 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32856 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33607 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33613 | 5 | — | 0470-statistics-2.js |
| unitKind | 33631 | 1 | — | 0470-statistics-2.js |
| convUnits | 33634 | 1 | — | 0470-statistics-2.js |
| unitShort | 33636 | 1 | — | 0470-statistics-2.js |
| unitName | 33638 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33640 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33641 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33643 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33645 | 4 | — | 0470-statistics-2.js |
| plainText | 33655 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33657 | 6 | — | 0470-statistics-2.js |
| currencySign | 33664 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33671 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33673 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33676 | 1 | — | 0470-statistics-2.js |
| unitParts | 33678 | 13 | — | 0470-statistics-2.js |
| unitWords | 33692 | 1 | — | 0470-statistics-2.js |
| unitFind | 33694 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33716 | 33 | — | 0470-statistics-2.js |
| openConverter | 33751 | 5 | — | 0470-statistics-2.js |
| convertPane | 33763 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33770 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34231 | 1 | — | 0480-tools-1.js |
| toolMatches | 34232 | 6 | — | 0480-tools-1.js |
| toolTexts | 34243 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34256 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34265 | 4 | — | 0480-tools-1.js |
| toolMoment | 34274 | 1 | — | 0480-tools-1.js |
| toolCopy | 34275 | 1 | — | 0480-tools-1.js |
| toolKeep | 34276 | 1 | — | 0480-tools-1.js |
| toolMemo | 34278 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34279 | 1 | — | 0480-tools-1.js |
| itApi | 34280 | 8 | — | 0480-tools-1.js |
| loadCAD | 34289 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34295 | 4 | — | 0480-tools-1.js |
| cadApi | 34299 | 12 | — | 0480-tools-1.js |
| openCAD | 34311 | 4 | — | 0480-tools-1.js |
| pickCad | 34317 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34342 | 8 | — | 0480-tools-1.js |
| cadArrived | 34350 | 26 | — | 0480-tools-1.js |
| loadAR | 34377 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34380 | 4 | — | 0480-tools-1.js |
| arApi | 34386 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34393 | 3 | — | 0480-tools-1.js |
| loadTech | 34399 | 4 | — | 0480-tools-1.js |
| jsonOf | 34403 | 1 | — | 0480-tools-1.js |
| techApi | 34404 | 23 | — | 0480-tools-1.js |
| openTech | 34427 | 3 | — | 0480-tools-1.js |
| openToolLine | 34431 | 1 | — | 0480-tools-1.js |
| itKindOf | 34436 | 17 | — | 0480-tools-1.js |
| itWork | 34453 | 4 | — | 0480-tools-1.js |
| itPreview | 34458 | 8 | — | 0480-tools-1.js |
| itCommit | 34467 | 13 | — | 0480-tools-1.js |
| updateItBand | 34483 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34499 | 3 | — | 0480-tools-1.js |
| useTool | 34502 | 11 | — | 0480-tools-1.js |
| toolRow | 34513 | 5 | — | 0480-tools-1.js |
| openTools | 34518 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34584 | 2 | — | 0480-tools-1.js |
| PV | 34587 | 23 | — | 0480-tools-1.js |
| PHYS | 34612 | 146 | — | 0480-tools-1.js |
| sigDigits | 34759 | 8 | — | 0480-tools-1.js |
| sigRound | 34771 | 17 | — | 0480-tools-1.js |
| unitShow | 34789 | 1 | — | 0480-tools-1.js |
| supNum | 34790 | 1 | — | 0480-tools-1.js |
| unitDim | 34793 | 8 | — | 0480-tools-1.js |
| closedExpr | 34804 | 1 | — | 0480-tools-1.js |
| physValue | 34805 | 16 | — | 0480-tools-1.js |
| physParse | 34822 | 6 | — | 0480-tools-1.js |
| physAsk | 34841 | 1 | — | 0480-tools-1.js |
| physGate | 34843 | 21 | — | 0480-tools-1.js |
| physSolve | 34864 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34916 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35113 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35114 | 1 | — | 0480-tools-1.js |
| prRng | 35117 | 5 | — | 0480-tools-1.js |
| prGcd | 35122 | 1 | — | 0480-tools-1.js |
| prQ | 35123 | 1 | — | 0480-tools-1.js |
| prQtext | 35124 | 1 | — | 0480-tools-1.js |
| prPoly | 35127 | 9 | — | 0480-tools-1.js |
| prMake | 35137 | 75 | — | 0480-tools-1.js |
| prSteps | 35213 | 1 | — | 0480-tools-1.js |
| prAsk | 35214 | 6 | — | 0480-tools-1.js |
| prAnswer | 35221 | 8 | — | 0480-tools-1.js |
| prParts | 35230 | 7 | — | 0480-tools-1.js |
| prJudge | 35238 | 23 | — | 0480-tools-1.js |
| prHint | 35262 | 11 | — | 0480-tools-1.js |
| prRedo | 35273 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35274 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35275 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35279 | 2 | — | 0480-tools-1.js |
| prIsIT | 35281 | 1 | — | 0480-tools-1.js |
| prSub | 35282 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35283 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35284 | 76 | — | 0480-tools-1.js |
| prAskIT | 35360 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35386 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35398 | 18 | — | 0480-tools-1.js |
| prHintIT | 35417 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35445 | 32 | — | 0480-tools-1.js |
| itGoName | 35593 | 6 | — | 0490-tools-2.js |
| itGo | 35599 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35604 | 23 | — | 0490-tools-2.js |
| openITIndex | 35627 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35641 | 13 | — | 0490-tools-2.js |
| prPrint | 35654 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35664 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35774 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35858 | 1 | — | 0490-tools-2.js |
| cardOf | 35867 | 1 | — | 0490-tools-2.js |
| levelName | 35868 | 1 | — | 0490-tools-2.js |
| openLearn | 35869 | 30 | — | 0490-tools-2.js |
| cardGraph | 35900 | 37 | — | 0490-tools-2.js |
| cardExample | 35941 | 18 | — | 0490-tools-2.js |
| cardSection | 35959 | 1 | — | 0490-tools-2.js |
| symLearned | 35976 | 1 | — | 0490-tools-2.js |
| symDictInto | 35977 | 25 | — | 0490-tools-2.js |
| symExample | 36006 | 7 | — | 0490-tools-2.js |
| symSlider | 36014 | 28 | — | 0490-tools-2.js |
| openSymCard | 36043 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36070 | 33 | — | 0490-tools-2.js |
| openCard | 36104 | 34 | — | 0490-tools-2.js |
| autoArgs | 36139 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36140 | 27 | — | 0490-tools-2.js |
| keyWhere | 36171 | 8 | — | 0490-tools-2.js |
| howShown | 36179 | 1 | — | 0490-tools-2.js |
| howGo | 36180 | 1 | — | 0490-tools-2.js |
| howRow | 36181 | 9 | — | 0490-tools-2.js |
| cardForLine | 36191 | 24 | — | 0490-tools-2.js |
| cardKeys | 36216 | 1 | — | 0490-tools-2.js |
| cardHow | 36221 | 7 | — | 0490-tools-2.js |
| lsE | 36229 | 1 | — | 0490-tools-2.js |
| lsS | 36230 | 1 | — | 0490-tools-2.js |
| ownText | 36232 | 1 | — | 0490-tools-2.js |
| lessonFill | 36243 | 10 | — | 0490-tools-2.js |
| prHow | 36255 | 1 | — | 0490-tools-2.js |
| unitSheet | 36258 | 10 | — | 0490-tools-2.js |
| newestLine | 36271 | 1 | — | 0490-tools-2.js |
| openToolId | 36272 | 1 | — | 0490-tools-2.js |
| open3dTry | 36273 | 7 | — | 0490-tools-2.js |
| needLine | 36280 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36281 | 36 | — | 0490-tools-2.js |
| openAppCard | 36317 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36336 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36341 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36349 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36361 | 8 | — | 0500-lists.js |
| openLists | 36369 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36393 | 2 | — | 0510-result-actions.js |
| copyActs | 36395 | 1 | — | 0510-result-actions.js |
| valueSheet | 36396 | 6 | — | 0510-result-actions.js |
| resultSheet | 36410 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36423 | 7 | — | 0510-result-actions.js |
| keepResult | 36438 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36448 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36624 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36832 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36874 | 1 | — | 0520-settings.js |
| updateChips | 36875 | 12 | — | 0520-settings.js |
| fitBar | 36895 | 6 | — | 0520-settings.js |
| fitEntry | 36920 | 27 | — | 0520-settings.js |
| fieldInSight | 36949 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36959 | 10 | — | 0520-settings.js |
| precisionOther | 36970 | 6 | — | 0520-settings.js |
| cycle | 36976 | 7 | — | 0520-settings.js |
| quickNow | 36987 | 1 | — | 0520-settings.js |
| quickSheet | 36988 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37010 | 6 | — | 0520-settings.js |
| saveSettings | 37021 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37039 | 5 | — | 0530-about.js |
| shareApp | 37045 | 6 | — | 0530-about.js |
| sendFeedback | 37053 | 9 | — | 0530-about.js |
| openAbout | 37062 | 51 | — | 0530-about.js |
| loadLicenses | 37114 | 10 | — | 0530-about.js |
| openLicenses | 37124 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37153 | 1 | — | 0540-pro.js |
| proPrompt | 37159 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37196 | 5 | — | 0540-pro.js |
| openTerms | 37204 | 1 | — | 0540-pro.js |
| cautionLine | 37210 | 4 | — | 0540-pro.js |
| joinSentences | 37215 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37220 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37232 | 1 | — | 0540-pro.js |
| PRO_LINE | 37234 | 24 | — | 0540-pro.js |
| PRO_INFO | 37259 | 32 | — | 0540-pro.js |
| proFeatures | 37295 | 7 | — | 0540-pro.js |
| proIco | 37325 | 6 | — | 0540-pro.js |
| freeFeatures | 37332 | 6 | — | 0540-pro.js |
| openPro | 37338 | 7 | — | 0540-pro.js |
| proStrip | 37349 | 18 | — | 0540-pro.js |
| fillPro | 37367 | 78 | — | 0540-pro.js |
| buyPro | 37445 | 4 | — | 0540-pro.js |
| restorePro | 37449 | 5 | — | 0540-pro.js |
| proChanged | 37455 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37471 | 30 | — | 0550-export.js |
| plainNumber | 37506 | 4 | — | 0550-export.js |
| clearHistImport | 37518 | 4 | histImport | 0550-export.js |
| importHistory | 37522 | 6 | histImport | 0550-export.js |
| csvContext | 37543 | 6 | — | 0550-export.js |
| readContext | 37549 | 13 | — | 0550-export.js |
| mapSnapshot | 37562 | 1 | — | 0550-export.js |
| fitFormOk | 37567 | 1 | — | 0550-export.js |
| histArith | 37568 | 1 | — | 0550-export.js |
| histValueOk | 37569 | 1 | — | 0550-export.js |
| saysExact | 37572 | 1 | — | 0550-export.js |
| keptValueOk | 37573 | 1 | — | 0550-export.js |
| histDec | 37581 | 1 | — | 0550-export.js |
| histKindCell | 37589 | 1 | — | 0550-export.js |
| histValueCell | 37597 | 1 | — | 0550-export.js |
| histSolFits | 37600 | 9 | — | 0550-export.js |
| histValueFits | 37612 | 21 | — | 0550-export.js |
| histToolFromFile | 37637 | 15 | — | 0550-export.js |
| exprForm | 37656 | 1 | — | 0550-export.js |
| histKeyExpr | 37657 | 1 | — | 0550-export.js |
| histFromComma | 37659 | 7 | — | 0550-export.js |
| histFromFile | 37670 | 6 | — | 0550-export.js |
| histExprFromFile | 37679 | 4 | — | 0550-export.js |
| histMinute | 37685 | 1 | — | 0550-export.js |
| histFileSame | 37698 | 23 | — | 0550-export.js |
| histAnswerKey | 37724 | 6 | — | 0550-export.js |
| histSameLine | 37733 | 2 | — | 0550-export.js |
| renumberRead | 37739 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37754 | 6 | — | 0550-export.js |
| parseHistoryFile | 37761 | 94 | — | 0550-export.js |
| histCsvKey | 37880 | 1 | — | 0550-export.js |
| readHistoryFile | 37889 | 85 | histPinned | 0550-export.js |
| historyFileText | 37978 | 1 | — | 0550-export.js |
| exportHistory | 37981 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38005 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38010 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38018 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38028 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38034 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38043 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38061 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38091 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38114 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38126 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38137 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38175 | 7 | — | 0570-back-pause.js |
| resetKeys | 38186 | 5 | — | 0570-back-pause.js |
| resetSheet | 38191 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38216 | 12 | — | 0570-back-pause.js |
| undoReady | 38230 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38234 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38236 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38239 | 7 | — | 0570-back-pause.js |
| resetAll | 38246 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38276 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38285 | 23 | — | 0570-back-pause.js |
| defsOf | 38308 | 1 | — | 0570-back-pause.js |
| namesGone | 38310 | 10 | — | 0570-back-pause.js |
| putBackLater | 38323 | 7 | — | 0570-back-pause.js |
| lostSheet | 38332 | 10 | — | 0570-back-pause.js |
| resetUndo | 38342 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38403 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38412 | 4 | — | 0570-back-pause.js |
| plainObj | 38416 | 1 | — | 0570-back-pause.js |
| keptInner | 38418 | 1 | — | 0570-back-pause.js |
| nameOk | 38420 | 1 | — | 0570-back-pause.js |
| textOk | 38421 | 1 | — | 0570-back-pause.js |
| defVarOk | 38422 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38423 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38426 | 2 | — | 0570-back-pause.js |
| backupValue | 38429 | 57 | — | 0570-back-pause.js |
| backupCheck | 38489 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38538 | 4 | — | 0570-back-pause.js |
| utf8Size | 38563 | 10 | — | 0570-back-pause.js |
| megabytes | 38573 | 1 | — | 0570-back-pause.js |
| groupedInt | 38574 | 1 | — | 0570-back-pause.js |
| backupOver | 38576 | 35 | — | 0570-back-pause.js |
| backupData | 38612 | 24 | — | 0570-back-pause.js |
| backupExport | 38636 | 31 | — | 0570-back-pause.js |
| backupSaved | 38668 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38682 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38700 | 13 | — | 0570-back-pause.js |
| backupArrived | 38714 | 7 | — | 0570-back-pause.js |
| backupSheet | 38722 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38752 | 1 | — | 0570-back-pause.js |
| defineEach | 38754 | 13 | — | 0570-back-pause.js |
| backupApply | 38767 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38818 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38819 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38852 | 3 | — | 0580-boot.js |
| activeSkin | 38855 | 1 | — | 0580-boot.js |
| skinFace | 38857 | 6 | — | 0580-boot.js |
| openSettingAt | 38864 | 8 | — | 0580-boot.js |
| openThemes | 38873 | 5 | — | 0580-boot.js |
| closeSkinTip | 38883 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38884 | 21 | skinTip | 0580-boot.js |
| tellBars | 38908 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38918 | 7 | — | 0580-boot.js |
| addKeyHint | 38926 | 4 | — | 0580-boot.js |
| syncKeyHints | 38930 | 6 | — | 0580-boot.js |
| fitKeyHints | 38938 | 13 | — | 0580-boot.js |
| applyTheme | 38952 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38983 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39008 | 19 | — | 0580-boot.js |
| chooseLanguage | 39030 | 5 | — | 0580-boot.js |
| langAutoLabel | 39036 | 5 | — | 0580-boot.js |
| langAutoNote | 39041 | 1 | — | 0580-boot.js |
| setLanguage | 39042 | 25 | — | 0580-boot.js |
| boot | 39091 | 29 | — | 0580-boot.js |
| startupMark | 39125 | 8 | — | 0580-boot.js |
| startEngine | 39133 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

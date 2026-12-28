# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,414、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24804 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32994 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32012 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26224 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5785 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33917 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24548 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27679 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29815 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14874 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36776 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18256 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26894 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23633 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9759 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20939 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35068 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22626 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21711 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18479 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12277 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23425 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31605 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28108 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19043 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34763 | 146 | tools | 0480-tools-1.js |
| revShells | 17735 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17999 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5081 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15578 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12447 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1898 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2893 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1719 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11501 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1905 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2398 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28289 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8874 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2860 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28402 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31884 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1902 | 58 | 2 | keepLine, releaseKept |
| histSel | 1879 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1907 | 8 | 2 | liveCell, liveCellOff |
| page | 2189 | 8 | 2 | setPage, settingsChanged |
| sugData | 13616 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1881 | 5 | 2 | memAdd, memOp |
| backupTip | 38976 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1879 | 4 | 2 | closeNews, showNews |
| fromBand | 1908 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5707 | 4 | 2 | commit, commitWork |
| stopping | 5707 | 4 | 2 | commit, commitWork |
| ansLater | 574 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39041 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1879 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1907 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1978 | 2 | 2 | autoFold, foldKeys |
| refitT | 873 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 958 | 1 | 2 | openSettings, saveSettings |
| livePending | 1906 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3623 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5707 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12936 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13616 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37670 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38284 | 1 | 2 | fileSaved, saveText |
| S | 923 | 81 | 1 | openSettings |
| NF | 990 | 46 | 1 | applyNumFmt |
| commaMode | 990 | 30 | 1 | applyNumFmt |
| engineReady | 3623 | 11 | 1 | startEngine |
| ansNos | 1737 | 10 | 1 | setAnsNos |
| PRO | 1277 | 6 | 1 | proChanged |
| dualKeys | 2398 | 6 | 1 | applyDualKeys |
| keysFolded | 2442 | 6 | 1 | foldKeys |
| rpnKeys | 2353 | 5 | 1 | buildKeypad |
| histTouching | 1921 | 4 | 1 | histTouchEnd |
| digitsSeen | 29231 | 4 | 1 | digitsMark |
| histReveal | 1911 | 3 | 1 | revealHistLine |
| pinch | 2038 | 3 | 1 | bindPinch |
| engineName | 37182 | 3 | 1 | startEngine |
| ansFromPage | 584 | 2 | 1 | setAnsFromPage |
| liveRes | 1906 | 2 | 1 | showPreview |
| progEl | 2570 | 2 | 1 | progBand |
| rpnEl | 2770 | 2 | 1 | rpnPaint |
| previewTimer | 3623 | 2 | 1 | exprChanged |
| busyTimer | 5707 | 2 | 1 | commitWork |
| flashTimer | 6078 | 2 | 1 | flashRecorded |
| iRad | 15989 | 2 | 1 | computeCurveSolid |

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
| renderManual | 449 | 33 | — | 0020-helpers.js |
| manualGo | 482 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 540 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 590 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 851 | 1 | — | 0040-settings.js |
| clampText | 852 | 1 | — | 0040-settings.js |
| textFactor | 853 | 1 | — | 0040-settings.js |
| textScale | 854 | 1 | — | 0040-settings.js |
| histScale | 855 | 1 | — | 0040-settings.js |
| wrapMode | 863 | 1 | — | 0040-settings.js |
| wrapChars | 864 | 1 | — | 0040-settings.js |
| applyWrap | 865 | 5 | — | 0040-settings.js |
| applyTextSize | 875 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 891 | 5 | refitT | 0040-settings.js |
| setTextFactor | 898 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 972 | 4 | — | 0050-number-format.js |
| localeFormat | 979 | 11 | — | 0050-number-format.js |
| groupLike | 997 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1012 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1052 | 14 | — | 0050-number-format.js |
| isDigit | 1066 | 1 | — | 0050-number-format.js |
| ungroupDots | 1072 | 5 | — | 0050-number-format.js |
| unApart | 1080 | 1 | — | 0050-number-format.js |
| toInternal | 1081 | 12 | — | 0050-number-format.js |
| basedPoint | 1094 | 1 | — | 0050-number-format.js |
| toDisplay | 1099 | 1 | — | 0050-number-format.js |
| answerDisplay | 1101 | 1 | — | 0050-number-format.js |
| withSigns | 1102 | 7 | — | 0050-number-format.js |
| displayed | 1109 | 8 | — | 0050-number-format.js |
| mathSource | 1134 | 13 | — | 0050-number-format.js |
| commaMath | 1148 | 17 | — | 0050-number-format.js |
| decSign | 1166 | 1 | — | 0050-number-format.js |
| digitSpaces | 1178 | 27 | — | 0050-number-format.js |
| groupedRun | 1208 | 11 | — | 0050-number-format.js |
| barsProblem | 1222 | 5 | — | 0050-number-format.js |
| formatProblem | 1228 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1278 | 8 | — | 0060-pro.js |
| proOffered | 1286 | 1 | — | 0060-pro.js |
| hasPro | 1287 | 1 | — | 0060-pro.js |
| proGate | 1358 | 6 | — | 0060-pro.js |
| maxPrecision | 1364 | 1 | — | 0060-pro.js |
| try3dLeft | 1374 | 4 | — | 0060-pro.js |
| can3d | 1378 | 1 | — | 0060-pro.js |
| may3d | 1380 | 1 | — | 0060-pro.js |
| open3dOk | 1382 | 6 | — | 0060-pro.js |
| startTry3d | 1388 | 6 | — | 0060-pro.js |
| endTry3d | 1395 | 7 | — | 0060-pro.js |
| showTry3d | 1402 | 1 | — | 0060-pro.js |
| trycadLeft | 1407 | 1 | — | 0060-pro.js |
| trycadMark | 1411 | 1 | — | 0060-pro.js |
| trycadWasOn | 1412 | 1 | — | 0060-pro.js |
| cadOk | 1413 | 12 | — | 0060-pro.js |
| endTrycad | 1425 | 6 | — | 0060-pro.js |
| left3d | 1433 | 6 | — | 0060-pro.js |
| reviewApi | 1463 | 4 | — | 0060-pro.js |
| reviewRec | 1467 | 1 | — | 0060-pro.js |
| installTime | 1475 | 6 | — | 0060-pro.js |
| reviewWhy | 1482 | 22 | — | 0060-pro.js |
| reviewMoment | 1505 | 6 | — | 0060-pro.js |
| askReview | 1511 | 6 | — | 0060-pro.js |
| reviewNote | 1517 | 1 | — | 0060-pro.js |
| noteUse | 1523 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1528 | 9 | — | 0060-pro.js |
| reviewDone | 1538 | 7 | — | 0060-pro.js |
| decimalsOnly | 1552 | 1 | — | 0060-pro.js |
| withFraction | 1554 | 1 | — | 0060-pro.js |
| optsFor | 1555 | 4 | — | 0060-pro.js |
| addNotes | 1562 | 4 | — | 0060-pro.js |
| exactBeside | 1569 | 4 | — | 0060-pro.js |
| plainerForms | 1573 | 19 | — | 0060-pro.js |
| engineOpts | 1592 | 7 | — | 0060-pro.js |
| timeLimit | 1624 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1642 | 14 | — | 0070-history.js |
| histLineCheck | 1684 | 16 | — | 0070-history.js |
| validAnsNo | 1700 | 1 | — | 0070-history.js |
| histNoOf | 1718 | 1 | — | 0070-history.js |
| numberLines | 1721 | 6 | histNo | 0070-history.js |
| ansSkip | 1736 | 1 | — | 0070-history.js |
| setAnsNos | 1745 | 4 | ansNos | 0070-history.js |
| ansOf | 1751 | 13 | — | 0070-history.js |
| ansFollowHistory | 1766 | 9 | — | 0070-history.js |
| ansOfNow | 1776 | 7 | — | 0070-history.js |
| keepAsAns | 1785 | 15 | — | 0070-history.js |
| ansAgain | 1800 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1823 | 6 | — | 0070-history.js |
| ansNowAt | 1830 | 6 | — | 0070-history.js |
| toAsk | 1851 | 1 | — | 0070-history.js |
| askUses | 1852 | 16 | — | 0070-history.js |
| saveHistoryNow | 1869 | 1 | — | 0070-history.js |
| trimHistory | 1872 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1932 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1938 | 1 | — | 0080-elements-1.js |
| histUser | 1939 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1940 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1966 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1981 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1992 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2014 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2020 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2039 | 1 | — | 0080-elements-1.js |
| pinchApply | 2042 | 9 | — | 0080-elements-1.js |
| freezeLong | 2055 | 9 | — | 0080-elements-1.js |
| thawLong | 2064 | 1 | — | 0080-elements-1.js |
| bindPinch | 2065 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2175 | 1 | — | 0080-elements-1.js |
| makeKey | 2214 | 46 | — | 0080-elements-1.js |
| bindPress | 2263 | 25 | — | 0080-elements-1.js |
| openVarPop | 2291 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2303 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2309 | 1 | — | 0080-elements-1.js |
| symPage | 2313 | 23 | — | 0080-elements-1.js |
| symFields | 2337 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2354 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2400 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2423 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2424 | 12 | — | 0080-elements-1.js |
| foldKeys | 2443 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2459 | 35 | — | 0080-elements-1.js |
| setPage | 2494 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2507 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2520 | 9 | — | 0080-elements-1.js |
| progOn | 2540 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2541 | 4 | — | 0080-elements-1.js |
| progType | 2546 | 7 | — | 0080-elements-1.js |
| progInt | 2554 | 5 | — | 0080-elements-1.js |
| progParts | 2559 | 11 | — | 0080-elements-1.js |
| progBand | 2571 | 10 | progEl | 0080-elements-1.js |
| progSave | 2581 | 1 | — | 0080-elements-1.js |
| rpnClean | 2597 | 10 | — | 0080-elements-1.js |
| rpnItem | 2608 | 8 | — | 0080-elements-1.js |
| rpnLine | 2617 | 1 | — | 0080-elements-1.js |
| rpnFill | 2619 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2626 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2633 | 1 | — | 0080-elements-1.js |
| rpnSave | 2635 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2636 | 1 | — | 0080-elements-1.js |
| rpnKey | 2640 | 7 | — | 0080-elements-1.js |
| rpnArg | 2650 | 14 | — | 0080-elements-1.js |
| rpnWork | 2667 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2677 | 1 | — | 0080-elements-1.js |
| rpnTake | 2678 | 16 | — | 0080-elements-1.js |
| rpnOp | 2694 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2719 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2730 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2741 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2747 | 7 | — | 0080-elements-1.js |
| rpnShown | 2758 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2771 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2800 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2803 | 6 | — | 0080-elements-1.js |
| progRefresh | 2810 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2815 | 37 | — | 0080-elements-1.js |
| offerUndo | 2861 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2866 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2884 | 6 | — | 0080-elements-1.js |
| nfOpts | 2894 | 1 | — | 0080-elements-1.js |
| tgt | 2898 | 1 | — | 0080-elements-1.js |
| boxed | 2898 | 1 | — | 0080-elements-1.js |
| targetChanged | 2901 | 1 | — | 0080-elements-1.js |
| boxSelected | 2903 | 1 | — | 0080-elements-1.js |
| stepOver | 2905 | 1 | — | 0080-elements-1.js |
| insert | 2906 | 34 | — | 0080-elements-1.js |
| naturalKey | 2945 | 17 | — | 0080-elements-1.js |
| naturalMove | 2964 | 11 | — | 0080-elements-1.js |
| mlOn | 2983 | 1 | — | 0080-elements-1.js |
| mlSetup | 2994 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3025 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3027 | 1 | — | 0080-elements-1.js |
| mlFromField | 3031 | 22 | — | 0080-elements-1.js |
| mlPlain | 3053 | 5 | — | 0080-elements-1.js |
| mlChanged | 3060 | 9 | — | 0080-elements-1.js |
| mlText | 3069 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3070 | 2 | — | 0080-elements-1.js |
| mlWords | 3073 | 5 | — | 0080-elements-1.js |
| mlInsert | 3079 | 14 | — | 0080-elements-1.js |
| mlAction | 3094 | 8 | — | 0080-elements-1.js |
| action | 3102 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3192 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3311 | 14 | — | 0080-elements-1.js |
| autosize | 3325 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3347 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3354 | 15 | — | 0080-elements-1.js |
| revealX | 3369 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3392 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3427 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3428 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3464 | 1 | — | 0086-key-modes.js |
| kmParen | 3466 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3472 | 5 | — | 0086-key-modes.js |
| kmBuild | 3477 | 12 | — | 0086-key-modes.js |
| firstModes | 3490 | 5 | — | 0086-key-modes.js |
| kmTitle | 3495 | 1 | — | 0086-key-modes.js |
| kmChoose | 3496 | 5 | — | 0086-key-modes.js |
| kmSet | 3501 | 4 | — | 0086-key-modes.js |
| kmSync | 3506 | 23 | — | 0086-key-modes.js |
| kmLeave | 3530 | 1 | — | 0086-key-modes.js |
| focusExpr | 3531 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3545 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3564 | 9 | — | 0090-elements-2.js |
| givenExpr | 3580 | 33 | — | 0090-elements-2.js |
| normalizeField | 3613 | 7 | — | 0090-elements-2.js |
| noteField | 3630 | 9 | — | 0090-elements-2.js |
| stepField | 3639 | 13 | — | 0090-elements-2.js |
| syncTyping | 3654 | 1 | — | 0090-elements-2.js |
| exprChanged | 3655 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3676 | 1 | — | 0090-elements-2.js |
| asRead | 3677 | 1 | — | 0090-elements-2.js |
| treeProblem | 3679 | 26 | — | 0090-elements-2.js |
| isOpen | 3706 | 1 | — | 0090-elements-2.js |
| updateMathView | 3710 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3743 | 9 | — | 0090-elements-2.js |
| mathMarks | 3755 | 9 | — | 0090-elements-2.js |
| naturalSource | 3770 | 8 | — | 0090-elements-2.js |
| revealAt | 3778 | 10 | — | 0090-elements-2.js |
| revealIn | 3789 | 5 | — | 0090-elements-2.js |
| inputNotes | 3840 | 72 | — | 0090-elements-2.js |
| withNotes | 3914 | 10 | — | 0090-elements-2.js |
| previewFor | 3926 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3951 | 9 | — | 0090-elements-2.js |
| previewRefs | 3963 | 9 | — | 0090-elements-2.js |
| stopPreview | 3974 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3975 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4014 | 17 | — | 0090-elements-2.js |
| resultOf | 4033 | 1 | — | 0090-elements-2.js |
| shownText | 4034 | 6 | — | 0090-elements-2.js |
| displayResult | 4040 | 7 | — | 0090-elements-2.js |
| typedAgain | 4051 | 5 | — | 0090-elements-2.js |
| copyResultText | 4056 | 5 | — | 0090-elements-2.js |
| latexOf | 4064 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4098 | 20 | — | 0090-elements-2.js |
| ungroupText | 4120 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4126 | 4 | — | 0090-elements-2.js |
| resultText | 4130 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4141 | 40 | — | 0090-elements-2.js |
| supText | 4194 | 1 | — | 0090-elements-2.js |
| topApprox | 4196 | 13 | — | 0090-elements-2.js |
| answerWords | 4212 | 6 | — | 0090-elements-2.js |
| resultLines | 4219 | 7 | — | 0090-elements-2.js |
| hasUnits | 4227 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4235 | 7 | — | 0090-elements-2.js |
| numberNodes | 4245 | 41 | — | 0090-elements-2.js |
| plainInto | 4287 | 14 | — | 0090-elements-2.js |
| groupText | 4307 | 14 | — | 0090-elements-2.js |
| mathWords | 4325 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4389 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4420 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4457 | 7 | — | 0090-elements-2.js |
| showResult | 4464 | 20 | — | 0090-elements-2.js |
| showReply | 4484 | 1 | — | 0090-elements-2.js |
| fitLines | 4487 | 34 | — | 0090-elements-2.js |
| isMathWord | 4524 | 1 | — | 0090-elements-2.js |
| mathResult | 4527 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4738 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4739 | 6 | — | 0090-elements-2.js |
| argName | 4825 | 8 | — | 0090-elements-2.js |
| argNames | 4833 | 1 | — | 0090-elements-2.js |
| kindText | 4834 | 7 | — | 0090-elements-2.js |
| localMessage | 4843 | 16 | — | 0090-elements-2.js |
| sayable | 4867 | 1 | — | 0090-elements-2.js |
| POLE | 4868 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4869 | 1 | — | 0090-elements-2.js |
| typedCall | 4871 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4875 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4886 | 1 | — | 0100-giac-1.js |
| casKind | 4890 | 4 | — | 0100-giac-1.js |
| lateReply | 4894 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4896 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4909 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4910 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4920 | 7 | — | 0100-giac-1.js |
| casHint | 4928 | 13 | — | 0100-giac-1.js |
| casLoad | 4944 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4948 | 9 | — | 0100-giac-1.js |
| casFailText | 4959 | 1 | — | 0100-giac-1.js |
| casPlain | 4966 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4967 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4972 | 6 | — | 0100-giac-1.js |
| casChecks | 4981 | 1 | — | 0100-giac-1.js |
| casSame | 4982 | 1 | — | 0100-giac-1.js |
| casClose | 4982 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4983 | 1 | — | 0100-giac-1.js |
| casCheck | 4983 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4990 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5020 | 21 | — | 0100-giac-1.js |
| casAngled | 5046 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5052 | 16 | — | 0100-giac-1.js |
| casSigned | 5071 | 9 | — | 0100-giac-1.js |
| casTry | 5081 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5229 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5252 | 65 | — | 0100-giac-1.js |
| whyNone | 5318 | 6 | — | 0100-giac-1.js |
| topArgs | 5325 | 10 | — | 0100-giac-1.js |
| orderNote | 5337 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5340 | 1 | — | 0100-giac-1.js |
| engineForm | 5341 | 1 | — | 0100-giac-1.js |
| exactAgain | 5352 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5363 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5401 | 15 | — | 0100-giac-1.js |
| quantityName | 5416 | 1 | — | 0100-giac-1.js |
| dimText | 5418 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5430 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5440 | 11 | — | 0100-giac-1.js |
| targetOf | 5452 | 19 | — | 0100-giac-1.js |
| dimSum | 5472 | 1 | — | 0100-giac-1.js |
| powersOf | 5473 | 1 | — | 0100-giac-1.js |
| sourceOf | 5475 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5494 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5495 | 1 | — | 0100-giac-1.js |
| otherKind | 5496 | 1 | — | 0100-giac-1.js |
| nearKind | 5499 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5557 | 25 | — | 0100-giac-1.js |
| showPreview | 5590 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5602 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5603 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5604 | 39 | — | 0100-giac-1.js |
| inchHint | 5646 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5660 | 1 | — | 0100-giac-1.js |
| symbolNote | 5663 | 21 | — | 0100-giac-1.js |
| inNote | 5685 | 4 | — | 0100-giac-1.js |
| inchNote | 5689 | 10 | — | 0100-giac-1.js |
| cutMessage | 5700 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5722 | 1 | — | 0100-giac-1.js |
| fieldStep | 5723 | 1 | — | 0100-giac-1.js |
| later | 5724 | 1 | — | 0100-giac-1.js |
| waits | 5725 | 1 | — | 0100-giac-1.js |
| commit | 5746 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5765 | 5 | — | 0100-giac-1.js |
| unanswered | 5772 | 7 | — | 0100-giac-1.js |
| exactCame | 5782 | 3 | — | 0100-giac-1.js |
| commitWork | 5785 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6070 | 1 | — | 0100-giac-1.js |
| keptStale | 6071 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6075 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6079 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6089 | 12 | — | 0100-giac-1.js |
| keepLine | 6101 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6142 | 20 | — | 0100-giac-1.js |
| releaseKept | 6164 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6196 | 1 | — | 0100-giac-1.js |
| keptCut | 6203 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6254 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6279 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6312 | 16 | — | 0100-giac-1.js |
| definitionKept | 6330 | 23 | — | 0100-giac-1.js |
| definitionMade | 6353 | 11 | — | 0100-giac-1.js |
| setInput | 6364 | 12 | — | 0100-giac-1.js |
| hasAns | 6382 | 1 | — | 0110-giac-2.js |
| ansResolved | 6383 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6404 | 7 | — | 0110-giac-2.js |
| announce | 6436 | 7 | — | 0110-giac-2.js |
| formBoxes | 6469 | 1 | — | 0110-giac-2.js |
| cfRow | 6471 | 1 | — | 0110-giac-2.js |
| cfCol | 6472 | 1 | — | 0110-giac-2.js |
| cfOp | 6473 | 1 | — | 0110-giac-2.js |
| cfBig | 6474 | 1 | — | 0110-giac-2.js |
| cfT | 6475 | 1 | — | 0110-giac-2.js |
| cfLbl | 6476 | 1 | — | 0110-giac-2.js |
| textWidth | 6576 | 1 | — | 0110-giac-2.js |
| cfTeX | 6578 | 1 | — | 0110-giac-2.js |
| renderTeX | 6579 | 4 | — | 0110-giac-2.js |
| scanBox | 6587 | 11 | — | 0110-giac-2.js |
| boxText | 6599 | 5 | — | 0110-giac-2.js |
| asUnknown | 6607 | 5 | — | 0110-giac-2.js |
| formUnknown | 6615 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6617 | 9 | — | 0110-giac-2.js |
| formVar | 6627 | 5 | — | 0110-giac-2.js |
| formValue | 6632 | 10 | — | 0110-giac-2.js |
| eqNames | 6643 | 4 | — | 0110-giac-2.js |
| countEq | 6647 | 1 | — | 0110-giac-2.js |
| formProblems | 6649 | 36 | — | 0110-giac-2.js |
| formMissing | 6686 | 9 | — | 0110-giac-2.js |
| openForm | 6696 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6819 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6881 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6905 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6955 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6959 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6994 | 7 | — | 0110-giac-2.js |
| showCellPos | 7001 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7006 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7035 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7045 | 1 | — | 0110-giac-2.js |
| buildEquations | 7046 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7080 | 2 | — | 0110-giac-2.js |
| removeEquation | 7082 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7093 | 6 | — | 0110-giac-2.js |
| eqSide | 7100 | 5 | — | 0110-giac-2.js |
| solveExpr | 7105 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7119 | 4 | — | 0110-giac-2.js |
| closeForm | 7123 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7135 | 4 | — | 0110-giac-2.js |
| focusBox | 7142 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7151 | 11 | — | 0110-giac-2.js |
| formEnter | 7165 | 17 | — | 0110-giac-2.js |
| formChanged | 7182 | 68 | — | 0110-giac-2.js |
| revealResult | 7254 | 14 | — | 0110-giac-2.js |
| formInsert | 7269 | 17 | — | 0110-giac-2.js |
| formCalculate | 7286 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7319 | 8 | — | 0110-giac-2.js |
| formRestore | 7327 | 8 | — | 0110-giac-2.js |
| formRemember | 7336 | 19 | — | 0110-giac-2.js |
| keepDraft | 7358 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7363 | 5 | — | 0110-giac-2.js |
| formStep | 7369 | 14 | — | 0110-giac-2.js |
| formClear | 7383 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7394 | 23 | — | 0110-giac-2.js |
| matrixCells | 7418 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7428 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7441 | 8 | — | 0110-giac-2.js |
| tableIn | 7458 | 18 | — | 0110-giac-2.js |
| splitRow | 7476 | 1 | — | 0110-giac-2.js |
| pasteValue | 7492 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7500 | 10 | — | 0110-giac-2.js |
| pastedValues | 7511 | 7 | — | 0110-giac-2.js |
| pastedCells | 7519 | 8 | — | 0110-giac-2.js |
| pasteText | 7529 | 6 | — | 0110-giac-2.js |
| clipApi | 7538 | 1 | — | 0110-giac-2.js |
| clipShow | 7541 | 4 | — | 0110-giac-2.js |
| clipLook | 7545 | 8 | — | 0110-giac-2.js |
| clipPaste | 7553 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7566 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7635 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7644 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7673 | 27 | — | 0110-giac-2.js |
| parseBlock | 7701 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7715 | 21 | — | 0110-giac-2.js |
| formPaste | 7736 | 28 | — | 0110-giac-2.js |
| splitTop | 7766 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7777 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7820 | 9 | — | 0110-giac-2.js |
| hasX | 7835 | 1 | — | 0110-giac-2.js |
| r6 | 7836 | 1 | — | 0110-giac-2.js |
| eqVars | 7837 | 4 | — | 0110-giac-2.js |
| formGraphable | 7841 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7861 | 12 | — | 0110-giac-2.js |
| around | 7873 | 1 | — | 0110-giac-2.js |
| pairText | 7875 | 1 | — | 0110-giac-2.js |
| formGraph | 7876 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7960 | 11 | — | 0120-giac-3.js |
| plotSystem | 7972 | 15 | — | 0120-giac-3.js |
| matrixRows | 7998 | 15 | — | 0120-giac-3.js |
| graphRoute | 8013 | 39 | — | 0120-giac-3.js |
| graphOf | 8052 | 23 | — | 0120-giac-3.js |
| graphLabel | 8076 | 2 | — | 0120-giac-3.js |
| plottable | 8083 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8092 | 1 | — | 0120-giac-3.js |
| beforeClose | 8094 | 4 | — | 0120-giac-3.js |
| selectBox | 8100 | 17 | — | 0120-giac-3.js |
| firstPart | 8119 | 1 | — | 0120-giac-3.js |
| referenceParts | 8133 | 1 | — | 0120-giac-3.js |
| referenceText | 8134 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8135 | 1 | — | 0120-giac-3.js |
| lineRefs | 8137 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8138 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8165 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8187 | 1 | — | 0120-giac-3.js |
| asValue | 8190 | 1 | — | 0120-giac-3.js |
| refsPut | 8192 | 23 | — | 0120-giac-3.js |
| putAns | 8221 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8232 | 1 | — | 0120-giac-3.js |
| isOwnName | 8243 | 1 | — | 0120-giac-3.js |
| ansApart | 8244 | 1 | — | 0120-giac-3.js |
| ansFixed | 8245 | 12 | — | 0120-giac-3.js |
| ansNot | 8257 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8271 | 1 | — | 0120-giac-3.js |
| hasConstant | 8304 | 4 | — | 0120-giac-3.js |
| rowValue | 8309 | 9 | — | 0120-giac-3.js |
| wrapValue | 8323 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8326 | 7 | — | 0120-giac-3.js |
| roundHowText | 8334 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8340 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8346 | 1 | — | 0120-giac-3.js |
| sureZeros | 8351 | 5 | — | 0120-giac-3.js |
| farFrom | 8357 | 8 | — | 0120-giac-3.js |
| halfUlp | 8366 | 1 | — | 0120-giac-3.js |
| keptValue | 8374 | 11 | — | 0120-giac-3.js |
| applyUnc | 8387 | 1 | — | 0120-giac-3.js |
| settlePM | 8392 | 1 | — | 0120-giac-3.js |
| settleUnc | 8397 | 24 | — | 0120-giac-3.js |
| pmRight | 8438 | 1 | — | 0120-giac-3.js |
| lossKind | 8439 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8454 | 1 | — | 0120-giac-3.js |
| lossFound | 8458 | 18 | — | 0120-giac-3.js |
| settleLoss | 8478 | 35 | — | 0120-giac-3.js |
| lossPreview | 8515 | 6 | — | 0120-giac-3.js |
| decParts | 8523 | 1 | — | 0120-giac-3.js |
| sigDigits | 8525 | 1 | — | 0120-giac-3.js |
| roundSig | 8527 | 1 | — | 0120-giac-3.js |
| decAgree | 8529 | 1 | — | 0120-giac-3.js |
| curPrecision | 8531 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8535 | 1 | — | 0120-giac-3.js |
| ansBack | 8551 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8569 | 1 | — | 0120-giac-3.js |
| bigGet | 8575 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8578 | 1 | — | 0120-giac-3.js |
| bigTried | 8579 | 1 | — | 0120-giac-3.js |
| hpGet | 8580 | 1 | — | 0120-giac-3.js |
| selUnc | 8584 | 5 | — | 0120-giac-3.js |
| lineUsable | 8590 | 1 | — | 0120-giac-3.js |
| refApprox | 8592 | 7 | — | 0120-giac-3.js |
| refineRefs | 8603 | 36 | — | 0120-giac-3.js |
| askExact | 8649 | 8 | — | 0120-giac-3.js |
| askValue | 8657 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8673 | 23 | — | 0120-giac-3.js |
| knowSure | 8698 | 26 | — | 0120-giac-3.js |
| sureRefs | 8725 | 6 | — | 0120-giac-3.js |
| lineAgain | 8736 | 1 | — | 0120-giac-3.js |
| ungrouped | 8737 | 1 | — | 0120-giac-3.js |
| bigExact | 8738 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8779 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8791 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8797 | 4 | — | 0120-giac-3.js |
| insertResult | 8802 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8841 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8850 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8852 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8858 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8859 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8867 | 1 | — | 0120-giac-3.js |
| renderHistory | 8875 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8914 | 4 | — | 0120-giac-3.js |
| drawOlder | 8918 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8933 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8937 | 12 | — | 0120-giac-3.js |
| historyItem | 8950 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9013 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9039 | 16 | — | 0120-giac-3.js |
| oneItems | 9062 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9063 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9064 | 11 | — | 0120-giac-3.js |
| oneLines | 9075 | 14 | — | 0120-giac-3.js |
| edgeFade | 9091 | 6 | — | 0120-giac-3.js |
| fadeSel | 9101 | 1 | — | 0120-giac-3.js |
| fadesIn | 9102 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9115 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9127 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9158 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9210 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9211 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9219 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9254 | 1 | — | 0120-giac-3.js |
| historyMenu | 9255 | 93 | — | 0120-giac-3.js |
| functionOfX | 9351 | 8 | — | 0120-giac-3.js |
| outerParens | 9360 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9379 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9438 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9448 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9458 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9471 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9476 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9488 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9490 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9503 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9506 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9526 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9532 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9533 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9540 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9570 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9571 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9575 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9593 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9711 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9759 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9950 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10012 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10047 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10068 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11182 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11196 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11206 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11227 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11228 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11240 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11250 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11312 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11352 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11485 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11527 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11534 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11535 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11547 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11548 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11549 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11550 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11556 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11582 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11596 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11603 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11619 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11688 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11730 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11739 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11748 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11757 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11767 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11783 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11791 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11797 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11813 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11818 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11830 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11831 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11833 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11836 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11842 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11855 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11856 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11858 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11865 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11886 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11897 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11902 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11923 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11933 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11943 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11950 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11958 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11959 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12008 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12012 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12022 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12071 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12089 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12090 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12091 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12092 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12095 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12100 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12107 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12110 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12123 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12125 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12136 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12144 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12172 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12174 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12188 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12204 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12238 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12252 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12259 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12260 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12272 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12277 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12439 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12449 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12467 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12476 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12497 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12503 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12524 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12530 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12540 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12555 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12587 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12592 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12631 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12661 | 4 | — | 0150-a-line-of-the.js |
| layers | 12665 | 17 | — | 0150-a-line-of-the.js |
| panel | 12684 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12729 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12804 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12812 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12829 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12880 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12910 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12937 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12942 | 14 | — | 0160-examples.js |
| runStarter | 12956 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12966 | 1 | — | 0160-examples.js |
| useExample | 13108 | 4 | — | 0160-examples.js |
| openExamples | 13112 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13148 | 8 | — | 0170-catalogs.js |
| readCatalog | 13163 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13229 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13237 | 7 | — | 0170-catalogs.js |
| catName | 13285 | 1 | — | 0170-catalogs.js |
| openCatalog | 13455 | 68 | — | 0170-catalogs.js |
| localName | 13528 | 8 | — | 0170-catalogs.js |
| catalogRow | 13536 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13576 | 6 | — | 0170-catalogs.js |
| argSep | 13584 | 1 | — | 0170-catalogs.js |
| syntaxText | 13585 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13596 | 4 | — | 0170-catalogs.js |
| useItem | 13600 | 5 | — | 0170-catalogs.js |
| unitText | 13643 | 5 | — | 0170-catalogs.js |
| loadSugData | 13648 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13655 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13683 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13699 | 15 | — | 0170-catalogs.js |
| unitsIn | 13716 | 14 | — | 0170-catalogs.js |
| unitNote | 13730 | 1 | — | 0170-catalogs.js |
| conversionChips | 13768 | 13 | — | 0170-catalogs.js |
| nameChips | 13783 | 40 | — | 0170-catalogs.js |
| unitCategory | 13824 | 4 | — | 0170-catalogs.js |
| showSuggest | 13828 | 11 | — | 0170-catalogs.js |
| applySuggest | 13840 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13867 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13909 | 62 | — | 0170-catalogs.js |
| argContext | 13977 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13995 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14032 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14064 | 1 | — | 0180-plot.js |
| topParts | 14066 | 12 | — | 0180-plot.js |
| topEquals | 14079 | 9 | — | 0180-plot.js |
| polarText | 14089 | 1 | — | 0180-plot.js |
| lineItems | 14091 | 28 | — | 0180-plot.js |
| equal2dKey | 14123 | 1 | — | 0180-plot.js |
| equal2dFor | 14124 | 9 | — | 0180-plot.js |
| plotItems | 14133 | 7 | — | 0180-plot.js |
| itemDefines | 14143 | 1 | — | 0180-plot.js |
| boxKind | 14158 | 1 | — | 0180-plot.js |
| tRange | 14160 | 1 | — | 0180-plot.js |
| sampleCurve | 14162 | 28 | — | 0180-plot.js |
| marchCells | 14192 | 48 | — | 0180-plot.js |
| gridAxis | 14240 | 1 | — | 0180-plot.js |
| computeImplicit | 14242 | 50 | — | 0180-plot.js |
| implicitWindow | 14293 | 8 | — | 0180-plot.js |
| shownExpr | 14304 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14316 | 1 | — | 0190-sliders.js |
| fkLetters | 14319 | 4 | — | 0190-sliders.js |
| sliderLetters | 14323 | 10 | — | 0190-sliders.js |
| withSliders | 14334 | 4 | — | 0190-sliders.js |
| sliderOf | 14341 | 9 | — | 0190-sliders.js |
| sliderSet | 14350 | 5 | — | 0190-sliders.js |
| sliderValues | 14355 | 5 | — | 0190-sliders.js |
| sliderShown | 14360 | 1 | — | 0190-sliders.js |
| sliderBox | 14363 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14491 | 22 | — | 0190-sliders.js |
| sliderGif | 14515 | 39 | — | 0190-sliders.js |
| frameWithBand | 14555 | 12 | — | 0190-sliders.js |
| closedCurve | 14569 | 6 | — | 0190-sliders.js |
| selfCrossings | 14581 | 35 | — | 0190-sliders.js |
| crossesItself | 14616 | 40 | — | 0190-sliders.js |
| polarCover | 14665 | 42 | — | 0190-sliders.js |
| overlapShare | 14707 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14747 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14778 | 1 | — | 0190-sliders.js |
| curveValue | 14779 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14800 | 23 | — | 0190-sliders.js |
| computeCurves | 14823 | 12 | — | 0190-sliders.js |
| curvesBox | 14836 | 8 | — | 0190-sliders.js |
| drawCurves | 14844 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14864 | 10 | — | 0190-sliders.js |
| openPlot | 14874 | 213 | — | 0190-sliders.js |
| openPlotWith | 15095 | 30 | — | 0190-sliders.js |
| askEngine | 15130 | 4 | — | 0190-sliders.js |
| askNumber | 15139 | 4 | — | 0190-sliders.js |
| askText | 15145 | 1 | — | 0190-sliders.js |
| withoutC | 15149 | 8 | — | 0190-sliders.js |
| applyPending | 15158 | 45 | — | 0190-sliders.js |
| compute | 15203 | 98 | — | 0190-sliders.js |
| autoView | 15301 | 50 | — | 0190-sliders.js |
| ctlRoom | 15352 | 4 | — | 0190-sliders.js |
| withoutRoom | 15357 | 5 | — | 0190-sliders.js |
| gifRoom | 15363 | 5 | — | 0190-sliders.js |
| niceStep | 15368 | 6 | — | 0190-sliders.js |
| fmt | 15375 | 7 | — | 0190-sliders.js |
| gridValues | 15384 | 8 | — | 0190-sliders.js |
| viewOk | 15393 | 4 | — | 0190-sliders.js |
| draw | 15397 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15508 | 27 | — | 0190-sliders.js |
| shortValue | 15537 | 10 | — | 0190-sliders.js |
| zoom | 15547 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15578 | 134 | — | 0190-sliders.js |
| showPoint | 15712 | 22 | — | 0190-sliders.js |
| setItems | 15735 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15767 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15815 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15816 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15821 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15837 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15841 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15842 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15857 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15886 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15900 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15925 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15992 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15999 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16011 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16025 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16031 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16040 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16066 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16084 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16108 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16120 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16132 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16142 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16162 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16185 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16195 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16209 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16237 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16243 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16267 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16287 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16310 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16316 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16323 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16345 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16376 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16382 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16392 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16424 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16444 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16446 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16456 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16474 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16482 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16489 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16506 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16518 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16531 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16533 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16538 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16544 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16545 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16547 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16548 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16555 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16565 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16573 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16625 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16646 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16651 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16659 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16674 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16706 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16775 | 65 | — | 0230-area.js |
| syncAreaBox | 16841 | 8 | — | 0230-area.js |
| setAreaOpen | 16851 | 11 | — | 0230-area.js |
| revToggled | 16864 | 11 | — | 0230-area.js |
| revFailed | 16883 | 6 | — | 0230-area.js |
| revLit | 16889 | 1 | — | 0230-area.js |
| revTo3d | 16890 | 25 | — | 0230-area.js |
| revHint | 16917 | 13 | — | 0230-area.js |
| revReady | 16932 | 7 | — | 0230-area.js |
| buildShapes | 16943 | 27 | — | 0230-area.js |
| buildShapes2d | 16970 | 1 | — | 0230-area.js |
| drawShape2d | 16973 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16985 | 23 | — | 0230-area.js |
| areaG | 17008 | 1 | — | 0230-area.js |
| areaTyped | 17012 | 1 | — | 0230-area.js |
| areaPairChanged | 17013 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17085 | 16 | — | 0230-area.js |
| findCrossings | 17105 | 44 | — | 0230-area.js |
| crossingsOver | 17152 | 12 | — | 0230-area.js |
| short | 17165 | 1 | — | 0230-area.js |
| splitRoots | 17167 | 8 | — | 0230-area.js |
| computeArea | 17178 | 12 | — | 0230-area.js |
| areaNotDrawn | 17191 | 10 | — | 0230-area.js |
| areaKey | 17202 | 4 | — | 0230-area.js |
| showAreaMode | 17206 | 7 | — | 0230-area.js |
| setAreaMode | 17213 | 11 | — | 0230-area.js |
| revealArea | 17225 | 9 | — | 0230-area.js |
| computeAreaOnly | 17235 | 95 | — | 0230-area.js |
| seriesY | 17332 | 11 | — | 0230-area.js |
| drawArea | 17343 | 88 | — | 0230-area.js |
| fmtK | 17432 | 5 | — | 0230-area.js |
| revState | 17438 | 4 | — | 0230-area.js |
| revUndoable | 17442 | 12 | — | 0230-area.js |
| revRestore | 17454 | 7 | — | 0230-area.js |
| revOpen | 17462 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17481 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17482 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17489 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17501 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17504 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17517 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17532 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17581 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17588 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17595 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17606 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17629 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17650 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17664 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17674 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17678 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17733 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17735 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17881 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17908 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17999 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18145 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18177 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18190 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18206 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18207 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18209 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18221 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18234 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18241 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18245 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18256 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18462 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18479 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18645 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18663 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18666 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18690 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18710 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18717 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18742 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18755 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18821 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18934 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18969 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18982 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19012 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19034 | 1 | — | 0260-volume.js |
| shapeTo3d | 19036 | 7 | — | 0260-volume.js |
| buildVolume3d | 19043 | 146 | — | 0260-volume.js |
| volumeAuto | 19191 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19203 | 7 | — | 0260-volume.js |
| drawSphere | 19212 | 26 | — | 0260-volume.js |
| clearVolume | 19239 | 8 | — | 0260-volume.js |
| setVolumeShade | 19249 | 15 | — | 0260-volume.js |
| solidNow | 19272 | 7 | — | 0260-volume.js |
| showSolidValues | 19279 | 17 | — | 0260-volume.js |
| solidRefresh | 19297 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19302 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19309 | 30 | — | 0260-volume.js |
| volumeSetup | 19340 | 10 | — | 0260-volume.js |
| realRegion | 19360 | 10 | — | 0260-volume.js |
| findRealRegion | 19370 | 58 | — | 0260-volume.js |
| signChanges | 19429 | 9 | — | 0260-volume.js |
| polar | 19438 | 1 | — | 0260-volume.js |
| regionExpr | 19441 | 6 | — | 0260-volume.js |
| regionNumeric | 19449 | 10 | — | 0260-volume.js |
| regionDigits | 19460 | 1 | — | 0260-volume.js |
| regionExact | 19466 | 1 | — | 0260-volume.js |
| regionIntegral | 19469 | 8 | — | 0260-volume.js |
| aboutValue | 19478 | 1 | — | 0260-volume.js |
| computeVolume | 19481 | 32 | — | 0260-volume.js |
| encOffer | 19516 | 9 | — | 0260-volume.js |
| computeSurface | 19527 | 71 | — | 0260-volume.js |
| encD | 19621 | 1 | — | 0260-volume.js |
| encGrid | 19623 | 5 | — | 0260-volume.js |
| encParts | 19629 | 22 | — | 0260-volume.js |
| encEdge | 19653 | 14 | — | 0260-volume.js |
| nearSimples | 19668 | 12 | — | 0260-volume.js |
| nearSimple | 19680 | 1 | — | 0260-volume.js |
| shiftSq | 19682 | 1 | — | 0260-volume.js |
| encValues | 19684 | 1 | — | 0260-volume.js |
| encRound | 19686 | 39 | — | 0260-volume.js |
| encRect | 19727 | 33 | — | 0260-volume.js |
| encSum | 19762 | 28 | — | 0260-volume.js |
| encNumeric | 19792 | 6 | — | 0260-volume.js |
| encText | 19799 | 12 | — | 0260-volume.js |
| encExpr | 19813 | 13 | — | 0260-volume.js |
| encIntegral | 19828 | 20 | — | 0260-volume.js |
| encRegion | 19851 | 34 | — | 0260-volume.js |
| computeEnclosed | 19886 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19976 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19977 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19990 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20002 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20023 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20025 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20125 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20198 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20215 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20215 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20217 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20225 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20240 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20248 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20254 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20289 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20299 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20311 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20395 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20401 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20410 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20489 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20491 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20500 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20525 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20556 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20622 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20642 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20655 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20667 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20673 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20731 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20733 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20773 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20787 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20788 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20794 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20818 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20827 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20862 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20869 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20872 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20879 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20897 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20904 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20932 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20938 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20939 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21129 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21142 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21192 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21200 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21216 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21250 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21268 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21269 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21276 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21282 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21294 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21299 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21314 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21333 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21354 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21404 | 10 | — | 0290-3d-plot-1.js |
| labText | 21415 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21418 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21419 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21430 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21445 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21450 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21469 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21484 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21513 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21515 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21517 | 1 | — | 0290-3d-plot-1.js |
| digits | 21519 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21529 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21533 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21540 | 29 | — | 0290-3d-plot-1.js |
| digText | 21570 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21579 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21581 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21583 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21587 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21599 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21679 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21688 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21704 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21711 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21884 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21911 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21940 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21961 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21973 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21986 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21999 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22057 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22060 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22089 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22167 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22198 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22239 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22284 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22291 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22297 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22306 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22311 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22317 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22318 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22319 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22323 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22324 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22325 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22333 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22385 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22409 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22466 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22496 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22529 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22553 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22560 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22619 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22626 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22837 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22856 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22899 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22902 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22903 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22905 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22909 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22915 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23030 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23079 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23099 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23234 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23247 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23304 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23425 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23590 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23633 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23834 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23855 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23857 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23868 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23887 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23918 | 1 | — | 0310-3d-plot-3.js |
| pp | 23920 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23923 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23930 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23940 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23947 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23985 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24025 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24033 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24040 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24070 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24072 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24079 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24096 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24110 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24185 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24300 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24370 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24399 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24452 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24477 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24536 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24548 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24800 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24804 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25591 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25604 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25625 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25656 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25879 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25888 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25889 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25895 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25901 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25912 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25913 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25926 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25959 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25973 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25993 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26016 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26040 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26060 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26077 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26082 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26088 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26103 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26120 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26146 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26160 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26184 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26197 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26224 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26768 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26774 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26778 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26779 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26780 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26786 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26805 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26863 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26867 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26873 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26881 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26894 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27099 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27156 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27159 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27162 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27163 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27164 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27190 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27197 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27209 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27218 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27238 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27261 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27267 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27271 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27290 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27328 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27372 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27408 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27409 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27415 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27417 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27429 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27442 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27454 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27465 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27484 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27497 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27519 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27526 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27538 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27543 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27588 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27616 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27631 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27679 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27927 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27952 | 14 | — | 0380-user-definitions.js |
| noteNames | 27967 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27986 | 8 | — | 0380-user-definitions.js |
| noArgument | 27995 | 1 | — | 0380-user-definitions.js |
| savedForm | 27997 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28002 | 30 | — | 0380-user-definitions.js |
| renameDef | 28036 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28047 | 5 | — | 0380-user-definitions.js |
| defsNow | 28085 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28091 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28107 | 1 | — | 0380-user-definitions.js |
| openDefs | 28108 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28263 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28271 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28290 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28318 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28328 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28329 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28338 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28349 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28359 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28403 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28424 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28436 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28449 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28462 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28463 | 28 | — | 0400-history-search-selection.js |
| selKey | 28496 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28497 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28521 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28546 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28554 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28583 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28590 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28604 | 15 | — | 0400-history-search-selection.js |
| selMore | 28619 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28692 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28697 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28709 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28710 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28726 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28735 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28765 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28779 | 7 | — | 0410-memory-keys.js |
| showMemory | 28786 | 11 | — | 0410-memory-keys.js |
| memOp | 28803 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28822 | 1 | — | 0410-memory-keys.js |
| memRecall | 28831 | 3 | — | 0410-memory-keys.js |
| memAdd | 28836 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28907 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28917 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28931 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28948 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28953 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28970 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28980 | 5 | — | 0420-what-is-new.js |
| CARDS | 28987 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 28996 | 5 | — | 0420-what-is-new.js |
| closeNews | 29003 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29004 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29048 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29071 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29072 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29075 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29086 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29088 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29116 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29122 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29130 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29135 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29144 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29194 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29196 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29212 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29222 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29232 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29240 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29242 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29263 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29285 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29303 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29312 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29329 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29332 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29338 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29347 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29357 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29368 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29393 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29397 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29404 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29425 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29426 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29440 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29446 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29452 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29467 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29571 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29578 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29606 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29612 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29621 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29628 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29635 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29641 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29646 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29651 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29652 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29653 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29662 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29667 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29678 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29685 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29709 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29712 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29729 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29760 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29770 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29775 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29778 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29781 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29785 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29796 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29815 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30037 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30054 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30056 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30064 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30068 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30075 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30084 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30091 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30098 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30121 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30122 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30126 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30138 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30152 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30214 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30247 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30334 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30347 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30384 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30386 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30388 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30391 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30398 | 1 | — | 0440-everyday-calculations.js |
| grown | 30401 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30403 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30482 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30484 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30523 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30542 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30554 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30571 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30572 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30576 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30635 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30645 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30655 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30753 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30827 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30876 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30953 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30997 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31007 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31067 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31076 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31097 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31103 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31104 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31150 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31165 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31169 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31175 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31181 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31228 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31244 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31246 | 5 | — | 0460-statistics-1.js |
| statNum | 31252 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31267 | 5 | — | 0460-statistics-1.js |
| statVal | 31276 | 4 | — | 0460-statistics-1.js |
| statPlain | 31288 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31299 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31311 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31323 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31336 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31343 | 4 | — | 0460-statistics-1.js |
| statMedian | 31353 | 1 | — | 0460-statistics-1.js |
| statSum | 31357 | 5 | — | 0460-statistics-1.js |
| statOne | 31363 | 17 | — | 0460-statistics-1.js |
| allSame | 31383 | 1 | — | 0460-statistics-1.js |
| statLine | 31386 | 17 | — | 0460-statistics-1.js |
| statR2 | 31405 | 10 | — | 0460-statistics-1.js |
| statModels | 31416 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31533 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31547 | 1 | — | 0460-statistics-1.js |
| notePut | 31548 | 1 | — | 0460-statistics-1.js |
| noteSum | 31549 | 1 | — | 0460-statistics-1.js |
| cellPut | 31552 | 1 | — | 0460-statistics-1.js |
| cellSum | 31553 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31554 | 21 | — | 0460-statistics-1.js |
| slipKey | 31603 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31605 | 155 | — | 0460-statistics-1.js |
| importDecode | 31777 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31795 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31816 | 7 | — | 0460-statistics-1.js |
| importParse | 31824 | 33 | — | 0460-statistics-1.js |
| importFailText | 31857 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31871 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31886 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31962 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31986 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31992 | 2 | — | 0460-statistics-1.js |
| noteWord | 31996 | 1 | — | 0460-statistics-1.js |
| noteUses | 31998 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32012 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32702 | 9 | — | 0470-statistics-2.js |
| DISTS | 32712 | 7 | — | 0470-statistics-2.js |
| distCheck | 32721 | 7 | — | 0470-statistics-2.js |
| distPdf | 32729 | 14 | — | 0470-statistics-2.js |
| distMoments | 32764 | 7 | — | 0470-statistics-2.js |
| distRange | 32771 | 8 | — | 0470-statistics-2.js |
| distExpr | 32785 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32800 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32820 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32863 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32891 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32907 | 8 | — | 0470-statistics-2.js |
| tickNum | 32915 | 1 | — | 0470-statistics-2.js |
| binStep | 32919 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32930 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32932 | 1 | — | 0470-statistics-2.js |
| statsNow | 32938 | 1 | — | 0470-statistics-2.js |
| statsWith | 32945 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32957 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32980 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32994 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33748 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33754 | 5 | — | 0470-statistics-2.js |
| unitKind | 33772 | 1 | — | 0470-statistics-2.js |
| convUnits | 33775 | 1 | — | 0470-statistics-2.js |
| unitShort | 33777 | 1 | — | 0470-statistics-2.js |
| unitName | 33779 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33781 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33782 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33784 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33786 | 4 | — | 0470-statistics-2.js |
| plainText | 33796 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33798 | 6 | — | 0470-statistics-2.js |
| currencySign | 33805 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33812 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33818 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33820 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33823 | 1 | — | 0470-statistics-2.js |
| unitParts | 33825 | 13 | — | 0470-statistics-2.js |
| unitWords | 33839 | 1 | — | 0470-statistics-2.js |
| unitFind | 33841 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33863 | 33 | — | 0470-statistics-2.js |
| openConverter | 33898 | 5 | — | 0470-statistics-2.js |
| convertPane | 33910 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33917 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34381 | 1 | — | 0480-tools-1.js |
| toolMatches | 34382 | 6 | — | 0480-tools-1.js |
| toolTexts | 34393 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34406 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34415 | 4 | — | 0480-tools-1.js |
| toolMoment | 34424 | 1 | — | 0480-tools-1.js |
| toolCopy | 34425 | 1 | — | 0480-tools-1.js |
| toolKeep | 34426 | 1 | — | 0480-tools-1.js |
| toolMemo | 34428 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34429 | 1 | — | 0480-tools-1.js |
| itApi | 34430 | 8 | — | 0480-tools-1.js |
| loadCAD | 34439 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34445 | 4 | — | 0480-tools-1.js |
| cadApi | 34449 | 12 | — | 0480-tools-1.js |
| openCAD | 34461 | 4 | — | 0480-tools-1.js |
| pickCad | 34467 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34492 | 8 | — | 0480-tools-1.js |
| cadArrived | 34500 | 26 | — | 0480-tools-1.js |
| loadAR | 34527 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34530 | 4 | — | 0480-tools-1.js |
| arApi | 34536 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34543 | 3 | — | 0480-tools-1.js |
| loadTech | 34549 | 4 | — | 0480-tools-1.js |
| jsonOf | 34553 | 1 | — | 0480-tools-1.js |
| techApi | 34554 | 23 | — | 0480-tools-1.js |
| openTech | 34577 | 3 | — | 0480-tools-1.js |
| openToolLine | 34581 | 1 | — | 0480-tools-1.js |
| itKindOf | 34586 | 17 | — | 0480-tools-1.js |
| itWork | 34603 | 4 | — | 0480-tools-1.js |
| itPreview | 34608 | 8 | — | 0480-tools-1.js |
| itCommit | 34617 | 13 | — | 0480-tools-1.js |
| updateItBand | 34633 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34649 | 3 | — | 0480-tools-1.js |
| useTool | 34652 | 11 | — | 0480-tools-1.js |
| toolRow | 34663 | 5 | — | 0480-tools-1.js |
| openTools | 34668 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34735 | 2 | — | 0480-tools-1.js |
| PV | 34738 | 23 | — | 0480-tools-1.js |
| PHYS | 34763 | 146 | — | 0480-tools-1.js |
| typedSig | 34911 | 8 | — | 0480-tools-1.js |
| sigRound | 34923 | 17 | — | 0480-tools-1.js |
| unitShow | 34941 | 1 | — | 0480-tools-1.js |
| supNum | 34942 | 1 | — | 0480-tools-1.js |
| unitDim | 34945 | 8 | — | 0480-tools-1.js |
| closedExpr | 34956 | 1 | — | 0480-tools-1.js |
| physValue | 34957 | 16 | — | 0480-tools-1.js |
| physParse | 34974 | 6 | — | 0480-tools-1.js |
| physAsk | 34993 | 1 | — | 0480-tools-1.js |
| physGate | 34995 | 21 | — | 0480-tools-1.js |
| physSolve | 35016 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35068 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35265 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35266 | 1 | — | 0480-tools-1.js |
| prRng | 35269 | 5 | — | 0480-tools-1.js |
| prGcd | 35274 | 1 | — | 0480-tools-1.js |
| prQ | 35275 | 1 | — | 0480-tools-1.js |
| prQtext | 35276 | 1 | — | 0480-tools-1.js |
| prPoly | 35279 | 9 | — | 0480-tools-1.js |
| prMake | 35289 | 75 | — | 0480-tools-1.js |
| prSteps | 35365 | 1 | — | 0480-tools-1.js |
| prAsk | 35366 | 6 | — | 0480-tools-1.js |
| prAnswer | 35373 | 8 | — | 0480-tools-1.js |
| prParts | 35382 | 7 | — | 0480-tools-1.js |
| prJudge | 35390 | 23 | — | 0480-tools-1.js |
| prHint | 35414 | 11 | — | 0480-tools-1.js |
| prRedo | 35425 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35426 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35427 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35431 | 2 | — | 0480-tools-1.js |
| prIsIT | 35433 | 1 | — | 0480-tools-1.js |
| prSub | 35434 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35435 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35436 | 76 | — | 0480-tools-1.js |
| prAskIT | 35512 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35538 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35550 | 18 | — | 0480-tools-1.js |
| prHintIT | 35569 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35597 | 32 | — | 0480-tools-1.js |
| itGoName | 35745 | 6 | — | 0490-tools-2.js |
| itGo | 35751 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35756 | 23 | — | 0490-tools-2.js |
| openITIndex | 35779 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35793 | 13 | — | 0490-tools-2.js |
| prPrint | 35806 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35816 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35926 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36010 | 1 | — | 0490-tools-2.js |
| cardOf | 36019 | 1 | — | 0490-tools-2.js |
| levelName | 36020 | 1 | — | 0490-tools-2.js |
| openLearn | 36021 | 30 | — | 0490-tools-2.js |
| cardGraph | 36052 | 37 | — | 0490-tools-2.js |
| cardExample | 36093 | 18 | — | 0490-tools-2.js |
| cardSection | 36111 | 1 | — | 0490-tools-2.js |
| symLearned | 36128 | 1 | — | 0490-tools-2.js |
| symDictInto | 36129 | 25 | — | 0490-tools-2.js |
| symExample | 36158 | 7 | — | 0490-tools-2.js |
| symSlider | 36166 | 28 | — | 0490-tools-2.js |
| openSymCard | 36195 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36222 | 33 | — | 0490-tools-2.js |
| openCard | 36256 | 34 | — | 0490-tools-2.js |
| autoArgs | 36291 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36292 | 27 | — | 0490-tools-2.js |
| keyWhere | 36323 | 8 | — | 0490-tools-2.js |
| howShown | 36331 | 1 | — | 0490-tools-2.js |
| howGo | 36332 | 1 | — | 0490-tools-2.js |
| howRow | 36333 | 9 | — | 0490-tools-2.js |
| cardForLine | 36343 | 24 | — | 0490-tools-2.js |
| cardKeys | 36368 | 1 | — | 0490-tools-2.js |
| cardHow | 36373 | 7 | — | 0490-tools-2.js |
| lsE | 36381 | 1 | — | 0490-tools-2.js |
| lsS | 36382 | 1 | — | 0490-tools-2.js |
| ownText | 36384 | 1 | — | 0490-tools-2.js |
| lessonFill | 36395 | 10 | — | 0490-tools-2.js |
| prHow | 36407 | 1 | — | 0490-tools-2.js |
| unitSheet | 36410 | 10 | — | 0490-tools-2.js |
| newestLine | 36423 | 1 | — | 0490-tools-2.js |
| openToolId | 36424 | 1 | — | 0490-tools-2.js |
| open3dTry | 36425 | 7 | — | 0490-tools-2.js |
| needLine | 36432 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36433 | 36 | — | 0490-tools-2.js |
| openAppCard | 36469 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36488 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36493 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36501 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36513 | 8 | — | 0500-lists.js |
| openLists | 36521 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36545 | 2 | — | 0510-result-actions.js |
| copyActs | 36547 | 1 | — | 0510-result-actions.js |
| valueSheet | 36548 | 6 | — | 0510-result-actions.js |
| resultSheet | 36562 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36575 | 7 | — | 0510-result-actions.js |
| keepResult | 36590 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36600 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36776 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36984 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37026 | 1 | — | 0520-settings.js |
| updateChips | 37027 | 12 | — | 0520-settings.js |
| fitBar | 37047 | 6 | — | 0520-settings.js |
| fitEntry | 37072 | 28 | — | 0520-settings.js |
| fieldInSight | 37102 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37112 | 10 | — | 0520-settings.js |
| precisionOther | 37123 | 6 | — | 0520-settings.js |
| cycle | 37129 | 7 | — | 0520-settings.js |
| quickNow | 37140 | 1 | — | 0520-settings.js |
| quickSheet | 37141 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37163 | 6 | — | 0520-settings.js |
| saveSettings | 37174 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37192 | 5 | — | 0530-about.js |
| shareApp | 37198 | 6 | — | 0530-about.js |
| sendFeedback | 37206 | 9 | — | 0530-about.js |
| openAbout | 37215 | 53 | — | 0530-about.js |
| loadLicenses | 37269 | 10 | — | 0530-about.js |
| openLicenses | 37279 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37308 | 1 | — | 0540-pro.js |
| proPrompt | 37314 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37351 | 5 | — | 0540-pro.js |
| openTerms | 37359 | 1 | — | 0540-pro.js |
| cautionLine | 37365 | 4 | — | 0540-pro.js |
| joinSentences | 37370 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37375 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37387 | 1 | — | 0540-pro.js |
| PRO_LINE | 37389 | 24 | — | 0540-pro.js |
| PRO_INFO | 37414 | 32 | — | 0540-pro.js |
| proFeatures | 37450 | 7 | — | 0540-pro.js |
| proIco | 37480 | 6 | — | 0540-pro.js |
| freeFeatures | 37487 | 6 | — | 0540-pro.js |
| openPro | 37493 | 7 | — | 0540-pro.js |
| proStrip | 37504 | 18 | — | 0540-pro.js |
| fillPro | 37522 | 78 | — | 0540-pro.js |
| buyPro | 37600 | 4 | — | 0540-pro.js |
| restorePro | 37604 | 5 | — | 0540-pro.js |
| proChanged | 37610 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37626 | 30 | — | 0550-export.js |
| plainNumber | 37661 | 4 | — | 0550-export.js |
| clearHistImport | 37673 | 4 | histImport | 0550-export.js |
| importHistory | 37677 | 6 | histImport | 0550-export.js |
| csvContext | 37698 | 6 | — | 0550-export.js |
| readContext | 37704 | 13 | — | 0550-export.js |
| mapSnapshot | 37717 | 1 | — | 0550-export.js |
| fitFormOk | 37722 | 1 | — | 0550-export.js |
| histArith | 37723 | 1 | — | 0550-export.js |
| histValueOk | 37724 | 1 | — | 0550-export.js |
| saysExact | 37727 | 1 | — | 0550-export.js |
| keptValueOk | 37728 | 1 | — | 0550-export.js |
| histDec | 37736 | 1 | — | 0550-export.js |
| histKindCell | 37744 | 1 | — | 0550-export.js |
| histValueCell | 37752 | 1 | — | 0550-export.js |
| histSolFits | 37755 | 9 | — | 0550-export.js |
| histValueFits | 37767 | 21 | — | 0550-export.js |
| histToolFromFile | 37792 | 15 | — | 0550-export.js |
| exprForm | 37811 | 1 | — | 0550-export.js |
| histKeyExpr | 37812 | 1 | — | 0550-export.js |
| histFromComma | 37814 | 7 | — | 0550-export.js |
| histFromFile | 37825 | 6 | — | 0550-export.js |
| histExprFromFile | 37834 | 4 | — | 0550-export.js |
| histMinute | 37840 | 1 | — | 0550-export.js |
| histFileSame | 37853 | 23 | — | 0550-export.js |
| histAnswerKey | 37879 | 6 | — | 0550-export.js |
| histSameLine | 37888 | 2 | — | 0550-export.js |
| renumberRead | 37894 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37909 | 6 | — | 0550-export.js |
| parseHistoryFile | 37916 | 98 | — | 0550-export.js |
| histCsvKey | 38039 | 1 | — | 0550-export.js |
| readHistoryFile | 38048 | 85 | histPinned | 0550-export.js |
| historyFileText | 38137 | 1 | — | 0550-export.js |
| exportHistory | 38140 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38164 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38169 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38177 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38187 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38193 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38202 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38220 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38250 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38273 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38285 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38296 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38334 | 7 | — | 0570-back-pause.js |
| resetKeys | 38345 | 5 | — | 0570-back-pause.js |
| resetSheet | 38350 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38375 | 12 | — | 0570-back-pause.js |
| undoReady | 38389 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38393 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38395 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38398 | 7 | — | 0570-back-pause.js |
| resetAll | 38405 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38435 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38444 | 23 | — | 0570-back-pause.js |
| defsOf | 38467 | 1 | — | 0570-back-pause.js |
| namesGone | 38469 | 10 | — | 0570-back-pause.js |
| putBackLater | 38482 | 7 | — | 0570-back-pause.js |
| lostSheet | 38491 | 10 | — | 0570-back-pause.js |
| resetUndo | 38501 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38562 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38571 | 4 | — | 0570-back-pause.js |
| plainObj | 38575 | 1 | — | 0570-back-pause.js |
| keptInner | 38577 | 1 | — | 0570-back-pause.js |
| nameOk | 38579 | 1 | — | 0570-back-pause.js |
| textOk | 38580 | 1 | — | 0570-back-pause.js |
| defVarOk | 38581 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38582 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38585 | 2 | — | 0570-back-pause.js |
| backupValue | 38588 | 57 | — | 0570-back-pause.js |
| backupCheck | 38648 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38697 | 4 | — | 0570-back-pause.js |
| utf8Size | 38722 | 10 | — | 0570-back-pause.js |
| megabytes | 38732 | 1 | — | 0570-back-pause.js |
| groupedInt | 38733 | 1 | — | 0570-back-pause.js |
| backupOver | 38735 | 35 | — | 0570-back-pause.js |
| backupData | 38771 | 24 | — | 0570-back-pause.js |
| backupExport | 38795 | 31 | — | 0570-back-pause.js |
| backupSaved | 38827 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38841 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38859 | 13 | — | 0570-back-pause.js |
| backupArrived | 38873 | 7 | — | 0570-back-pause.js |
| backupSheet | 38881 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38911 | 1 | — | 0570-back-pause.js |
| defineEach | 38913 | 13 | — | 0570-back-pause.js |
| backupApply | 38926 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38977 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38978 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39011 | 3 | — | 0580-boot.js |
| activeSkin | 39014 | 1 | — | 0580-boot.js |
| skinFace | 39016 | 6 | — | 0580-boot.js |
| openSettingAt | 39023 | 8 | — | 0580-boot.js |
| openThemes | 39032 | 5 | — | 0580-boot.js |
| closeSkinTip | 39042 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39043 | 21 | skinTip | 0580-boot.js |
| tellBars | 39067 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39077 | 7 | — | 0580-boot.js |
| addKeyHint | 39085 | 4 | — | 0580-boot.js |
| syncKeyHints | 39089 | 6 | — | 0580-boot.js |
| fitKeyHints | 39097 | 13 | — | 0580-boot.js |
| applyTheme | 39111 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39142 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39167 | 19 | — | 0580-boot.js |
| chooseLanguage | 39189 | 5 | — | 0580-boot.js |
| langAutoLabel | 39195 | 5 | — | 0580-boot.js |
| langAutoNote | 39200 | 1 | — | 0580-boot.js |
| setLanguage | 39201 | 25 | — | 0580-boot.js |
| laterScript | 39254 | 21 | — | 0580-boot.js |
| holdTaps | 39276 | 8 | — | 0580-boot.js |
| boot | 39284 | 33 | — | 0580-boot.js |
| startupMark | 39322 | 8 | — | 0580-boot.js |
| startEngine | 39337 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39381 | 7 | — | 0580-boot.js |

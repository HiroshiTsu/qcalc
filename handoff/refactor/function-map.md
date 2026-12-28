# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,403、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24807 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32985 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32003 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26227 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5788 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33908 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24551 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27682 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29806 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14877 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36766 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18259 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26897 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23636 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9762 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20942 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35058 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22629 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21714 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18482 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12280 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23428 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31596 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28111 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19046 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34753 | 146 | tools | 0480-tools-1.js |
| revShells | 17738 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18002 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5084 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15581 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12450 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1899 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2894 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1720 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11504 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1906 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2399 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28292 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8877 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2861 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28405 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31875 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1903 | 57 | 2 | keepLine, releaseKept |
| histSel | 1880 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1908 | 8 | 2 | liveCell, liveCellOff |
| page | 2190 | 8 | 2 | setPage, settingsChanged |
| sugData | 13619 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1882 | 5 | 2 | memAdd, memOp |
| backupTip | 38965 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1880 | 4 | 2 | closeNews, showNews |
| fromBand | 1909 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5710 | 4 | 2 | commit, commitWork |
| stopping | 5710 | 4 | 2 | commit, commitWork |
| ansLater | 574 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39030 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1880 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1908 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1979 | 2 | 2 | autoFold, foldKeys |
| refitT | 872 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 957 | 1 | 2 | openSettings, saveSettings |
| livePending | 1907 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3627 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5710 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12939 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13619 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37659 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38273 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 989 | 46 | 1 | applyNumFmt |
| commaMode | 989 | 30 | 1 | applyNumFmt |
| engineReady | 3627 | 11 | 1 | startEngine |
| ansNos | 1738 | 10 | 1 | setAnsNos |
| PRO | 1278 | 6 | 1 | proChanged |
| dualKeys | 2399 | 6 | 1 | applyDualKeys |
| keysFolded | 2443 | 6 | 1 | foldKeys |
| rpnKeys | 2354 | 5 | 1 | buildKeypad |
| histTouching | 1922 | 4 | 1 | histTouchEnd |
| digitsSeen | 29222 | 4 | 1 | digitsMark |
| histReveal | 1912 | 3 | 1 | revealHistLine |
| pinch | 2039 | 3 | 1 | bindPinch |
| engineName | 37171 | 3 | 1 | startEngine |
| ansFromPage | 584 | 2 | 1 | setAnsFromPage |
| liveRes | 1907 | 2 | 1 | showPreview |
| progEl | 2571 | 2 | 1 | progBand |
| rpnEl | 2771 | 2 | 1 | rpnPaint |
| previewTimer | 3627 | 2 | 1 | exprChanged |
| busyTimer | 5710 | 2 | 1 | commitWork |
| flashTimer | 6081 | 2 | 1 | flashRecorded |
| iRad | 15992 | 2 | 1 | computeCurveSolid |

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
| textMax | 850 | 1 | — | 0040-settings.js |
| clampText | 851 | 1 | — | 0040-settings.js |
| textFactor | 852 | 1 | — | 0040-settings.js |
| textScale | 853 | 1 | — | 0040-settings.js |
| histScale | 854 | 1 | — | 0040-settings.js |
| wrapMode | 862 | 1 | — | 0040-settings.js |
| wrapChars | 863 | 1 | — | 0040-settings.js |
| applyWrap | 864 | 5 | — | 0040-settings.js |
| applyTextSize | 874 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 890 | 5 | refitT | 0040-settings.js |
| setTextFactor | 897 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 971 | 4 | — | 0050-number-format.js |
| localeFormat | 978 | 11 | — | 0050-number-format.js |
| groupLike | 996 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1011 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1051 | 14 | — | 0050-number-format.js |
| isDigit | 1065 | 1 | — | 0050-number-format.js |
| dotInComma | 1067 | 1 | — | 0050-number-format.js |
| ungroupDots | 1073 | 5 | — | 0050-number-format.js |
| unApart | 1081 | 1 | — | 0050-number-format.js |
| toInternal | 1082 | 12 | — | 0050-number-format.js |
| basedPoint | 1095 | 1 | — | 0050-number-format.js |
| toDisplay | 1100 | 1 | — | 0050-number-format.js |
| answerDisplay | 1102 | 1 | — | 0050-number-format.js |
| withSigns | 1103 | 7 | — | 0050-number-format.js |
| displayed | 1110 | 8 | — | 0050-number-format.js |
| mathSource | 1135 | 13 | — | 0050-number-format.js |
| commaMath | 1149 | 17 | — | 0050-number-format.js |
| decSign | 1167 | 1 | — | 0050-number-format.js |
| digitSpaces | 1179 | 27 | — | 0050-number-format.js |
| groupedRun | 1209 | 11 | — | 0050-number-format.js |
| barsProblem | 1223 | 5 | — | 0050-number-format.js |
| formatProblem | 1229 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1279 | 8 | — | 0060-pro.js |
| proOffered | 1287 | 1 | — | 0060-pro.js |
| hasPro | 1288 | 1 | — | 0060-pro.js |
| proGate | 1359 | 6 | — | 0060-pro.js |
| maxPrecision | 1365 | 1 | — | 0060-pro.js |
| try3dLeft | 1375 | 4 | — | 0060-pro.js |
| can3d | 1379 | 1 | — | 0060-pro.js |
| may3d | 1381 | 1 | — | 0060-pro.js |
| open3dOk | 1383 | 6 | — | 0060-pro.js |
| startTry3d | 1389 | 6 | — | 0060-pro.js |
| endTry3d | 1396 | 7 | — | 0060-pro.js |
| showTry3d | 1403 | 1 | — | 0060-pro.js |
| trycadLeft | 1408 | 1 | — | 0060-pro.js |
| trycadMark | 1412 | 1 | — | 0060-pro.js |
| trycadWasOn | 1413 | 1 | — | 0060-pro.js |
| cadOk | 1414 | 12 | — | 0060-pro.js |
| endTrycad | 1426 | 6 | — | 0060-pro.js |
| left3d | 1434 | 6 | — | 0060-pro.js |
| reviewApi | 1464 | 4 | — | 0060-pro.js |
| reviewRec | 1468 | 1 | — | 0060-pro.js |
| installTime | 1476 | 6 | — | 0060-pro.js |
| reviewWhy | 1483 | 22 | — | 0060-pro.js |
| reviewMoment | 1506 | 6 | — | 0060-pro.js |
| askReview | 1512 | 6 | — | 0060-pro.js |
| reviewNote | 1518 | 1 | — | 0060-pro.js |
| noteUse | 1524 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1529 | 9 | — | 0060-pro.js |
| reviewDone | 1539 | 7 | — | 0060-pro.js |
| decimalsOnly | 1553 | 1 | — | 0060-pro.js |
| withFraction | 1555 | 1 | — | 0060-pro.js |
| optsFor | 1556 | 4 | — | 0060-pro.js |
| addNotes | 1563 | 4 | — | 0060-pro.js |
| exactBeside | 1570 | 4 | — | 0060-pro.js |
| plainerForms | 1574 | 19 | — | 0060-pro.js |
| engineOpts | 1593 | 7 | — | 0060-pro.js |
| timeLimit | 1625 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1643 | 14 | — | 0070-history.js |
| histLineCheck | 1685 | 16 | — | 0070-history.js |
| validAnsNo | 1701 | 1 | — | 0070-history.js |
| histNoOf | 1719 | 1 | — | 0070-history.js |
| numberLines | 1722 | 6 | histNo | 0070-history.js |
| ansSkip | 1737 | 1 | — | 0070-history.js |
| setAnsNos | 1746 | 4 | ansNos | 0070-history.js |
| ansOf | 1752 | 13 | — | 0070-history.js |
| ansFollowHistory | 1767 | 9 | — | 0070-history.js |
| ansOfNow | 1777 | 7 | — | 0070-history.js |
| keepAsAns | 1786 | 15 | — | 0070-history.js |
| ansAgain | 1801 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1824 | 6 | — | 0070-history.js |
| ansNowAt | 1831 | 6 | — | 0070-history.js |
| toAsk | 1852 | 1 | — | 0070-history.js |
| askUses | 1853 | 16 | — | 0070-history.js |
| saveHistoryNow | 1870 | 1 | — | 0070-history.js |
| trimHistory | 1873 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1933 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1939 | 1 | — | 0080-elements-1.js |
| histUser | 1940 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1941 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1967 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1982 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1993 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2015 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2021 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2040 | 1 | — | 0080-elements-1.js |
| pinchApply | 2043 | 9 | — | 0080-elements-1.js |
| freezeLong | 2056 | 9 | — | 0080-elements-1.js |
| thawLong | 2065 | 1 | — | 0080-elements-1.js |
| bindPinch | 2066 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2176 | 1 | — | 0080-elements-1.js |
| makeKey | 2215 | 46 | — | 0080-elements-1.js |
| bindPress | 2264 | 25 | — | 0080-elements-1.js |
| openVarPop | 2292 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2304 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2310 | 1 | — | 0080-elements-1.js |
| symPage | 2314 | 23 | — | 0080-elements-1.js |
| symFields | 2338 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2355 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2401 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2424 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2425 | 12 | — | 0080-elements-1.js |
| foldKeys | 2444 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2460 | 35 | — | 0080-elements-1.js |
| setPage | 2495 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2508 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2521 | 9 | — | 0080-elements-1.js |
| progOn | 2541 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2542 | 4 | — | 0080-elements-1.js |
| progType | 2547 | 7 | — | 0080-elements-1.js |
| progInt | 2555 | 5 | — | 0080-elements-1.js |
| progParts | 2560 | 11 | — | 0080-elements-1.js |
| progBand | 2572 | 10 | progEl | 0080-elements-1.js |
| progSave | 2582 | 1 | — | 0080-elements-1.js |
| rpnClean | 2598 | 10 | — | 0080-elements-1.js |
| rpnItem | 2609 | 8 | — | 0080-elements-1.js |
| rpnLine | 2618 | 1 | — | 0080-elements-1.js |
| rpnFill | 2620 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2627 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2634 | 1 | — | 0080-elements-1.js |
| rpnSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2637 | 1 | — | 0080-elements-1.js |
| rpnKey | 2641 | 7 | — | 0080-elements-1.js |
| rpnArg | 2651 | 14 | — | 0080-elements-1.js |
| rpnWork | 2668 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2678 | 1 | — | 0080-elements-1.js |
| rpnTake | 2679 | 16 | — | 0080-elements-1.js |
| rpnOp | 2695 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2720 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2731 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2742 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2748 | 7 | — | 0080-elements-1.js |
| rpnShown | 2759 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2772 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2801 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2804 | 6 | — | 0080-elements-1.js |
| progRefresh | 2811 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2816 | 37 | — | 0080-elements-1.js |
| offerUndo | 2862 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2867 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2885 | 6 | — | 0080-elements-1.js |
| nfOpts | 2895 | 1 | — | 0080-elements-1.js |
| tgt | 2899 | 1 | — | 0080-elements-1.js |
| boxed | 2899 | 1 | — | 0080-elements-1.js |
| targetChanged | 2902 | 1 | — | 0080-elements-1.js |
| boxSelected | 2904 | 1 | — | 0080-elements-1.js |
| stepOver | 2906 | 1 | — | 0080-elements-1.js |
| insert | 2907 | 34 | — | 0080-elements-1.js |
| naturalKey | 2946 | 17 | — | 0080-elements-1.js |
| naturalMove | 2965 | 11 | — | 0080-elements-1.js |
| mlOn | 2984 | 1 | — | 0080-elements-1.js |
| mlSetup | 2995 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3026 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3028 | 1 | — | 0080-elements-1.js |
| mlFromField | 3032 | 22 | — | 0080-elements-1.js |
| mlPlain | 3054 | 5 | — | 0080-elements-1.js |
| mlChanged | 3061 | 9 | — | 0080-elements-1.js |
| mlText | 3070 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3071 | 2 | — | 0080-elements-1.js |
| mlWords | 3074 | 5 | — | 0080-elements-1.js |
| mlInsert | 3080 | 14 | — | 0080-elements-1.js |
| mlAction | 3095 | 8 | — | 0080-elements-1.js |
| action | 3103 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3193 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3312 | 14 | — | 0080-elements-1.js |
| autosize | 3326 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3348 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3355 | 15 | — | 0080-elements-1.js |
| revealX | 3370 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3393 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3428 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3429 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3465 | 1 | — | 0086-key-modes.js |
| kmParen | 3467 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3473 | 5 | — | 0086-key-modes.js |
| kmBuild | 3478 | 12 | — | 0086-key-modes.js |
| firstModes | 3491 | 5 | — | 0086-key-modes.js |
| kmTitle | 3496 | 1 | — | 0086-key-modes.js |
| kmChoose | 3497 | 5 | — | 0086-key-modes.js |
| kmSet | 3502 | 4 | — | 0086-key-modes.js |
| kmSync | 3507 | 23 | — | 0086-key-modes.js |
| kmLeave | 3531 | 1 | — | 0086-key-modes.js |
| focusExpr | 3532 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3546 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3565 | 9 | — | 0090-elements-2.js |
| givenExpr | 3581 | 36 | — | 0090-elements-2.js |
| normalizeField | 3617 | 7 | — | 0090-elements-2.js |
| noteField | 3634 | 9 | — | 0090-elements-2.js |
| stepField | 3643 | 13 | — | 0090-elements-2.js |
| syncTyping | 3658 | 1 | — | 0090-elements-2.js |
| exprChanged | 3659 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3680 | 1 | — | 0090-elements-2.js |
| asRead | 3681 | 1 | — | 0090-elements-2.js |
| treeProblem | 3683 | 25 | — | 0090-elements-2.js |
| isOpen | 3709 | 1 | — | 0090-elements-2.js |
| updateMathView | 3713 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3746 | 9 | — | 0090-elements-2.js |
| mathMarks | 3758 | 9 | — | 0090-elements-2.js |
| naturalSource | 3773 | 8 | — | 0090-elements-2.js |
| revealAt | 3781 | 10 | — | 0090-elements-2.js |
| revealIn | 3792 | 5 | — | 0090-elements-2.js |
| inputNotes | 3843 | 72 | — | 0090-elements-2.js |
| withNotes | 3917 | 10 | — | 0090-elements-2.js |
| previewFor | 3929 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3954 | 9 | — | 0090-elements-2.js |
| previewRefs | 3966 | 9 | — | 0090-elements-2.js |
| stopPreview | 3977 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3978 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4017 | 17 | — | 0090-elements-2.js |
| resultOf | 4036 | 1 | — | 0090-elements-2.js |
| shownText | 4037 | 6 | — | 0090-elements-2.js |
| displayResult | 4043 | 7 | — | 0090-elements-2.js |
| typedAgain | 4054 | 5 | — | 0090-elements-2.js |
| copyResultText | 4059 | 5 | — | 0090-elements-2.js |
| latexOf | 4067 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4101 | 20 | — | 0090-elements-2.js |
| ungroupText | 4123 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4129 | 4 | — | 0090-elements-2.js |
| resultText | 4133 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4144 | 40 | — | 0090-elements-2.js |
| supText | 4197 | 1 | — | 0090-elements-2.js |
| topApprox | 4199 | 13 | — | 0090-elements-2.js |
| answerWords | 4215 | 6 | — | 0090-elements-2.js |
| resultLines | 4222 | 7 | — | 0090-elements-2.js |
| hasUnits | 4230 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4238 | 7 | — | 0090-elements-2.js |
| numberNodes | 4248 | 41 | — | 0090-elements-2.js |
| plainInto | 4290 | 14 | — | 0090-elements-2.js |
| groupText | 4310 | 14 | — | 0090-elements-2.js |
| mathWords | 4328 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4392 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4423 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4460 | 7 | — | 0090-elements-2.js |
| showResult | 4467 | 20 | — | 0090-elements-2.js |
| showReply | 4487 | 1 | — | 0090-elements-2.js |
| fitLines | 4490 | 34 | — | 0090-elements-2.js |
| isMathWord | 4527 | 1 | — | 0090-elements-2.js |
| mathResult | 4530 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4741 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4742 | 6 | — | 0090-elements-2.js |
| argName | 4828 | 8 | — | 0090-elements-2.js |
| argNames | 4836 | 1 | — | 0090-elements-2.js |
| kindText | 4837 | 7 | — | 0090-elements-2.js |
| localMessage | 4846 | 16 | — | 0090-elements-2.js |
| sayable | 4870 | 1 | — | 0090-elements-2.js |
| POLE | 4871 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4872 | 1 | — | 0090-elements-2.js |
| typedCall | 4874 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4878 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4889 | 1 | — | 0100-giac-1.js |
| casKind | 4893 | 4 | — | 0100-giac-1.js |
| lateReply | 4897 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4899 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4912 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4913 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4923 | 7 | — | 0100-giac-1.js |
| casHint | 4931 | 13 | — | 0100-giac-1.js |
| casLoad | 4947 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4951 | 9 | — | 0100-giac-1.js |
| casFailText | 4962 | 1 | — | 0100-giac-1.js |
| casPlain | 4969 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4970 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4975 | 6 | — | 0100-giac-1.js |
| casChecks | 4984 | 1 | — | 0100-giac-1.js |
| casSame | 4985 | 1 | — | 0100-giac-1.js |
| casClose | 4985 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4986 | 1 | — | 0100-giac-1.js |
| casCheck | 4986 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4993 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5023 | 21 | — | 0100-giac-1.js |
| casAngled | 5049 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5055 | 16 | — | 0100-giac-1.js |
| casSigned | 5074 | 9 | — | 0100-giac-1.js |
| casTry | 5084 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5232 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5255 | 65 | — | 0100-giac-1.js |
| whyNone | 5321 | 6 | — | 0100-giac-1.js |
| topArgs | 5328 | 10 | — | 0100-giac-1.js |
| orderNote | 5340 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5343 | 1 | — | 0100-giac-1.js |
| engineForm | 5344 | 1 | — | 0100-giac-1.js |
| exactAgain | 5355 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5366 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5404 | 15 | — | 0100-giac-1.js |
| quantityName | 5419 | 1 | — | 0100-giac-1.js |
| dimText | 5421 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5433 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5443 | 11 | — | 0100-giac-1.js |
| targetOf | 5455 | 19 | — | 0100-giac-1.js |
| dimSum | 5475 | 1 | — | 0100-giac-1.js |
| powersOf | 5476 | 1 | — | 0100-giac-1.js |
| sourceOf | 5478 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5497 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5498 | 1 | — | 0100-giac-1.js |
| otherKind | 5499 | 1 | — | 0100-giac-1.js |
| nearKind | 5502 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5560 | 25 | — | 0100-giac-1.js |
| showPreview | 5593 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5605 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5606 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5607 | 39 | — | 0100-giac-1.js |
| inchHint | 5649 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5663 | 1 | — | 0100-giac-1.js |
| symbolNote | 5666 | 21 | — | 0100-giac-1.js |
| inNote | 5688 | 4 | — | 0100-giac-1.js |
| inchNote | 5692 | 10 | — | 0100-giac-1.js |
| cutMessage | 5703 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5725 | 1 | — | 0100-giac-1.js |
| fieldStep | 5726 | 1 | — | 0100-giac-1.js |
| later | 5727 | 1 | — | 0100-giac-1.js |
| waits | 5728 | 1 | — | 0100-giac-1.js |
| commit | 5749 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5768 | 5 | — | 0100-giac-1.js |
| unanswered | 5775 | 7 | — | 0100-giac-1.js |
| exactCame | 5785 | 3 | — | 0100-giac-1.js |
| commitWork | 5788 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6073 | 1 | — | 0100-giac-1.js |
| keptStale | 6074 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6078 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6082 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6092 | 12 | — | 0100-giac-1.js |
| keepLine | 6104 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6145 | 20 | — | 0100-giac-1.js |
| releaseKept | 6167 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6199 | 1 | — | 0100-giac-1.js |
| keptCut | 6206 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6257 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6282 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6315 | 16 | — | 0100-giac-1.js |
| definitionKept | 6333 | 23 | — | 0100-giac-1.js |
| definitionMade | 6356 | 11 | — | 0100-giac-1.js |
| setInput | 6367 | 12 | — | 0100-giac-1.js |
| hasAns | 6385 | 1 | — | 0110-giac-2.js |
| ansResolved | 6386 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6407 | 7 | — | 0110-giac-2.js |
| announce | 6439 | 7 | — | 0110-giac-2.js |
| formBoxes | 6472 | 1 | — | 0110-giac-2.js |
| cfRow | 6474 | 1 | — | 0110-giac-2.js |
| cfCol | 6475 | 1 | — | 0110-giac-2.js |
| cfOp | 6476 | 1 | — | 0110-giac-2.js |
| cfBig | 6477 | 1 | — | 0110-giac-2.js |
| cfT | 6478 | 1 | — | 0110-giac-2.js |
| cfLbl | 6479 | 1 | — | 0110-giac-2.js |
| textWidth | 6579 | 1 | — | 0110-giac-2.js |
| cfTeX | 6581 | 1 | — | 0110-giac-2.js |
| renderTeX | 6582 | 4 | — | 0110-giac-2.js |
| scanBox | 6590 | 11 | — | 0110-giac-2.js |
| boxText | 6602 | 5 | — | 0110-giac-2.js |
| asUnknown | 6610 | 5 | — | 0110-giac-2.js |
| formUnknown | 6618 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6620 | 9 | — | 0110-giac-2.js |
| formVar | 6630 | 5 | — | 0110-giac-2.js |
| formValue | 6635 | 10 | — | 0110-giac-2.js |
| eqNames | 6646 | 4 | — | 0110-giac-2.js |
| countEq | 6650 | 1 | — | 0110-giac-2.js |
| formProblems | 6652 | 36 | — | 0110-giac-2.js |
| formMissing | 6689 | 9 | — | 0110-giac-2.js |
| openForm | 6699 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6822 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6884 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6908 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6958 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6962 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6997 | 7 | — | 0110-giac-2.js |
| showCellPos | 7004 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7009 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7038 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7048 | 1 | — | 0110-giac-2.js |
| buildEquations | 7049 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7083 | 2 | — | 0110-giac-2.js |
| removeEquation | 7085 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7096 | 6 | — | 0110-giac-2.js |
| eqSide | 7103 | 5 | — | 0110-giac-2.js |
| solveExpr | 7108 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7122 | 4 | — | 0110-giac-2.js |
| closeForm | 7126 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7138 | 4 | — | 0110-giac-2.js |
| focusBox | 7145 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7154 | 11 | — | 0110-giac-2.js |
| formEnter | 7168 | 17 | — | 0110-giac-2.js |
| formChanged | 7185 | 68 | — | 0110-giac-2.js |
| revealResult | 7257 | 14 | — | 0110-giac-2.js |
| formInsert | 7272 | 17 | — | 0110-giac-2.js |
| formCalculate | 7289 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7322 | 8 | — | 0110-giac-2.js |
| formRestore | 7330 | 8 | — | 0110-giac-2.js |
| formRemember | 7339 | 19 | — | 0110-giac-2.js |
| keepDraft | 7361 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7366 | 5 | — | 0110-giac-2.js |
| formStep | 7372 | 14 | — | 0110-giac-2.js |
| formClear | 7386 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7397 | 23 | — | 0110-giac-2.js |
| matrixCells | 7421 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7431 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7444 | 8 | — | 0110-giac-2.js |
| tableIn | 7461 | 18 | — | 0110-giac-2.js |
| splitRow | 7479 | 1 | — | 0110-giac-2.js |
| pasteValue | 7495 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7503 | 10 | — | 0110-giac-2.js |
| pastedValues | 7514 | 7 | — | 0110-giac-2.js |
| pastedCells | 7522 | 8 | — | 0110-giac-2.js |
| pasteText | 7532 | 6 | — | 0110-giac-2.js |
| clipApi | 7541 | 1 | — | 0110-giac-2.js |
| clipShow | 7544 | 4 | — | 0110-giac-2.js |
| clipLook | 7548 | 8 | — | 0110-giac-2.js |
| clipPaste | 7556 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7569 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7638 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7647 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7676 | 27 | — | 0110-giac-2.js |
| parseBlock | 7704 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7718 | 21 | — | 0110-giac-2.js |
| formPaste | 7739 | 28 | — | 0110-giac-2.js |
| splitTop | 7769 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7780 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7823 | 9 | — | 0110-giac-2.js |
| hasX | 7838 | 1 | — | 0110-giac-2.js |
| r6 | 7839 | 1 | — | 0110-giac-2.js |
| eqVars | 7840 | 4 | — | 0110-giac-2.js |
| formGraphable | 7844 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7864 | 12 | — | 0110-giac-2.js |
| around | 7876 | 1 | — | 0110-giac-2.js |
| pairText | 7878 | 1 | — | 0110-giac-2.js |
| formGraph | 7879 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7963 | 11 | — | 0120-giac-3.js |
| plotSystem | 7975 | 15 | — | 0120-giac-3.js |
| matrixRows | 8001 | 15 | — | 0120-giac-3.js |
| graphRoute | 8016 | 39 | — | 0120-giac-3.js |
| graphOf | 8055 | 23 | — | 0120-giac-3.js |
| graphLabel | 8079 | 2 | — | 0120-giac-3.js |
| plottable | 8086 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8095 | 1 | — | 0120-giac-3.js |
| beforeClose | 8097 | 4 | — | 0120-giac-3.js |
| selectBox | 8103 | 17 | — | 0120-giac-3.js |
| firstPart | 8122 | 1 | — | 0120-giac-3.js |
| referenceParts | 8136 | 1 | — | 0120-giac-3.js |
| referenceText | 8137 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8138 | 1 | — | 0120-giac-3.js |
| lineRefs | 8140 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8141 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8168 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8190 | 1 | — | 0120-giac-3.js |
| asValue | 8193 | 1 | — | 0120-giac-3.js |
| refsPut | 8195 | 23 | — | 0120-giac-3.js |
| putAns | 8224 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8235 | 1 | — | 0120-giac-3.js |
| isOwnName | 8246 | 1 | — | 0120-giac-3.js |
| ansApart | 8247 | 1 | — | 0120-giac-3.js |
| ansFixed | 8248 | 12 | — | 0120-giac-3.js |
| ansNot | 8260 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8274 | 1 | — | 0120-giac-3.js |
| hasConstant | 8307 | 4 | — | 0120-giac-3.js |
| rowValue | 8312 | 9 | — | 0120-giac-3.js |
| wrapValue | 8326 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8329 | 7 | — | 0120-giac-3.js |
| roundHowText | 8337 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8343 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8349 | 1 | — | 0120-giac-3.js |
| sureZeros | 8354 | 5 | — | 0120-giac-3.js |
| farFrom | 8360 | 8 | — | 0120-giac-3.js |
| halfUlp | 8369 | 1 | — | 0120-giac-3.js |
| keptValue | 8377 | 11 | — | 0120-giac-3.js |
| applyUnc | 8390 | 1 | — | 0120-giac-3.js |
| settlePM | 8395 | 1 | — | 0120-giac-3.js |
| settleUnc | 8400 | 24 | — | 0120-giac-3.js |
| pmRight | 8441 | 1 | — | 0120-giac-3.js |
| lossKind | 8442 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8457 | 1 | — | 0120-giac-3.js |
| lossFound | 8461 | 18 | — | 0120-giac-3.js |
| settleLoss | 8481 | 35 | — | 0120-giac-3.js |
| lossPreview | 8518 | 6 | — | 0120-giac-3.js |
| decParts | 8526 | 1 | — | 0120-giac-3.js |
| sigDigits | 8528 | 1 | — | 0120-giac-3.js |
| roundSig | 8530 | 1 | — | 0120-giac-3.js |
| decAgree | 8532 | 1 | — | 0120-giac-3.js |
| curPrecision | 8534 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8538 | 1 | — | 0120-giac-3.js |
| ansBack | 8554 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8572 | 1 | — | 0120-giac-3.js |
| bigGet | 8578 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8581 | 1 | — | 0120-giac-3.js |
| bigTried | 8582 | 1 | — | 0120-giac-3.js |
| hpGet | 8583 | 1 | — | 0120-giac-3.js |
| selUnc | 8587 | 5 | — | 0120-giac-3.js |
| lineUsable | 8593 | 1 | — | 0120-giac-3.js |
| refApprox | 8595 | 7 | — | 0120-giac-3.js |
| refineRefs | 8606 | 36 | — | 0120-giac-3.js |
| askExact | 8652 | 8 | — | 0120-giac-3.js |
| askValue | 8660 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8676 | 23 | — | 0120-giac-3.js |
| knowSure | 8701 | 26 | — | 0120-giac-3.js |
| sureRefs | 8728 | 6 | — | 0120-giac-3.js |
| lineAgain | 8739 | 1 | — | 0120-giac-3.js |
| ungrouped | 8740 | 1 | — | 0120-giac-3.js |
| bigExact | 8741 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8782 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8794 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8800 | 4 | — | 0120-giac-3.js |
| insertResult | 8805 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8844 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8853 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8855 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8861 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8862 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8870 | 1 | — | 0120-giac-3.js |
| renderHistory | 8878 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8917 | 4 | — | 0120-giac-3.js |
| drawOlder | 8921 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8936 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8940 | 12 | — | 0120-giac-3.js |
| historyItem | 8953 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9016 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9042 | 16 | — | 0120-giac-3.js |
| oneItems | 9065 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9066 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9067 | 11 | — | 0120-giac-3.js |
| oneLines | 9078 | 14 | — | 0120-giac-3.js |
| edgeFade | 9094 | 6 | — | 0120-giac-3.js |
| fadeSel | 9104 | 1 | — | 0120-giac-3.js |
| fadesIn | 9105 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9118 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9130 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9161 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9213 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9214 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9222 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9257 | 1 | — | 0120-giac-3.js |
| historyMenu | 9258 | 93 | — | 0120-giac-3.js |
| functionOfX | 9354 | 8 | — | 0120-giac-3.js |
| outerParens | 9363 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9382 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9441 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9451 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9461 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9474 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9479 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9491 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9493 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9506 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9509 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9529 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9535 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9536 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9543 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9573 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9574 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9578 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9596 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9714 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9762 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9953 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10015 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10050 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10071 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11185 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11199 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11202 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11209 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11230 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11231 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11243 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11253 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11315 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11355 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11488 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11530 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11537 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11538 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11550 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11551 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11552 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11553 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11559 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11585 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11599 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11606 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11622 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11691 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11733 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11742 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11751 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11760 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11770 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11786 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11794 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11800 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11816 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11821 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11833 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11834 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11836 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11839 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11845 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11858 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11859 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11861 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11868 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11889 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11900 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11905 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11926 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11936 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11946 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11953 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11961 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11962 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12011 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12015 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12025 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12074 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12092 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12093 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12094 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12095 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12098 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12103 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12110 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12113 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12126 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12128 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12139 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12147 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12175 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12177 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12191 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12207 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12241 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12255 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12262 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12263 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12275 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12280 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12442 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12452 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12470 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12479 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12500 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12506 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12527 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12533 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12543 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12558 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12590 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12595 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12634 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12664 | 4 | — | 0150-a-line-of-the.js |
| layers | 12668 | 17 | — | 0150-a-line-of-the.js |
| panel | 12687 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12732 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12807 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12815 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12832 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12883 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12913 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12940 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12945 | 14 | — | 0160-examples.js |
| runStarter | 12959 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12969 | 1 | — | 0160-examples.js |
| useExample | 13111 | 4 | — | 0160-examples.js |
| openExamples | 13115 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13151 | 8 | — | 0170-catalogs.js |
| readCatalog | 13166 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13232 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13240 | 7 | — | 0170-catalogs.js |
| catName | 13288 | 1 | — | 0170-catalogs.js |
| openCatalog | 13458 | 68 | — | 0170-catalogs.js |
| localName | 13531 | 8 | — | 0170-catalogs.js |
| catalogRow | 13539 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13579 | 6 | — | 0170-catalogs.js |
| argSep | 13587 | 1 | — | 0170-catalogs.js |
| syntaxText | 13588 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13599 | 4 | — | 0170-catalogs.js |
| useItem | 13603 | 5 | — | 0170-catalogs.js |
| unitText | 13646 | 5 | — | 0170-catalogs.js |
| loadSugData | 13651 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13658 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13686 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13702 | 15 | — | 0170-catalogs.js |
| unitsIn | 13719 | 14 | — | 0170-catalogs.js |
| unitNote | 13733 | 1 | — | 0170-catalogs.js |
| conversionChips | 13771 | 13 | — | 0170-catalogs.js |
| nameChips | 13786 | 40 | — | 0170-catalogs.js |
| unitCategory | 13827 | 4 | — | 0170-catalogs.js |
| showSuggest | 13831 | 11 | — | 0170-catalogs.js |
| applySuggest | 13843 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13870 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13912 | 62 | — | 0170-catalogs.js |
| argContext | 13980 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13998 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14035 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14067 | 1 | — | 0180-plot.js |
| topParts | 14069 | 12 | — | 0180-plot.js |
| topEquals | 14082 | 9 | — | 0180-plot.js |
| polarText | 14092 | 1 | — | 0180-plot.js |
| lineItems | 14094 | 28 | — | 0180-plot.js |
| equal2dKey | 14126 | 1 | — | 0180-plot.js |
| equal2dFor | 14127 | 9 | — | 0180-plot.js |
| plotItems | 14136 | 7 | — | 0180-plot.js |
| itemDefines | 14146 | 1 | — | 0180-plot.js |
| boxKind | 14161 | 1 | — | 0180-plot.js |
| tRange | 14163 | 1 | — | 0180-plot.js |
| sampleCurve | 14165 | 28 | — | 0180-plot.js |
| marchCells | 14195 | 48 | — | 0180-plot.js |
| gridAxis | 14243 | 1 | — | 0180-plot.js |
| computeImplicit | 14245 | 50 | — | 0180-plot.js |
| implicitWindow | 14296 | 8 | — | 0180-plot.js |
| shownExpr | 14307 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14319 | 1 | — | 0190-sliders.js |
| fkLetters | 14322 | 4 | — | 0190-sliders.js |
| sliderLetters | 14326 | 10 | — | 0190-sliders.js |
| withSliders | 14337 | 4 | — | 0190-sliders.js |
| sliderOf | 14344 | 9 | — | 0190-sliders.js |
| sliderSet | 14353 | 5 | — | 0190-sliders.js |
| sliderValues | 14358 | 5 | — | 0190-sliders.js |
| sliderShown | 14363 | 1 | — | 0190-sliders.js |
| sliderBox | 14366 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14494 | 22 | — | 0190-sliders.js |
| sliderGif | 14518 | 39 | — | 0190-sliders.js |
| frameWithBand | 14558 | 12 | — | 0190-sliders.js |
| closedCurve | 14572 | 6 | — | 0190-sliders.js |
| selfCrossings | 14584 | 35 | — | 0190-sliders.js |
| crossesItself | 14619 | 40 | — | 0190-sliders.js |
| polarCover | 14668 | 42 | — | 0190-sliders.js |
| overlapShare | 14710 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14750 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14781 | 1 | — | 0190-sliders.js |
| curveValue | 14782 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14803 | 23 | — | 0190-sliders.js |
| computeCurves | 14826 | 12 | — | 0190-sliders.js |
| curvesBox | 14839 | 8 | — | 0190-sliders.js |
| drawCurves | 14847 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14867 | 10 | — | 0190-sliders.js |
| openPlot | 14877 | 213 | — | 0190-sliders.js |
| openPlotWith | 15098 | 30 | — | 0190-sliders.js |
| askEngine | 15133 | 4 | — | 0190-sliders.js |
| askNumber | 15142 | 4 | — | 0190-sliders.js |
| askText | 15148 | 1 | — | 0190-sliders.js |
| withoutC | 15152 | 8 | — | 0190-sliders.js |
| applyPending | 15161 | 45 | — | 0190-sliders.js |
| compute | 15206 | 98 | — | 0190-sliders.js |
| autoView | 15304 | 50 | — | 0190-sliders.js |
| ctlRoom | 15355 | 4 | — | 0190-sliders.js |
| withoutRoom | 15360 | 5 | — | 0190-sliders.js |
| gifRoom | 15366 | 5 | — | 0190-sliders.js |
| niceStep | 15371 | 6 | — | 0190-sliders.js |
| fmt | 15378 | 7 | — | 0190-sliders.js |
| gridValues | 15387 | 8 | — | 0190-sliders.js |
| viewOk | 15396 | 4 | — | 0190-sliders.js |
| draw | 15400 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15511 | 27 | — | 0190-sliders.js |
| shortValue | 15540 | 10 | — | 0190-sliders.js |
| zoom | 15550 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15581 | 134 | — | 0190-sliders.js |
| showPoint | 15715 | 22 | — | 0190-sliders.js |
| setItems | 15738 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15770 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15818 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15819 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15824 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15840 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15844 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15845 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15860 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15889 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15903 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15928 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15990 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16002 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16014 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16028 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16034 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16043 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16069 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16087 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16111 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16123 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16132 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16135 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16137 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16145 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16165 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16188 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16198 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16212 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16240 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16246 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16270 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16290 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16313 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16319 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16326 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16348 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16379 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16385 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16395 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16427 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16447 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16449 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16459 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16477 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16485 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16492 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16509 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16521 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16534 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16536 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16541 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16547 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16548 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16550 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16551 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16558 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16568 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16576 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16628 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16649 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16654 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16662 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16677 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16709 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16778 | 65 | — | 0230-area.js |
| syncAreaBox | 16844 | 8 | — | 0230-area.js |
| setAreaOpen | 16854 | 11 | — | 0230-area.js |
| revToggled | 16867 | 11 | — | 0230-area.js |
| revFailed | 16886 | 6 | — | 0230-area.js |
| revLit | 16892 | 1 | — | 0230-area.js |
| revTo3d | 16893 | 25 | — | 0230-area.js |
| revHint | 16920 | 13 | — | 0230-area.js |
| revReady | 16935 | 7 | — | 0230-area.js |
| buildShapes | 16946 | 27 | — | 0230-area.js |
| buildShapes2d | 16973 | 1 | — | 0230-area.js |
| drawShape2d | 16976 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16988 | 23 | — | 0230-area.js |
| areaG | 17011 | 1 | — | 0230-area.js |
| areaTyped | 17015 | 1 | — | 0230-area.js |
| areaPairChanged | 17016 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17088 | 16 | — | 0230-area.js |
| findCrossings | 17108 | 44 | — | 0230-area.js |
| crossingsOver | 17155 | 12 | — | 0230-area.js |
| short | 17168 | 1 | — | 0230-area.js |
| splitRoots | 17170 | 8 | — | 0230-area.js |
| computeArea | 17181 | 12 | — | 0230-area.js |
| areaNotDrawn | 17194 | 10 | — | 0230-area.js |
| areaKey | 17205 | 4 | — | 0230-area.js |
| showAreaMode | 17209 | 7 | — | 0230-area.js |
| setAreaMode | 17216 | 11 | — | 0230-area.js |
| revealArea | 17228 | 9 | — | 0230-area.js |
| computeAreaOnly | 17238 | 95 | — | 0230-area.js |
| seriesY | 17335 | 11 | — | 0230-area.js |
| drawArea | 17346 | 88 | — | 0230-area.js |
| fmtK | 17435 | 5 | — | 0230-area.js |
| revState | 17441 | 4 | — | 0230-area.js |
| revUndoable | 17445 | 12 | — | 0230-area.js |
| revRestore | 17457 | 7 | — | 0230-area.js |
| revOpen | 17465 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17485 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17487 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17492 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17504 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17507 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17520 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17535 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17584 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17591 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17598 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17609 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17632 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17653 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17667 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17677 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17681 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17736 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17738 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17884 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17911 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18002 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18148 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18180 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18193 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18209 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18210 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18212 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18224 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18237 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18244 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18248 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18259 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18465 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18482 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18648 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18666 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18669 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18693 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18713 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18720 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18745 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18758 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18824 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18937 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18972 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18985 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19015 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19037 | 1 | — | 0260-volume.js |
| shapeTo3d | 19039 | 7 | — | 0260-volume.js |
| buildVolume3d | 19046 | 146 | — | 0260-volume.js |
| volumeAuto | 19194 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19206 | 7 | — | 0260-volume.js |
| drawSphere | 19215 | 26 | — | 0260-volume.js |
| clearVolume | 19242 | 8 | — | 0260-volume.js |
| setVolumeShade | 19252 | 15 | — | 0260-volume.js |
| solidNow | 19275 | 7 | — | 0260-volume.js |
| showSolidValues | 19282 | 17 | — | 0260-volume.js |
| solidRefresh | 19300 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19305 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19312 | 30 | — | 0260-volume.js |
| volumeSetup | 19343 | 10 | — | 0260-volume.js |
| realRegion | 19363 | 10 | — | 0260-volume.js |
| findRealRegion | 19373 | 58 | — | 0260-volume.js |
| signChanges | 19432 | 9 | — | 0260-volume.js |
| polar | 19441 | 1 | — | 0260-volume.js |
| regionExpr | 19444 | 6 | — | 0260-volume.js |
| regionNumeric | 19452 | 10 | — | 0260-volume.js |
| regionDigits | 19463 | 1 | — | 0260-volume.js |
| regionExact | 19469 | 1 | — | 0260-volume.js |
| regionIntegral | 19472 | 8 | — | 0260-volume.js |
| aboutValue | 19481 | 1 | — | 0260-volume.js |
| computeVolume | 19484 | 32 | — | 0260-volume.js |
| encOffer | 19519 | 9 | — | 0260-volume.js |
| computeSurface | 19530 | 71 | — | 0260-volume.js |
| encD | 19624 | 1 | — | 0260-volume.js |
| encGrid | 19626 | 5 | — | 0260-volume.js |
| encParts | 19632 | 22 | — | 0260-volume.js |
| encEdge | 19656 | 14 | — | 0260-volume.js |
| nearSimples | 19671 | 12 | — | 0260-volume.js |
| nearSimple | 19683 | 1 | — | 0260-volume.js |
| shiftSq | 19685 | 1 | — | 0260-volume.js |
| encValues | 19687 | 1 | — | 0260-volume.js |
| encRound | 19689 | 39 | — | 0260-volume.js |
| encRect | 19730 | 33 | — | 0260-volume.js |
| encSum | 19765 | 28 | — | 0260-volume.js |
| encNumeric | 19795 | 6 | — | 0260-volume.js |
| encText | 19802 | 12 | — | 0260-volume.js |
| encExpr | 19816 | 13 | — | 0260-volume.js |
| encIntegral | 19831 | 20 | — | 0260-volume.js |
| encRegion | 19854 | 34 | — | 0260-volume.js |
| computeEnclosed | 19889 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19979 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19980 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19993 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20005 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20026 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20028 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20128 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20201 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20218 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20218 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20220 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20228 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20243 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20251 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20257 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20292 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20302 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20314 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20398 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20404 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20413 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20494 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20503 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20528 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20559 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20625 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20645 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20658 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20669 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20670 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20676 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20739 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20776 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20790 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20791 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20797 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20821 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20830 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20865 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20872 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20875 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20882 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20900 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20907 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20935 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20941 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20942 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21132 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21145 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21195 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21203 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21219 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21253 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21271 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21272 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21279 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21285 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21297 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21302 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21317 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21336 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21357 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21407 | 10 | — | 0290-3d-plot-1.js |
| labText | 21418 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21421 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21422 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21433 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21448 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21453 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21472 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21487 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21516 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21518 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21520 | 1 | — | 0290-3d-plot-1.js |
| digits | 21522 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21532 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21536 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21543 | 29 | — | 0290-3d-plot-1.js |
| digText | 21573 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21582 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21584 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21586 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21590 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21602 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21682 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21691 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21707 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21714 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21887 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21914 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21943 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21964 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21976 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21989 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22002 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22060 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22063 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22092 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22170 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22201 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22242 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22287 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22294 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22300 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22309 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22314 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22320 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22321 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22322 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22326 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22327 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22328 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22336 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22388 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22412 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22469 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22499 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22532 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22556 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22563 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22622 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22629 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22840 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22859 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22902 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22905 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22906 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22908 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22912 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22918 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23033 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23082 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23102 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23237 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23250 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23307 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23428 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23593 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23636 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23837 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23858 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23860 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23871 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23890 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23921 | 1 | — | 0310-3d-plot-3.js |
| pp | 23923 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23926 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23933 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23943 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23950 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23988 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24028 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24036 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24043 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24073 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24075 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24082 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24099 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24113 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24188 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24303 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24373 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24402 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24455 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24480 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24539 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24551 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24803 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24807 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25594 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25607 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25628 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25659 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25882 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25892 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25898 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25904 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25915 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25916 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25929 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25962 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25976 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25996 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26019 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26043 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26063 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26080 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26085 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26091 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26106 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26123 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26149 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26163 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26187 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26200 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26227 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26771 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26777 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26781 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26782 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26783 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26789 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26808 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26866 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26870 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26876 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26884 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26897 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27102 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27159 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27162 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27165 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27166 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27167 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27193 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27200 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27212 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27221 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27241 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27264 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27270 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27274 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27293 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27331 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27375 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27409 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27411 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27412 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27418 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27420 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27432 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27445 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27457 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27468 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27487 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27500 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27522 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27529 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27541 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27546 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27591 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27619 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27634 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27682 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27930 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27955 | 14 | — | 0380-user-definitions.js |
| noteNames | 27970 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27989 | 8 | — | 0380-user-definitions.js |
| noArgument | 27998 | 1 | — | 0380-user-definitions.js |
| savedForm | 28000 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28005 | 30 | — | 0380-user-definitions.js |
| renameDef | 28039 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28050 | 5 | — | 0380-user-definitions.js |
| defsNow | 28088 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28094 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28110 | 1 | — | 0380-user-definitions.js |
| openDefs | 28111 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28266 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28274 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28293 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28321 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28331 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28332 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28341 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28352 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28362 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28406 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28427 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28439 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28452 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28465 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28466 | 28 | — | 0400-history-search-selection.js |
| selKey | 28499 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28500 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28524 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28549 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28557 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28586 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28593 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28607 | 15 | — | 0400-history-search-selection.js |
| selMore | 28622 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28695 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28700 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28712 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28713 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28729 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28738 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28768 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28782 | 7 | — | 0410-memory-keys.js |
| showMemory | 28789 | 11 | — | 0410-memory-keys.js |
| memOp | 28806 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28825 | 1 | — | 0410-memory-keys.js |
| memRecall | 28834 | 3 | — | 0410-memory-keys.js |
| memAdd | 28839 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28909 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28923 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28940 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28945 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28962 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28972 | 5 | — | 0420-what-is-new.js |
| CARDS | 28979 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28987 | 5 | — | 0420-what-is-new.js |
| closeNews | 28994 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28995 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29039 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29062 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29063 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29066 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29077 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29079 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29107 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29113 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29121 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29126 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29135 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29185 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29187 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29203 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29213 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29223 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29231 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29233 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29254 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29276 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29294 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29303 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29320 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29323 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29329 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29338 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29348 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29359 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29384 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29388 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29395 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29416 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29417 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29431 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29437 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29443 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29458 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29562 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29569 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29597 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29603 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29612 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29619 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29626 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29632 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29637 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29642 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29643 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29644 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29653 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29658 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29669 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29676 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29700 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29703 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29720 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29751 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29761 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29766 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29769 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29772 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29776 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29787 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29806 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30028 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30045 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30047 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30055 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30059 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30066 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30075 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30082 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30089 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30112 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30113 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30117 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30129 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30143 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30205 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30238 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30325 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30338 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30375 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30377 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30379 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30382 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30389 | 1 | — | 0440-everyday-calculations.js |
| grown | 30392 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30394 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30473 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30475 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30514 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30543 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30545 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30567 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30626 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30636 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30646 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30744 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30818 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30867 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30944 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30988 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30998 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31058 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31067 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31089 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31095 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31141 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31156 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31160 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31166 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31172 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31219 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31235 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31237 | 5 | — | 0460-statistics-1.js |
| statNum | 31243 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31258 | 5 | — | 0460-statistics-1.js |
| statVal | 31267 | 4 | — | 0460-statistics-1.js |
| statPlain | 31279 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31290 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31302 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31314 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31327 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31334 | 4 | — | 0460-statistics-1.js |
| statMedian | 31344 | 1 | — | 0460-statistics-1.js |
| statSum | 31348 | 5 | — | 0460-statistics-1.js |
| statOne | 31354 | 17 | — | 0460-statistics-1.js |
| allSame | 31374 | 1 | — | 0460-statistics-1.js |
| statLine | 31377 | 17 | — | 0460-statistics-1.js |
| statR2 | 31396 | 10 | — | 0460-statistics-1.js |
| statModels | 31407 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31524 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31538 | 1 | — | 0460-statistics-1.js |
| notePut | 31539 | 1 | — | 0460-statistics-1.js |
| noteSum | 31540 | 1 | — | 0460-statistics-1.js |
| cellPut | 31543 | 1 | — | 0460-statistics-1.js |
| cellSum | 31544 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31545 | 21 | — | 0460-statistics-1.js |
| slipKey | 31594 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31596 | 155 | — | 0460-statistics-1.js |
| importDecode | 31768 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31786 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31807 | 7 | — | 0460-statistics-1.js |
| importParse | 31815 | 33 | — | 0460-statistics-1.js |
| importFailText | 31848 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31862 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31877 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31953 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31977 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31983 | 2 | — | 0460-statistics-1.js |
| noteWord | 31987 | 1 | — | 0460-statistics-1.js |
| noteUses | 31989 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32003 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32693 | 9 | — | 0470-statistics-2.js |
| DISTS | 32703 | 7 | — | 0470-statistics-2.js |
| distCheck | 32712 | 7 | — | 0470-statistics-2.js |
| distPdf | 32720 | 14 | — | 0470-statistics-2.js |
| distMoments | 32755 | 7 | — | 0470-statistics-2.js |
| distRange | 32762 | 8 | — | 0470-statistics-2.js |
| distExpr | 32776 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32791 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32811 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32854 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32882 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32898 | 8 | — | 0470-statistics-2.js |
| tickNum | 32906 | 1 | — | 0470-statistics-2.js |
| binStep | 32910 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32921 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32923 | 1 | — | 0470-statistics-2.js |
| statsNow | 32929 | 1 | — | 0470-statistics-2.js |
| statsWith | 32936 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32948 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32971 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32985 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33739 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33745 | 5 | — | 0470-statistics-2.js |
| unitKind | 33763 | 1 | — | 0470-statistics-2.js |
| convUnits | 33766 | 1 | — | 0470-statistics-2.js |
| unitShort | 33768 | 1 | — | 0470-statistics-2.js |
| unitName | 33770 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33772 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33773 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33775 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33777 | 4 | — | 0470-statistics-2.js |
| plainText | 33787 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33789 | 6 | — | 0470-statistics-2.js |
| currencySign | 33796 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33803 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33809 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33811 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33814 | 1 | — | 0470-statistics-2.js |
| unitParts | 33816 | 13 | — | 0470-statistics-2.js |
| unitWords | 33830 | 1 | — | 0470-statistics-2.js |
| unitFind | 33832 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33854 | 33 | — | 0470-statistics-2.js |
| openConverter | 33889 | 5 | — | 0470-statistics-2.js |
| convertPane | 33901 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33908 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34372 | 1 | — | 0480-tools-1.js |
| toolMatches | 34373 | 6 | — | 0480-tools-1.js |
| toolTexts | 34384 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34397 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34406 | 4 | — | 0480-tools-1.js |
| toolMoment | 34415 | 1 | — | 0480-tools-1.js |
| toolCopy | 34416 | 1 | — | 0480-tools-1.js |
| toolKeep | 34417 | 1 | — | 0480-tools-1.js |
| toolMemo | 34419 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34420 | 1 | — | 0480-tools-1.js |
| itApi | 34421 | 8 | — | 0480-tools-1.js |
| loadCAD | 34430 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34436 | 4 | — | 0480-tools-1.js |
| cadApi | 34440 | 12 | — | 0480-tools-1.js |
| openCAD | 34452 | 4 | — | 0480-tools-1.js |
| pickCad | 34458 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34483 | 8 | — | 0480-tools-1.js |
| cadArrived | 34491 | 26 | — | 0480-tools-1.js |
| loadAR | 34518 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34521 | 4 | — | 0480-tools-1.js |
| arApi | 34527 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34534 | 3 | — | 0480-tools-1.js |
| loadTech | 34540 | 4 | — | 0480-tools-1.js |
| jsonOf | 34544 | 1 | — | 0480-tools-1.js |
| techApi | 34545 | 23 | — | 0480-tools-1.js |
| openTech | 34568 | 3 | — | 0480-tools-1.js |
| openToolLine | 34572 | 1 | — | 0480-tools-1.js |
| itKindOf | 34577 | 17 | — | 0480-tools-1.js |
| itWork | 34594 | 4 | — | 0480-tools-1.js |
| itPreview | 34599 | 8 | — | 0480-tools-1.js |
| itCommit | 34608 | 13 | — | 0480-tools-1.js |
| updateItBand | 34624 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34640 | 3 | — | 0480-tools-1.js |
| useTool | 34643 | 11 | — | 0480-tools-1.js |
| toolRow | 34654 | 5 | — | 0480-tools-1.js |
| openTools | 34659 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34725 | 2 | — | 0480-tools-1.js |
| PV | 34728 | 23 | — | 0480-tools-1.js |
| PHYS | 34753 | 146 | — | 0480-tools-1.js |
| typedSig | 34901 | 8 | — | 0480-tools-1.js |
| sigRound | 34913 | 17 | — | 0480-tools-1.js |
| unitShow | 34931 | 1 | — | 0480-tools-1.js |
| supNum | 34932 | 1 | — | 0480-tools-1.js |
| unitDim | 34935 | 8 | — | 0480-tools-1.js |
| closedExpr | 34946 | 1 | — | 0480-tools-1.js |
| physValue | 34947 | 16 | — | 0480-tools-1.js |
| physParse | 34964 | 6 | — | 0480-tools-1.js |
| physAsk | 34983 | 1 | — | 0480-tools-1.js |
| physGate | 34985 | 21 | — | 0480-tools-1.js |
| physSolve | 35006 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35058 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35255 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35256 | 1 | — | 0480-tools-1.js |
| prRng | 35259 | 5 | — | 0480-tools-1.js |
| prGcd | 35264 | 1 | — | 0480-tools-1.js |
| prQ | 35265 | 1 | — | 0480-tools-1.js |
| prQtext | 35266 | 1 | — | 0480-tools-1.js |
| prPoly | 35269 | 9 | — | 0480-tools-1.js |
| prMake | 35279 | 75 | — | 0480-tools-1.js |
| prSteps | 35355 | 1 | — | 0480-tools-1.js |
| prAsk | 35356 | 6 | — | 0480-tools-1.js |
| prAnswer | 35363 | 8 | — | 0480-tools-1.js |
| prParts | 35372 | 7 | — | 0480-tools-1.js |
| prJudge | 35380 | 23 | — | 0480-tools-1.js |
| prHint | 35404 | 11 | — | 0480-tools-1.js |
| prRedo | 35415 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35416 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35417 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35421 | 2 | — | 0480-tools-1.js |
| prIsIT | 35423 | 1 | — | 0480-tools-1.js |
| prSub | 35424 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35425 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35426 | 76 | — | 0480-tools-1.js |
| prAskIT | 35502 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35528 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35540 | 18 | — | 0480-tools-1.js |
| prHintIT | 35559 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35587 | 32 | — | 0480-tools-1.js |
| itGoName | 35735 | 6 | — | 0490-tools-2.js |
| itGo | 35741 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35746 | 23 | — | 0490-tools-2.js |
| openITIndex | 35769 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35783 | 13 | — | 0490-tools-2.js |
| prPrint | 35796 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35806 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35916 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36000 | 1 | — | 0490-tools-2.js |
| cardOf | 36009 | 1 | — | 0490-tools-2.js |
| levelName | 36010 | 1 | — | 0490-tools-2.js |
| openLearn | 36011 | 30 | — | 0490-tools-2.js |
| cardGraph | 36042 | 37 | — | 0490-tools-2.js |
| cardExample | 36083 | 18 | — | 0490-tools-2.js |
| cardSection | 36101 | 1 | — | 0490-tools-2.js |
| symLearned | 36118 | 1 | — | 0490-tools-2.js |
| symDictInto | 36119 | 25 | — | 0490-tools-2.js |
| symExample | 36148 | 7 | — | 0490-tools-2.js |
| symSlider | 36156 | 28 | — | 0490-tools-2.js |
| openSymCard | 36185 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36212 | 33 | — | 0490-tools-2.js |
| openCard | 36246 | 34 | — | 0490-tools-2.js |
| autoArgs | 36281 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36282 | 27 | — | 0490-tools-2.js |
| keyWhere | 36313 | 8 | — | 0490-tools-2.js |
| howShown | 36321 | 1 | — | 0490-tools-2.js |
| howGo | 36322 | 1 | — | 0490-tools-2.js |
| howRow | 36323 | 9 | — | 0490-tools-2.js |
| cardForLine | 36333 | 24 | — | 0490-tools-2.js |
| cardKeys | 36358 | 1 | — | 0490-tools-2.js |
| cardHow | 36363 | 7 | — | 0490-tools-2.js |
| lsE | 36371 | 1 | — | 0490-tools-2.js |
| lsS | 36372 | 1 | — | 0490-tools-2.js |
| ownText | 36374 | 1 | — | 0490-tools-2.js |
| lessonFill | 36385 | 10 | — | 0490-tools-2.js |
| prHow | 36397 | 1 | — | 0490-tools-2.js |
| unitSheet | 36400 | 10 | — | 0490-tools-2.js |
| newestLine | 36413 | 1 | — | 0490-tools-2.js |
| openToolId | 36414 | 1 | — | 0490-tools-2.js |
| open3dTry | 36415 | 7 | — | 0490-tools-2.js |
| needLine | 36422 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36423 | 36 | — | 0490-tools-2.js |
| openAppCard | 36459 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36478 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36483 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36491 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36503 | 8 | — | 0500-lists.js |
| openLists | 36511 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36535 | 2 | — | 0510-result-actions.js |
| copyActs | 36537 | 1 | — | 0510-result-actions.js |
| valueSheet | 36538 | 6 | — | 0510-result-actions.js |
| resultSheet | 36552 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36565 | 7 | — | 0510-result-actions.js |
| keepResult | 36580 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36590 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36766 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36974 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37016 | 1 | — | 0520-settings.js |
| updateChips | 37017 | 12 | — | 0520-settings.js |
| fitBar | 37037 | 6 | — | 0520-settings.js |
| fitEntry | 37062 | 27 | — | 0520-settings.js |
| fieldInSight | 37091 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37101 | 10 | — | 0520-settings.js |
| precisionOther | 37112 | 6 | — | 0520-settings.js |
| cycle | 37118 | 7 | — | 0520-settings.js |
| quickNow | 37129 | 1 | — | 0520-settings.js |
| quickSheet | 37130 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37152 | 6 | — | 0520-settings.js |
| saveSettings | 37163 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37181 | 5 | — | 0530-about.js |
| shareApp | 37187 | 6 | — | 0530-about.js |
| sendFeedback | 37195 | 9 | — | 0530-about.js |
| openAbout | 37204 | 53 | — | 0530-about.js |
| loadLicenses | 37258 | 10 | — | 0530-about.js |
| openLicenses | 37268 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37297 | 1 | — | 0540-pro.js |
| proPrompt | 37303 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37340 | 5 | — | 0540-pro.js |
| openTerms | 37348 | 1 | — | 0540-pro.js |
| cautionLine | 37354 | 4 | — | 0540-pro.js |
| joinSentences | 37359 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37364 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37376 | 1 | — | 0540-pro.js |
| PRO_LINE | 37378 | 24 | — | 0540-pro.js |
| PRO_INFO | 37403 | 32 | — | 0540-pro.js |
| proFeatures | 37439 | 7 | — | 0540-pro.js |
| proIco | 37469 | 6 | — | 0540-pro.js |
| freeFeatures | 37476 | 6 | — | 0540-pro.js |
| openPro | 37482 | 7 | — | 0540-pro.js |
| proStrip | 37493 | 18 | — | 0540-pro.js |
| fillPro | 37511 | 78 | — | 0540-pro.js |
| buyPro | 37589 | 4 | — | 0540-pro.js |
| restorePro | 37593 | 5 | — | 0540-pro.js |
| proChanged | 37599 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37615 | 30 | — | 0550-export.js |
| plainNumber | 37650 | 4 | — | 0550-export.js |
| clearHistImport | 37662 | 4 | histImport | 0550-export.js |
| importHistory | 37666 | 6 | histImport | 0550-export.js |
| csvContext | 37687 | 6 | — | 0550-export.js |
| readContext | 37693 | 13 | — | 0550-export.js |
| mapSnapshot | 37706 | 1 | — | 0550-export.js |
| fitFormOk | 37711 | 1 | — | 0550-export.js |
| histArith | 37712 | 1 | — | 0550-export.js |
| histValueOk | 37713 | 1 | — | 0550-export.js |
| saysExact | 37716 | 1 | — | 0550-export.js |
| keptValueOk | 37717 | 1 | — | 0550-export.js |
| histDec | 37725 | 1 | — | 0550-export.js |
| histKindCell | 37733 | 1 | — | 0550-export.js |
| histValueCell | 37741 | 1 | — | 0550-export.js |
| histSolFits | 37744 | 9 | — | 0550-export.js |
| histValueFits | 37756 | 21 | — | 0550-export.js |
| histToolFromFile | 37781 | 15 | — | 0550-export.js |
| exprForm | 37800 | 1 | — | 0550-export.js |
| histKeyExpr | 37801 | 1 | — | 0550-export.js |
| histFromComma | 37803 | 7 | — | 0550-export.js |
| histFromFile | 37814 | 6 | — | 0550-export.js |
| histExprFromFile | 37823 | 4 | — | 0550-export.js |
| histMinute | 37829 | 1 | — | 0550-export.js |
| histFileSame | 37842 | 23 | — | 0550-export.js |
| histAnswerKey | 37868 | 6 | — | 0550-export.js |
| histSameLine | 37877 | 2 | — | 0550-export.js |
| renumberRead | 37883 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37898 | 6 | — | 0550-export.js |
| parseHistoryFile | 37905 | 98 | — | 0550-export.js |
| histCsvKey | 38028 | 1 | — | 0550-export.js |
| readHistoryFile | 38037 | 85 | histPinned | 0550-export.js |
| historyFileText | 38126 | 1 | — | 0550-export.js |
| exportHistory | 38129 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38153 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38158 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38166 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38176 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38182 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38191 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38209 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38239 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38262 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38274 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38285 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38323 | 7 | — | 0570-back-pause.js |
| resetKeys | 38334 | 5 | — | 0570-back-pause.js |
| resetSheet | 38339 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38364 | 12 | — | 0570-back-pause.js |
| undoReady | 38378 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38382 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38384 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38387 | 7 | — | 0570-back-pause.js |
| resetAll | 38394 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38424 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38433 | 23 | — | 0570-back-pause.js |
| defsOf | 38456 | 1 | — | 0570-back-pause.js |
| namesGone | 38458 | 10 | — | 0570-back-pause.js |
| putBackLater | 38471 | 7 | — | 0570-back-pause.js |
| lostSheet | 38480 | 10 | — | 0570-back-pause.js |
| resetUndo | 38490 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38551 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38560 | 4 | — | 0570-back-pause.js |
| plainObj | 38564 | 1 | — | 0570-back-pause.js |
| keptInner | 38566 | 1 | — | 0570-back-pause.js |
| nameOk | 38568 | 1 | — | 0570-back-pause.js |
| textOk | 38569 | 1 | — | 0570-back-pause.js |
| defVarOk | 38570 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38571 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38574 | 2 | — | 0570-back-pause.js |
| backupValue | 38577 | 57 | — | 0570-back-pause.js |
| backupCheck | 38637 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38686 | 4 | — | 0570-back-pause.js |
| utf8Size | 38711 | 10 | — | 0570-back-pause.js |
| megabytes | 38721 | 1 | — | 0570-back-pause.js |
| groupedInt | 38722 | 1 | — | 0570-back-pause.js |
| backupOver | 38724 | 35 | — | 0570-back-pause.js |
| backupData | 38760 | 24 | — | 0570-back-pause.js |
| backupExport | 38784 | 31 | — | 0570-back-pause.js |
| backupSaved | 38816 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38830 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38848 | 13 | — | 0570-back-pause.js |
| backupArrived | 38862 | 7 | — | 0570-back-pause.js |
| backupSheet | 38870 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38900 | 1 | — | 0570-back-pause.js |
| defineEach | 38902 | 13 | — | 0570-back-pause.js |
| backupApply | 38915 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38966 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38967 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39000 | 3 | — | 0580-boot.js |
| activeSkin | 39003 | 1 | — | 0580-boot.js |
| skinFace | 39005 | 6 | — | 0580-boot.js |
| openSettingAt | 39012 | 8 | — | 0580-boot.js |
| openThemes | 39021 | 5 | — | 0580-boot.js |
| closeSkinTip | 39031 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39032 | 21 | skinTip | 0580-boot.js |
| tellBars | 39056 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39066 | 7 | — | 0580-boot.js |
| addKeyHint | 39074 | 4 | — | 0580-boot.js |
| syncKeyHints | 39078 | 6 | — | 0580-boot.js |
| fitKeyHints | 39086 | 13 | — | 0580-boot.js |
| applyTheme | 39100 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39131 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39156 | 19 | — | 0580-boot.js |
| chooseLanguage | 39178 | 5 | — | 0580-boot.js |
| langAutoLabel | 39184 | 5 | — | 0580-boot.js |
| langAutoNote | 39189 | 1 | — | 0580-boot.js |
| setLanguage | 39190 | 25 | — | 0580-boot.js |
| laterScript | 39243 | 21 | — | 0580-boot.js |
| holdTaps | 39265 | 8 | — | 0580-boot.js |
| boot | 39273 | 33 | — | 0580-boot.js |
| startupMark | 39311 | 8 | — | 0580-boot.js |
| startEngine | 39326 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39370 | 7 | — | 0580-boot.js |

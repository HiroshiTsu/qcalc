# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,479、ページの関数の一番上の関数 1,675、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23436 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31365 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30396 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24828 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5410 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23180 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26266 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32121 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28264 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13973 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34928 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16900 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25480 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22265 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9262 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33173 | 187 | tools | 0480-tools-1.js |
| build3d | 19574 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21258 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20343 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17123 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22057 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11672 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29996 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26619 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32922 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16643 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17686 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4868 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16395 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14675 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11840 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1821 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2818 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28498 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1643 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11003 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1828 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2321 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 26791 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8379 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2783 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26920 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30269 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1825 | 53 | 2 | keepLine, releaseKept |
| histSel | 1803 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1830 | 8 | 2 | liveCell, liveCellOff |
| page | 2112 | 7 | 2 | setPage, settingsChanged |
| sugData | 12786 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1805 | 5 | 2 | memAdd, memOp |
| backupTip | 37107 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1803 | 4 | 2 | closeNews, showNews |
| fromBand | 1831 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5359 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5359 | 3 | 2 | commit, commitWork |
| skinTip | 37172 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1803 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1830 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1901 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1829 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5359 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12225 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12786 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35810 | 1 | 2 | clearHistImport, importHistory |
| S | 859 | 81 | 1 | openSettings |
| NF | 930 | 44 | 1 | applyNumFmt |
| commaMode | 930 | 34 | 1 | applyNumFmt |
| engineReady | 3524 | 11 | 1 | startEngine |
| ansNos | 1661 | 10 | 1 | setAnsNos |
| PRO | 1207 | 6 | 1 | proChanged |
| keysFolded | 2365 | 6 | 1 | foldKeys |
| dualKeys | 2321 | 5 | 1 | applyDualKeys |
| histTouching | 1844 | 4 | 1 | histTouchEnd |
| rpnKeys | 2276 | 4 | 1 | buildKeypad |
| digitsSeen | 27702 | 4 | 1 | digitsMark |
| histReveal | 1834 | 3 | 1 | revealHistLine |
| pinch | 1961 | 3 | 1 | bindPinch |
| engineName | 35324 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1829 | 2 | 1 | showPreview |
| progEl | 2493 | 2 | 1 | progBand |
| rpnEl | 2693 | 2 | 1 | rpnPaint |
| previewTimer | 3524 | 2 | 1 | exprChanged |
| busyTimer | 5359 | 2 | 1 | commitWork |
| flashTimer | 5701 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 810 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 788 | 1 | — | 0040-settings.js |
| clampText | 789 | 1 | — | 0040-settings.js |
| textFactor | 790 | 1 | — | 0040-settings.js |
| textScale | 791 | 1 | — | 0040-settings.js |
| histScale | 792 | 1 | — | 0040-settings.js |
| wrapMode | 800 | 1 | — | 0040-settings.js |
| wrapChars | 801 | 1 | — | 0040-settings.js |
| applyWrap | 802 | 5 | — | 0040-settings.js |
| applyTextSize | 811 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 827 | 5 | refitT | 0040-settings.js |
| setTextFactor | 834 | 8 | — | 0040-settings.js |
| saveSettings | 892 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 912 | 4 | — | 0050-number-format.js |
| localeFormat | 919 | 11 | — | 0050-number-format.js |
| groupLike | 937 | 14 | — | 0050-number-format.js |
| applyNumFmt | 952 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 984 | 14 | — | 0050-number-format.js |
| isDigit | 998 | 1 | — | 0050-number-format.js |
| ungroupDots | 1004 | 5 | — | 0050-number-format.js |
| unApart | 1012 | 1 | — | 0050-number-format.js |
| toInternal | 1013 | 12 | — | 0050-number-format.js |
| basedPoint | 1026 | 1 | — | 0050-number-format.js |
| toDisplay | 1031 | 1 | — | 0050-number-format.js |
| answerDisplay | 1033 | 1 | — | 0050-number-format.js |
| withSigns | 1034 | 7 | — | 0050-number-format.js |
| displayed | 1041 | 8 | — | 0050-number-format.js |
| mathSource | 1066 | 13 | — | 0050-number-format.js |
| commaMath | 1080 | 17 | — | 0050-number-format.js |
| decSign | 1098 | 1 | — | 0050-number-format.js |
| digitSpaces | 1110 | 27 | — | 0050-number-format.js |
| groupedRun | 1140 | 11 | — | 0050-number-format.js |
| barsProblem | 1154 | 5 | — | 0050-number-format.js |
| formatProblem | 1160 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1208 | 8 | — | 0060-pro.js |
| proOffered | 1216 | 1 | — | 0060-pro.js |
| hasPro | 1217 | 1 | — | 0060-pro.js |
| proGate | 1288 | 6 | — | 0060-pro.js |
| maxPrecision | 1294 | 1 | — | 0060-pro.js |
| try3dLeft | 1304 | 4 | — | 0060-pro.js |
| can3d | 1308 | 1 | — | 0060-pro.js |
| may3d | 1310 | 1 | — | 0060-pro.js |
| open3dOk | 1312 | 6 | — | 0060-pro.js |
| startTry3d | 1318 | 6 | — | 0060-pro.js |
| endTry3d | 1325 | 7 | — | 0060-pro.js |
| showTry3d | 1332 | 1 | — | 0060-pro.js |
| trycadLeft | 1337 | 1 | — | 0060-pro.js |
| trycadMark | 1341 | 1 | — | 0060-pro.js |
| trycadWasOn | 1342 | 1 | — | 0060-pro.js |
| cadOk | 1343 | 12 | — | 0060-pro.js |
| endTrycad | 1355 | 6 | — | 0060-pro.js |
| left3d | 1363 | 6 | — | 0060-pro.js |
| reviewApi | 1393 | 4 | — | 0060-pro.js |
| reviewRec | 1397 | 1 | — | 0060-pro.js |
| installTime | 1405 | 6 | — | 0060-pro.js |
| reviewWhy | 1412 | 22 | — | 0060-pro.js |
| reviewMoment | 1435 | 6 | — | 0060-pro.js |
| askReview | 1441 | 6 | — | 0060-pro.js |
| reviewNote | 1447 | 1 | — | 0060-pro.js |
| noteUse | 1453 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1458 | 9 | — | 0060-pro.js |
| reviewDone | 1468 | 7 | — | 0060-pro.js |
| decimalsOnly | 1482 | 1 | — | 0060-pro.js |
| optsFor | 1483 | 4 | — | 0060-pro.js |
| addNotes | 1490 | 4 | — | 0060-pro.js |
| exactBeside | 1497 | 4 | — | 0060-pro.js |
| plainerForms | 1501 | 17 | — | 0060-pro.js |
| engineOpts | 1518 | 7 | — | 0060-pro.js |
| timeLimit | 1548 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1566 | 14 | — | 0070-history.js |
| histLineCheck | 1608 | 16 | — | 0070-history.js |
| validAnsNo | 1624 | 1 | — | 0070-history.js |
| histNoOf | 1642 | 1 | — | 0070-history.js |
| numberLines | 1645 | 6 | histNo | 0070-history.js |
| ansSkip | 1660 | 1 | — | 0070-history.js |
| setAnsNos | 1669 | 4 | ansNos | 0070-history.js |
| ansOf | 1675 | 13 | — | 0070-history.js |
| ansFollowHistory | 1690 | 9 | — | 0070-history.js |
| ansOfNow | 1700 | 7 | — | 0070-history.js |
| keepAsAns | 1709 | 15 | — | 0070-history.js |
| ansAgain | 1724 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1747 | 6 | — | 0070-history.js |
| ansNowAt | 1754 | 6 | — | 0070-history.js |
| toAsk | 1775 | 1 | — | 0070-history.js |
| askUses | 1776 | 16 | — | 0070-history.js |
| saveHistoryNow | 1793 | 1 | — | 0070-history.js |
| trimHistory | 1796 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1855 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1861 | 1 | — | 0080-elements-1.js |
| histUser | 1862 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1863 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1889 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1904 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1915 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1937 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1943 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1962 | 1 | — | 0080-elements-1.js |
| pinchApply | 1965 | 9 | — | 0080-elements-1.js |
| freezeLong | 1978 | 9 | — | 0080-elements-1.js |
| thawLong | 1987 | 1 | — | 0080-elements-1.js |
| bindPinch | 1988 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2098 | 1 | — | 0080-elements-1.js |
| makeKey | 2137 | 46 | — | 0080-elements-1.js |
| bindPress | 2186 | 25 | — | 0080-elements-1.js |
| openVarPop | 2214 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2226 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2232 | 1 | — | 0080-elements-1.js |
| symPage | 2236 | 23 | — | 0080-elements-1.js |
| symFields | 2260 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2277 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2323 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2346 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2347 | 12 | — | 0080-elements-1.js |
| foldKeys | 2366 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2382 | 35 | — | 0080-elements-1.js |
| setPage | 2417 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2430 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2443 | 9 | — | 0080-elements-1.js |
| progOn | 2463 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2464 | 4 | — | 0080-elements-1.js |
| progType | 2469 | 7 | — | 0080-elements-1.js |
| progInt | 2477 | 5 | — | 0080-elements-1.js |
| progParts | 2482 | 11 | — | 0080-elements-1.js |
| progBand | 2494 | 10 | progEl | 0080-elements-1.js |
| progSave | 2504 | 1 | — | 0080-elements-1.js |
| rpnClean | 2520 | 10 | — | 0080-elements-1.js |
| rpnItem | 2531 | 8 | — | 0080-elements-1.js |
| rpnLine | 2540 | 1 | — | 0080-elements-1.js |
| rpnFill | 2542 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2549 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2556 | 1 | — | 0080-elements-1.js |
| rpnSave | 2558 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2559 | 1 | — | 0080-elements-1.js |
| rpnKey | 2563 | 7 | — | 0080-elements-1.js |
| rpnArg | 2573 | 14 | — | 0080-elements-1.js |
| rpnWork | 2590 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2600 | 1 | — | 0080-elements-1.js |
| rpnTake | 2601 | 16 | — | 0080-elements-1.js |
| rpnOp | 2617 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2642 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2653 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2664 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2670 | 7 | — | 0080-elements-1.js |
| rpnShown | 2681 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2694 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2723 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2726 | 6 | — | 0080-elements-1.js |
| progRefresh | 2733 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2738 | 37 | — | 0080-elements-1.js |
| offerUndo | 2784 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2789 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2807 | 8 | — | 0080-elements-1.js |
| nfOpts | 2819 | 1 | — | 0080-elements-1.js |
| tgt | 2823 | 1 | — | 0080-elements-1.js |
| boxed | 2823 | 1 | — | 0080-elements-1.js |
| targetChanged | 2824 | 1 | — | 0080-elements-1.js |
| boxSelected | 2826 | 1 | — | 0080-elements-1.js |
| insert | 2829 | 34 | — | 0080-elements-1.js |
| naturalKey | 2868 | 17 | — | 0080-elements-1.js |
| naturalMove | 2887 | 11 | — | 0080-elements-1.js |
| mlOn | 2906 | 1 | — | 0080-elements-1.js |
| mlSetup | 2917 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2948 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2950 | 1 | — | 0080-elements-1.js |
| mlFromField | 2954 | 22 | — | 0080-elements-1.js |
| mlPlain | 2976 | 5 | — | 0080-elements-1.js |
| mlChanged | 2983 | 9 | — | 0080-elements-1.js |
| mlText | 2992 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2993 | 2 | — | 0080-elements-1.js |
| mlWords | 2996 | 5 | — | 0080-elements-1.js |
| mlInsert | 3002 | 14 | — | 0080-elements-1.js |
| mlAction | 3017 | 8 | — | 0080-elements-1.js |
| action | 3025 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3115 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3234 | 14 | — | 0080-elements-1.js |
| autosize | 3248 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3270 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3277 | 15 | — | 0080-elements-1.js |
| revealX | 3292 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3315 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3350 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3351 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3385 | 1 | — | 0086-key-modes.js |
| kmParen | 3387 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3393 | 5 | — | 0086-key-modes.js |
| kmBuild | 3398 | 12 | — | 0086-key-modes.js |
| kmTitle | 3410 | 1 | — | 0086-key-modes.js |
| kmChoose | 3411 | 5 | — | 0086-key-modes.js |
| kmSet | 3416 | 4 | — | 0086-key-modes.js |
| kmSync | 3421 | 22 | — | 0086-key-modes.js |
| kmLeave | 3444 | 1 | — | 0086-key-modes.js |
| focusExpr | 3445 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3458 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3477 | 9 | — | 0090-elements-2.js |
| givenExpr | 3493 | 21 | — | 0090-elements-2.js |
| normalizeField | 3514 | 7 | — | 0090-elements-2.js |
| noteField | 3531 | 9 | — | 0090-elements-2.js |
| stepField | 3540 | 13 | — | 0090-elements-2.js |
| syncTyping | 3555 | 1 | — | 0090-elements-2.js |
| exprChanged | 3556 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3577 | 1 | — | 0090-elements-2.js |
| asRead | 3578 | 1 | — | 0090-elements-2.js |
| treeProblem | 3580 | 17 | — | 0090-elements-2.js |
| isOpen | 3598 | 1 | — | 0090-elements-2.js |
| updateMathView | 3602 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3635 | 9 | — | 0090-elements-2.js |
| mathMarks | 3647 | 9 | — | 0090-elements-2.js |
| naturalSource | 3660 | 8 | — | 0090-elements-2.js |
| revealAt | 3668 | 10 | — | 0090-elements-2.js |
| revealIn | 3679 | 5 | — | 0090-elements-2.js |
| inputNotes | 3716 | 75 | — | 0090-elements-2.js |
| withNotes | 3793 | 10 | — | 0090-elements-2.js |
| previewFor | 3805 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3830 | 9 | — | 0090-elements-2.js |
| previewRefs | 3842 | 9 | — | 0090-elements-2.js |
| runPreview | 3851 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3888 | 16 | — | 0090-elements-2.js |
| shownText | 3905 | 6 | — | 0090-elements-2.js |
| displayResult | 3911 | 6 | — | 0090-elements-2.js |
| copyResultText | 3919 | 5 | — | 0090-elements-2.js |
| latexOf | 3927 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3961 | 20 | — | 0090-elements-2.js |
| ungroupText | 3983 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3989 | 4 | — | 0090-elements-2.js |
| resultText | 3993 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4004 | 40 | — | 0090-elements-2.js |
| supText | 4057 | 1 | — | 0090-elements-2.js |
| topApprox | 4059 | 13 | — | 0090-elements-2.js |
| resultLines | 4073 | 7 | — | 0090-elements-2.js |
| hasUnits | 4081 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4087 | 7 | — | 0090-elements-2.js |
| numberNodes | 4097 | 41 | — | 0090-elements-2.js |
| plainInto | 4139 | 14 | — | 0090-elements-2.js |
| groupText | 4159 | 14 | — | 0090-elements-2.js |
| mathWords | 4177 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4241 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4272 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4309 | 7 | — | 0090-elements-2.js |
| showResult | 4316 | 20 | — | 0090-elements-2.js |
| showReply | 4336 | 1 | — | 0090-elements-2.js |
| fitLines | 4339 | 33 | — | 0090-elements-2.js |
| isMathWord | 4375 | 1 | — | 0090-elements-2.js |
| mathResult | 4378 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4589 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4590 | 6 | — | 0090-elements-2.js |
| kindText | 4628 | 7 | — | 0090-elements-2.js |
| localMessage | 4637 | 15 | — | 0090-elements-2.js |
| sayable | 4660 | 1 | — | 0090-elements-2.js |
| POLE | 4661 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4662 | 1 | — | 0090-elements-2.js |
| typedCall | 4664 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4668 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4679 | 1 | — | 0100-giac-1.js |
| casKind | 4683 | 4 | — | 0100-giac-1.js |
| lateReply | 4687 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4689 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4700 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4701 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4711 | 7 | — | 0100-giac-1.js |
| casHint | 4719 | 13 | — | 0100-giac-1.js |
| casLoad | 4735 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4739 | 9 | — | 0100-giac-1.js |
| casFailText | 4750 | 1 | — | 0100-giac-1.js |
| casPlain | 4757 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4758 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4763 | 6 | — | 0100-giac-1.js |
| casChecks | 4772 | 1 | — | 0100-giac-1.js |
| casSame | 4773 | 1 | — | 0100-giac-1.js |
| casClose | 4773 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4774 | 1 | — | 0100-giac-1.js |
| casCheck | 4774 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4781 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4811 | 21 | — | 0100-giac-1.js |
| casAngled | 4837 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4843 | 12 | — | 0100-giac-1.js |
| casSigned | 4858 | 9 | — | 0100-giac-1.js |
| casTry | 4868 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5014 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5037 | 64 | — | 0100-giac-1.js |
| whyNone | 5102 | 6 | — | 0100-giac-1.js |
| topArgs | 5109 | 10 | — | 0100-giac-1.js |
| orderNote | 5121 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5124 | 1 | — | 0100-giac-1.js |
| engineForm | 5125 | 1 | — | 0100-giac-1.js |
| exactAgain | 5136 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5147 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5185 | 15 | — | 0100-giac-1.js |
| quantityName | 5200 | 1 | — | 0100-giac-1.js |
| dimText | 5202 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5214 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5219 | 25 | — | 0100-giac-1.js |
| showPreview | 5252 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5264 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5265 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5266 | 36 | — | 0100-giac-1.js |
| inchHint | 5305 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5316 | 1 | — | 0100-giac-1.js |
| symbolNote | 5319 | 21 | — | 0100-giac-1.js |
| inchNote | 5340 | 11 | — | 0100-giac-1.js |
| cutMessage | 5352 | 6 | — | 0100-giac-1.js |
| later | 5372 | 1 | — | 0100-giac-1.js |
| commit | 5387 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5407 | 3 | — | 0100-giac-1.js |
| commitWork | 5410 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5695 | 1 | — | 0100-giac-1.js |
| keptStale | 5696 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5698 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5702 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5712 | 12 | — | 0100-giac-1.js |
| keepLine | 5724 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5765 | 20 | — | 0100-giac-1.js |
| releaseKept | 5787 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5819 | 1 | — | 0100-giac-1.js |
| keptCut | 5826 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5877 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5902 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5912 | 16 | — | 0100-giac-1.js |
| definitionMade | 5928 | 24 | — | 0100-giac-1.js |
| setInput | 5952 | 12 | — | 0100-giac-1.js |
| hasAns | 5970 | 1 | — | 0110-giac-2.js |
| ansResolved | 5971 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5992 | 7 | — | 0110-giac-2.js |
| announce | 6024 | 7 | — | 0110-giac-2.js |
| formBoxes | 6057 | 1 | — | 0110-giac-2.js |
| cfRow | 6059 | 1 | — | 0110-giac-2.js |
| cfCol | 6060 | 1 | — | 0110-giac-2.js |
| cfOp | 6061 | 1 | — | 0110-giac-2.js |
| cfBig | 6062 | 1 | — | 0110-giac-2.js |
| cfT | 6063 | 1 | — | 0110-giac-2.js |
| cfLbl | 6064 | 1 | — | 0110-giac-2.js |
| textWidth | 6164 | 1 | — | 0110-giac-2.js |
| cfTeX | 6166 | 1 | — | 0110-giac-2.js |
| renderTeX | 6167 | 4 | — | 0110-giac-2.js |
| scanBox | 6175 | 11 | — | 0110-giac-2.js |
| boxText | 6187 | 5 | — | 0110-giac-2.js |
| asUnknown | 6195 | 5 | — | 0110-giac-2.js |
| formUnknown | 6203 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6205 | 9 | — | 0110-giac-2.js |
| formVar | 6215 | 5 | — | 0110-giac-2.js |
| formValue | 6220 | 10 | — | 0110-giac-2.js |
| eqNames | 6231 | 4 | — | 0110-giac-2.js |
| countEq | 6235 | 1 | — | 0110-giac-2.js |
| formProblems | 6237 | 36 | — | 0110-giac-2.js |
| formMissing | 6274 | 9 | — | 0110-giac-2.js |
| openForm | 6284 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6407 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6469 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6493 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6543 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6547 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6582 | 7 | — | 0110-giac-2.js |
| showCellPos | 6589 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6594 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6623 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6633 | 1 | — | 0110-giac-2.js |
| buildEquations | 6634 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6668 | 2 | — | 0110-giac-2.js |
| removeEquation | 6670 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6681 | 6 | — | 0110-giac-2.js |
| eqSide | 6688 | 5 | — | 0110-giac-2.js |
| solveExpr | 6693 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6707 | 4 | — | 0110-giac-2.js |
| closeForm | 6711 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6723 | 4 | — | 0110-giac-2.js |
| focusBox | 6730 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6739 | 11 | — | 0110-giac-2.js |
| formEnter | 6753 | 17 | — | 0110-giac-2.js |
| formChanged | 6770 | 68 | — | 0110-giac-2.js |
| revealResult | 6842 | 14 | — | 0110-giac-2.js |
| formInsert | 6857 | 17 | — | 0110-giac-2.js |
| formCalculate | 6874 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6907 | 8 | — | 0110-giac-2.js |
| formRestore | 6915 | 8 | — | 0110-giac-2.js |
| formRemember | 6924 | 19 | — | 0110-giac-2.js |
| keepDraft | 6946 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6951 | 5 | — | 0110-giac-2.js |
| formStep | 6957 | 14 | — | 0110-giac-2.js |
| formClear | 6971 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6982 | 23 | — | 0110-giac-2.js |
| matrixCells | 7006 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7016 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7029 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7046 | 11 | — | 0110-giac-2.js |
| pasteValue | 7059 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7067 | 10 | — | 0110-giac-2.js |
| pastedValues | 7078 | 12 | — | 0110-giac-2.js |
| pasteText | 7092 | 6 | — | 0110-giac-2.js |
| clipApi | 7101 | 1 | — | 0110-giac-2.js |
| clipShow | 7104 | 4 | — | 0110-giac-2.js |
| clipLook | 7108 | 8 | — | 0110-giac-2.js |
| clipPaste | 7116 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7129 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7196 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7205 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7234 | 27 | — | 0110-giac-2.js |
| parseBlock | 7261 | 17 | — | 0110-giac-2.js |
| formPaste | 7278 | 42 | — | 0110-giac-2.js |
| splitTop | 7322 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7333 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7376 | 9 | — | 0110-giac-2.js |
| hasX | 7391 | 1 | — | 0110-giac-2.js |
| r6 | 7392 | 1 | — | 0110-giac-2.js |
| eqVars | 7393 | 4 | — | 0110-giac-2.js |
| formGraphable | 7397 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7417 | 12 | — | 0110-giac-2.js |
| around | 7429 | 1 | — | 0110-giac-2.js |
| pairText | 7430 | 1 | — | 0110-giac-2.js |
| formGraph | 7431 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7515 | 11 | — | 0120-giac-3.js |
| plotSystem | 7527 | 15 | — | 0120-giac-3.js |
| matrixRows | 7553 | 15 | — | 0120-giac-3.js |
| graphRoute | 7568 | 39 | — | 0120-giac-3.js |
| graphOf | 7607 | 23 | — | 0120-giac-3.js |
| graphLabel | 7631 | 2 | — | 0120-giac-3.js |
| plottable | 7638 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7647 | 1 | — | 0120-giac-3.js |
| beforeClose | 7649 | 4 | — | 0120-giac-3.js |
| selectBox | 7655 | 17 | — | 0120-giac-3.js |
| firstPart | 7674 | 1 | — | 0120-giac-3.js |
| referenceParts | 7688 | 1 | — | 0120-giac-3.js |
| referenceText | 7689 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7690 | 1 | — | 0120-giac-3.js |
| lineRefs | 7692 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7693 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7720 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7741 | 22 | — | 0120-giac-3.js |
| putAns | 7767 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7778 | 1 | — | 0120-giac-3.js |
| isOwnName | 7789 | 1 | — | 0120-giac-3.js |
| ansApart | 7790 | 1 | — | 0120-giac-3.js |
| ansFixed | 7791 | 12 | — | 0120-giac-3.js |
| ansNot | 7803 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7817 | 1 | — | 0120-giac-3.js |
| hasConstant | 7848 | 4 | — | 0120-giac-3.js |
| rowValue | 7853 | 9 | — | 0120-giac-3.js |
| insertText | 7865 | 1 | — | 0120-giac-3.js |
| wrapValue | 7866 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7869 | 7 | — | 0120-giac-3.js |
| roundHowText | 7877 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7883 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7889 | 1 | — | 0120-giac-3.js |
| sureZeros | 7894 | 5 | — | 0120-giac-3.js |
| farFrom | 7900 | 8 | — | 0120-giac-3.js |
| halfUlp | 7909 | 1 | — | 0120-giac-3.js |
| keptValue | 7917 | 8 | — | 0120-giac-3.js |
| applyUnc | 7927 | 1 | — | 0120-giac-3.js |
| settlePM | 7932 | 1 | — | 0120-giac-3.js |
| settleUnc | 7937 | 23 | — | 0120-giac-3.js |
| pmRight | 7977 | 1 | — | 0120-giac-3.js |
| lossKind | 7978 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7993 | 1 | — | 0120-giac-3.js |
| lossFound | 7997 | 18 | — | 0120-giac-3.js |
| settleLoss | 8017 | 35 | — | 0120-giac-3.js |
| lossPreview | 8054 | 6 | — | 0120-giac-3.js |
| decParts | 8062 | 1 | — | 0120-giac-3.js |
| sigDigits | 8064 | 1 | — | 0120-giac-3.js |
| roundSig | 8066 | 1 | — | 0120-giac-3.js |
| decAgree | 8068 | 1 | — | 0120-giac-3.js |
| curPrecision | 8070 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8074 | 1 | — | 0120-giac-3.js |
| ansBack | 8090 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8108 | 1 | — | 0120-giac-3.js |
| bigGet | 8114 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8117 | 1 | — | 0120-giac-3.js |
| bigTried | 8118 | 1 | — | 0120-giac-3.js |
| hpGet | 8119 | 1 | — | 0120-giac-3.js |
| selUnc | 8123 | 5 | — | 0120-giac-3.js |
| lineUsable | 8129 | 1 | — | 0120-giac-3.js |
| refApprox | 8131 | 7 | — | 0120-giac-3.js |
| refineRefs | 8142 | 36 | — | 0120-giac-3.js |
| askExact | 8184 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8192 | 10 | — | 0120-giac-3.js |
| knowSure | 8204 | 26 | — | 0120-giac-3.js |
| sureRefs | 8231 | 6 | — | 0120-giac-3.js |
| lineAgain | 8242 | 1 | — | 0120-giac-3.js |
| ungrouped | 8243 | 1 | — | 0120-giac-3.js |
| bigExact | 8244 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8285 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8297 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8303 | 4 | — | 0120-giac-3.js |
| insertResult | 8308 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8346 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8355 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8357 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8363 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8364 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8372 | 1 | — | 0120-giac-3.js |
| renderHistory | 8380 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8419 | 4 | — | 0120-giac-3.js |
| drawOlder | 8423 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8438 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8442 | 12 | — | 0120-giac-3.js |
| historyItem | 8455 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8518 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8544 | 16 | — | 0120-giac-3.js |
| oneItems | 8567 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8568 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8569 | 11 | — | 0120-giac-3.js |
| oneLines | 8580 | 14 | — | 0120-giac-3.js |
| edgeFade | 8596 | 6 | — | 0120-giac-3.js |
| fadeSel | 8606 | 1 | — | 0120-giac-3.js |
| fadesIn | 8607 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8620 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8632 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8663 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8715 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8716 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8724 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8759 | 1 | — | 0120-giac-3.js |
| historyMenu | 8760 | 93 | — | 0120-giac-3.js |
| functionOfX | 8856 | 8 | — | 0120-giac-3.js |
| outerParens | 8865 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8884 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8943 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8953 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8963 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8976 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8980 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8992 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8994 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9007 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9010 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9030 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9036 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9037 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9044 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9074 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9075 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9079 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9097 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9215 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9262 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9453 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9515 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9550 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9571 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10685 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10699 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10702 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10708 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10709 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10726 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10730 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10731 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10743 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10753 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10815 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10855 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10987 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11029 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11036 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11037 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11049 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11050 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11051 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11052 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11058 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11084 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11095 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11109 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11175 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11217 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11226 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11235 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11244 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11254 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11270 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11279 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11295 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11300 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11312 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11313 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11315 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11318 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11324 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11337 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11338 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11340 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11347 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11365 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11376 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11381 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11395 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11411 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11418 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11426 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11427 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11476 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11478 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11522 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11540 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11548 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11569 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11570 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11583 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11599 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11633 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11647 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11654 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11655 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11667 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11672 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11832 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11842 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11860 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11869 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11890 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11896 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11917 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11923 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11933 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11948 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11980 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11985 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12024 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12054 | 4 | — | 0150-a-line-of-the.js |
| layers | 12058 | 17 | — | 0150-a-line-of-the.js |
| panel | 12077 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12122 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12197 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12205 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12226 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12231 | 14 | — | 0160-examples.js |
| runStarter | 12245 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12255 | 1 | — | 0160-examples.js |
| useExample | 12397 | 5 | — | 0160-examples.js |
| openExamples | 12402 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12436 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12476 | 7 | — | 0170-catalogs.js |
| catName | 12520 | 1 | — | 0170-catalogs.js |
| openCatalog | 12639 | 68 | — | 0170-catalogs.js |
| localName | 12712 | 6 | — | 0170-catalogs.js |
| catalogRow | 12718 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12759 | 11 | — | 0170-catalogs.js |
| useItem | 12770 | 5 | — | 0170-catalogs.js |
| unitText | 12812 | 5 | — | 0170-catalogs.js |
| loadSugData | 12817 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12824 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12852 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12868 | 15 | — | 0170-catalogs.js |
| unitsIn | 12885 | 14 | — | 0170-catalogs.js |
| unitNote | 12899 | 1 | — | 0170-catalogs.js |
| conversionChips | 12934 | 13 | — | 0170-catalogs.js |
| nameChips | 12949 | 40 | — | 0170-catalogs.js |
| unitCategory | 12990 | 4 | — | 0170-catalogs.js |
| showSuggest | 12994 | 11 | — | 0170-catalogs.js |
| applySuggest | 13006 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13033 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13075 | 62 | — | 0170-catalogs.js |
| argContext | 13143 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13161 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13198 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13230 | 1 | — | 0180-plot.js |
| topParts | 13232 | 12 | — | 0180-plot.js |
| topEquals | 13245 | 9 | — | 0180-plot.js |
| polarText | 13255 | 1 | — | 0180-plot.js |
| lineItems | 13257 | 28 | — | 0180-plot.js |
| equal2dKey | 13289 | 1 | — | 0180-plot.js |
| equal2dFor | 13290 | 9 | — | 0180-plot.js |
| plotItems | 13299 | 7 | — | 0180-plot.js |
| itemDefines | 13309 | 1 | — | 0180-plot.js |
| boxKind | 13324 | 1 | — | 0180-plot.js |
| tRange | 13326 | 1 | — | 0180-plot.js |
| sampleCurve | 13328 | 27 | — | 0180-plot.js |
| marchCells | 13357 | 48 | — | 0180-plot.js |
| gridAxis | 13405 | 1 | — | 0180-plot.js |
| computeImplicit | 13407 | 50 | — | 0180-plot.js |
| implicitWindow | 13458 | 8 | — | 0180-plot.js |
| shownExpr | 13469 | 1 | — | 0180-plot.js |
| setItems | 13470 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13510 | 1 | — | 0190-sliders.js |
| sliderLetters | 13512 | 10 | — | 0190-sliders.js |
| withSliders | 13523 | 4 | — | 0190-sliders.js |
| sliderOf | 13530 | 9 | — | 0190-sliders.js |
| sliderSet | 13539 | 5 | — | 0190-sliders.js |
| sliderValues | 13544 | 5 | — | 0190-sliders.js |
| sliderShown | 13549 | 1 | — | 0190-sliders.js |
| sliderBox | 13552 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13680 | 22 | — | 0190-sliders.js |
| sliderGif | 13704 | 39 | — | 0190-sliders.js |
| frameWithBand | 13744 | 12 | — | 0190-sliders.js |
| closedCurve | 13758 | 6 | — | 0190-sliders.js |
| selfCrossings | 13770 | 35 | — | 0190-sliders.js |
| crossesItself | 13805 | 38 | — | 0190-sliders.js |
| overlapShare | 13846 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13882 | 1 | — | 0190-sliders.js |
| curveValue | 13883 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13899 | 23 | — | 0190-sliders.js |
| computeCurves | 13922 | 12 | — | 0190-sliders.js |
| curvesBox | 13935 | 8 | — | 0190-sliders.js |
| drawCurves | 13943 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13963 | 10 | — | 0190-sliders.js |
| openPlot | 13973 | 211 | — | 0190-sliders.js |
| openPlotWith | 14192 | 30 | — | 0190-sliders.js |
| askEngine | 14227 | 4 | — | 0190-sliders.js |
| askNumber | 14236 | 4 | — | 0190-sliders.js |
| askText | 14242 | 1 | — | 0190-sliders.js |
| withoutC | 14246 | 8 | — | 0190-sliders.js |
| applyPending | 14255 | 45 | — | 0190-sliders.js |
| compute | 14300 | 98 | — | 0190-sliders.js |
| autoView | 14398 | 50 | — | 0190-sliders.js |
| ctlRoom | 14449 | 4 | — | 0190-sliders.js |
| withoutRoom | 14454 | 5 | — | 0190-sliders.js |
| gifRoom | 14460 | 5 | — | 0190-sliders.js |
| niceStep | 14465 | 6 | — | 0190-sliders.js |
| fmt | 14472 | 7 | — | 0190-sliders.js |
| gridValues | 14481 | 8 | — | 0190-sliders.js |
| viewOk | 14490 | 4 | — | 0190-sliders.js |
| draw | 14494 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14605 | 27 | — | 0190-sliders.js |
| shortValue | 14634 | 10 | — | 0190-sliders.js |
| zoom | 14644 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14675 | 134 | — | 0190-sliders.js |
| showPoint | 14809 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14835 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14883 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14884 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14889 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14905 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14909 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14910 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14925 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14954 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14964 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14985 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15037 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15041 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15048 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15059 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15070 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15080 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15106 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15122 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15143 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15150 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15157 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15176 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15196 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15209 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15238 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15243 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15264 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15266 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15286 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15309 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15315 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15322 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15341 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15372 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15384 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15397 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15399 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15404 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15410 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15411 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15413 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15414 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15421 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15432 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15460 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15528 | 62 | — | 0230-area.js |
| syncAreaBox | 15591 | 8 | — | 0230-area.js |
| setAreaOpen | 15601 | 11 | — | 0230-area.js |
| revToggled | 15614 | 11 | — | 0230-area.js |
| revFailed | 15633 | 6 | — | 0230-area.js |
| revLit | 15639 | 1 | — | 0230-area.js |
| revTo3d | 15640 | 25 | — | 0230-area.js |
| revHint | 15667 | 13 | — | 0230-area.js |
| revReady | 15682 | 7 | — | 0230-area.js |
| buildShapes | 15693 | 27 | — | 0230-area.js |
| buildShapes2d | 15720 | 1 | — | 0230-area.js |
| drawShape2d | 15723 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15735 | 23 | — | 0230-area.js |
| areaG | 15758 | 1 | — | 0230-area.js |
| areaTyped | 15762 | 1 | — | 0230-area.js |
| areaPairChanged | 15763 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15835 | 16 | — | 0230-area.js |
| findCrossings | 15855 | 35 | — | 0230-area.js |
| crossingsOver | 15893 | 12 | — | 0230-area.js |
| niceNumber | 15907 | 14 | — | 0230-area.js |
| short | 15921 | 1 | — | 0230-area.js |
| splitRoots | 15923 | 8 | — | 0230-area.js |
| computeArea | 15934 | 11 | — | 0230-area.js |
| areaNotDrawn | 15946 | 10 | — | 0230-area.js |
| areaKey | 15957 | 4 | — | 0230-area.js |
| showAreaMode | 15961 | 7 | — | 0230-area.js |
| setAreaMode | 15968 | 11 | — | 0230-area.js |
| revealArea | 15980 | 9 | — | 0230-area.js |
| computeAreaOnly | 15990 | 75 | — | 0230-area.js |
| seriesY | 16067 | 11 | — | 0230-area.js |
| drawArea | 16078 | 88 | — | 0230-area.js |
| fmtK | 16167 | 5 | — | 0230-area.js |
| revState | 16173 | 4 | — | 0230-area.js |
| revUndoable | 16177 | 12 | — | 0230-area.js |
| revRestore | 16189 | 7 | — | 0230-area.js |
| revOpen | 16197 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16216 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16217 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16219 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16224 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16236 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16239 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16254 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16288 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16295 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16303 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16324 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16334 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16338 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16393 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16395 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16533 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16560 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16643 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16789 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16821 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16834 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16850 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16851 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16853 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16865 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16878 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16885 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16889 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16900 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17106 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17123 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17288 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17306 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17309 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17333 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17353 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17360 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17385 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17398 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17464 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17577 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17612 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17625 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17655 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17677 | 1 | — | 0260-volume.js |
| shapeTo3d | 17679 | 7 | — | 0260-volume.js |
| buildVolume3d | 17686 | 143 | — | 0260-volume.js |
| volumeAuto | 17831 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17843 | 6 | — | 0260-volume.js |
| drawSphere | 17851 | 26 | — | 0260-volume.js |
| clearVolume | 17878 | 8 | — | 0260-volume.js |
| setVolumeShade | 17888 | 15 | — | 0260-volume.js |
| solidNow | 17911 | 7 | — | 0260-volume.js |
| showSolidValues | 17918 | 17 | — | 0260-volume.js |
| solidRefresh | 17936 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17941 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17948 | 30 | — | 0260-volume.js |
| volumeSetup | 17979 | 10 | — | 0260-volume.js |
| realRegion | 17999 | 10 | — | 0260-volume.js |
| findRealRegion | 18009 | 58 | — | 0260-volume.js |
| signChanges | 18068 | 9 | — | 0260-volume.js |
| polar | 18077 | 1 | — | 0260-volume.js |
| regionExpr | 18080 | 6 | — | 0260-volume.js |
| regionNumeric | 18088 | 10 | — | 0260-volume.js |
| regionDigits | 18099 | 1 | — | 0260-volume.js |
| regionExact | 18105 | 1 | — | 0260-volume.js |
| regionIntegral | 18108 | 9 | — | 0260-volume.js |
| aboutValue | 18118 | 1 | — | 0260-volume.js |
| computeVolume | 18121 | 32 | — | 0260-volume.js |
| encOffer | 18156 | 9 | — | 0260-volume.js |
| computeSurface | 18167 | 64 | — | 0260-volume.js |
| encD | 18254 | 1 | — | 0260-volume.js |
| encGrid | 18256 | 5 | — | 0260-volume.js |
| encParts | 18262 | 22 | — | 0260-volume.js |
| encEdge | 18286 | 14 | — | 0260-volume.js |
| nearSimples | 18301 | 12 | — | 0260-volume.js |
| nearSimple | 18313 | 1 | — | 0260-volume.js |
| shiftSq | 18315 | 1 | — | 0260-volume.js |
| encValues | 18317 | 1 | — | 0260-volume.js |
| encRound | 18319 | 39 | — | 0260-volume.js |
| encRect | 18360 | 33 | — | 0260-volume.js |
| encSum | 18395 | 28 | — | 0260-volume.js |
| encNumeric | 18425 | 6 | — | 0260-volume.js |
| encText | 18432 | 12 | — | 0260-volume.js |
| encExpr | 18446 | 13 | — | 0260-volume.js |
| encIntegral | 18461 | 20 | — | 0260-volume.js |
| encRegion | 18484 | 34 | — | 0260-volume.js |
| computeEnclosed | 18519 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18609 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18610 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18623 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18635 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18656 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18658 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18758 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18831 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18848 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18848 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18850 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18857 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18872 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18880 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18886 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18920 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18930 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18942 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19026 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19032 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19041 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19120 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19122 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19131 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19156 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19187 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19253 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19273 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19286 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19297 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19298 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19304 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19362 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19363 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19363 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19366 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19367 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19404 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19418 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19419 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19425 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19449 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19458 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19493 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19500 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19503 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19510 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19528 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19535 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19561 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19568 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19573 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19574 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19761 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19774 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19824 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19832 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19848 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19882 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19900 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19901 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19908 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19914 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19926 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19931 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19946 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19965 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19986 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20036 | 10 | — | 0290-3d-plot-1.js |
| labText | 20047 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20050 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20051 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20062 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20077 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20082 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20101 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20116 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20145 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20147 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20149 | 1 | — | 0290-3d-plot-1.js |
| digits | 20151 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20161 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20165 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20172 | 29 | — | 0290-3d-plot-1.js |
| digText | 20202 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20211 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20213 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20215 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20219 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20231 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20311 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20320 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20336 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20343 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20516 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20543 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20572 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20593 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20605 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20618 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20631 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20689 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20692 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20721 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20799 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20830 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20871 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20916 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20923 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20929 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20938 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20943 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20949 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20950 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20951 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20955 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20956 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20957 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20965 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21017 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21041 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21098 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21128 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21161 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21185 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21192 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21251 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21258 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21469 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21488 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21531 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21534 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21535 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21537 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21541 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21547 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21662 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21711 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21731 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21866 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21879 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21936 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22057 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22222 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22265 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22466 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22487 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22489 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22500 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22519 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22550 | 1 | — | 0310-3d-plot-3.js |
| pp | 22552 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22555 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22562 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22572 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22579 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22617 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22657 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22665 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22672 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22702 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22704 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22711 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22728 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22742 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22817 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22932 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23002 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23031 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23084 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23109 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23168 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23180 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23432 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23436 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24223 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24236 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24257 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24288 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24508 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24509 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24511 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24520 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24521 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24523 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24526 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24527 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24533 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24544 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24545 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24558 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24591 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24605 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24625 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24648 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24672 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24693 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24708 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24728 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24754 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24765 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24789 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24802 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24828 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25365 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25371 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25373 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25392 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25450 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25454 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25460 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25468 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25480 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25686 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25689 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25692 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25693 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25694 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25720 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25727 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25739 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25748 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25768 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25791 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25797 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25801 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25820 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25858 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25902 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25936 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25938 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25939 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25945 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25947 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25959 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25972 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25984 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25995 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26014 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26027 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26049 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26056 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26068 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26073 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26118 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26146 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26161 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26198 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26266 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26486 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26511 | 14 | — | 0380-user-definitions.js |
| noteNames | 26526 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26545 | 8 | — | 0380-user-definitions.js |
| noArgument | 26554 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26555 | 27 | — | 0380-user-definitions.js |
| renameDef | 26586 | 9 | — | 0380-user-definitions.js |
| defsNow | 26596 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26602 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26618 | 1 | — | 0380-user-definitions.js |
| openDefs | 26619 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26765 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26773 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26792 | 9 | — | 0390-exchange-rates.js |
| openRates | 26801 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26836 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26846 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26847 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26856 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26867 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26877 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26921 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26942 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26954 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26967 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26980 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26981 | 28 | — | 0400-history-search-selection.js |
| selKey | 27014 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27015 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27039 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27064 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27072 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27101 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27109 | 12 | — | 0400-history-search-selection.js |
| selMore | 27121 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27194 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27199 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27211 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27212 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27228 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27237 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27263 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27289 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27303 | 7 | — | 0410-memory-keys.js |
| showMemory | 27310 | 10 | — | 0410-memory-keys.js |
| memOp | 27326 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27344 | 3 | — | 0410-memory-keys.js |
| memAdd | 27349 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27417 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27431 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27436 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27453 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27463 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27469 | 5 | — | 0420-what-is-new.js |
| closeNews | 27476 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27477 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27533 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27556 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27557 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27560 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27571 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27573 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27602 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27612 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27617 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27626 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27676 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27678 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27694 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27703 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27712 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27730 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27752 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27770 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27779 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27796 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27799 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27805 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27814 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27824 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27835 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27859 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27880 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27881 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27895 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27901 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27907 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27922 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28026 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28033 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28061 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28067 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28076 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28083 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28090 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28092 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28098 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28103 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28108 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28109 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28110 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28119 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28124 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28135 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28142 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28166 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28169 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28186 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28217 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28224 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28227 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28230 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28234 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28245 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28264 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28483 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28501 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28503 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28511 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28514 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28523 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28530 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28537 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28565 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28566 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28570 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28582 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28596 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28658 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28691 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28779 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28792 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28825 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28889 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28891 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28929 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28936 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28938 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28939 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28948 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28955 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28958 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28960 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28973 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28977 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28978 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28982 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29041 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29051 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29061 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29159 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29233 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29282 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29356 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29396 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29402 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29460 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29467 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29469 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29489 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29490 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29491 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29493 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29496 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29497 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29543 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29558 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29562 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29568 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29574 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29620 | 1 | — | 0450-conversion.js |
| fuelFrom | 29621 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29624 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29643 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29645 | 5 | — | 0460-statistics-1.js |
| statNum | 29651 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29666 | 5 | — | 0460-statistics-1.js |
| statVal | 29675 | 4 | — | 0460-statistics-1.js |
| statPlain | 29687 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29698 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29710 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29722 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29735 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29742 | 4 | — | 0460-statistics-1.js |
| statMedian | 29752 | 1 | — | 0460-statistics-1.js |
| statSum | 29756 | 5 | — | 0460-statistics-1.js |
| statOne | 29762 | 17 | — | 0460-statistics-1.js |
| allSame | 29782 | 1 | — | 0460-statistics-1.js |
| statLine | 29785 | 17 | — | 0460-statistics-1.js |
| statR2 | 29804 | 10 | — | 0460-statistics-1.js |
| statModels | 29815 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29932 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29945 | 21 | — | 0460-statistics-1.js |
| slipKey | 29994 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29996 | 155 | — | 0460-statistics-1.js |
| importDecode | 30166 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30183 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30204 | 7 | — | 0460-statistics-1.js |
| importParse | 30212 | 33 | — | 0460-statistics-1.js |
| importFailText | 30245 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30256 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30271 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30346 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30370 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30376 | 2 | — | 0460-statistics-1.js |
| noteWord | 30380 | 1 | — | 0460-statistics-1.js |
| noteUses | 30382 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30396 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31070 | 9 | — | 0460-statistics-1.js |
| DISTS | 31080 | 7 | — | 0460-statistics-1.js |
| distCheck | 31089 | 7 | — | 0460-statistics-1.js |
| distPdf | 31097 | 14 | — | 0460-statistics-1.js |
| distMoments | 31132 | 7 | — | 0470-statistics-2.js |
| distRange | 31139 | 8 | — | 0470-statistics-2.js |
| distExpr | 31153 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31170 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31213 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31241 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31257 | 8 | — | 0470-statistics-2.js |
| tickNum | 31265 | 1 | — | 0470-statistics-2.js |
| binStep | 31269 | 10 | — | 0470-statistics-2.js |
| statPoly | 31280 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31301 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31303 | 1 | — | 0470-statistics-2.js |
| statsNow | 31309 | 1 | — | 0470-statistics-2.js |
| statsWith | 31316 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31328 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31351 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31365 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32107 | 5 | — | 0470-statistics-2.js |
| convertPane | 32114 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32121 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32545 | 1 | — | 0480-tools-1.js |
| toolMatches | 32546 | 6 | — | 0480-tools-1.js |
| toolTexts | 32557 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32570 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32579 | 4 | — | 0480-tools-1.js |
| toolMoment | 32588 | 1 | — | 0480-tools-1.js |
| toolCopy | 32589 | 1 | — | 0480-tools-1.js |
| toolKeep | 32590 | 1 | — | 0480-tools-1.js |
| toolMemo | 32592 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32593 | 1 | — | 0480-tools-1.js |
| itApi | 32594 | 8 | — | 0480-tools-1.js |
| loadCAD | 32603 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32609 | 4 | — | 0480-tools-1.js |
| cadApi | 32613 | 12 | — | 0480-tools-1.js |
| openCAD | 32625 | 4 | — | 0480-tools-1.js |
| pickCad | 32631 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32656 | 8 | — | 0480-tools-1.js |
| cadArrived | 32664 | 26 | — | 0480-tools-1.js |
| loadAR | 32691 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32694 | 4 | — | 0480-tools-1.js |
| arApi | 32700 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32707 | 3 | — | 0480-tools-1.js |
| loadTech | 32713 | 4 | — | 0480-tools-1.js |
| jsonOf | 32717 | 1 | — | 0480-tools-1.js |
| techApi | 32718 | 23 | — | 0480-tools-1.js |
| openTech | 32741 | 3 | — | 0480-tools-1.js |
| openToolLine | 32745 | 1 | — | 0480-tools-1.js |
| itKindOf | 32750 | 15 | — | 0480-tools-1.js |
| itWork | 32765 | 4 | — | 0480-tools-1.js |
| itPreview | 32770 | 8 | — | 0480-tools-1.js |
| itCommit | 32779 | 11 | — | 0480-tools-1.js |
| updateItBand | 32793 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32809 | 3 | — | 0480-tools-1.js |
| useTool | 32812 | 11 | — | 0480-tools-1.js |
| toolRow | 32823 | 5 | — | 0480-tools-1.js |
| openTools | 32828 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32894 | 2 | — | 0480-tools-1.js |
| PV | 32897 | 23 | — | 0480-tools-1.js |
| PHYS | 32922 | 144 | — | 0480-tools-1.js |
| sigDigits | 33067 | 8 | — | 0480-tools-1.js |
| sigRound | 33077 | 13 | — | 0480-tools-1.js |
| unitShow | 33091 | 1 | — | 0480-tools-1.js |
| supNum | 33092 | 1 | — | 0480-tools-1.js |
| unitDim | 33095 | 8 | — | 0480-tools-1.js |
| closedExpr | 33106 | 1 | — | 0480-tools-1.js |
| physValue | 33107 | 16 | — | 0480-tools-1.js |
| physParse | 33124 | 6 | — | 0480-tools-1.js |
| physSolve | 33131 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33173 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33368 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33369 | 1 | — | 0480-tools-1.js |
| prRng | 33372 | 5 | — | 0480-tools-1.js |
| prGcd | 33377 | 1 | — | 0480-tools-1.js |
| prQ | 33378 | 1 | — | 0480-tools-1.js |
| prQtext | 33379 | 1 | — | 0480-tools-1.js |
| prPoly | 33382 | 9 | — | 0480-tools-1.js |
| prMake | 33392 | 75 | — | 0480-tools-1.js |
| prSteps | 33468 | 1 | — | 0480-tools-1.js |
| prAsk | 33469 | 6 | — | 0480-tools-1.js |
| prAnswer | 33476 | 8 | — | 0480-tools-1.js |
| prParts | 33485 | 7 | — | 0480-tools-1.js |
| prJudge | 33493 | 23 | — | 0480-tools-1.js |
| prHint | 33517 | 11 | — | 0480-tools-1.js |
| prRedo | 33528 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33529 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33530 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33534 | 2 | — | 0480-tools-1.js |
| prIsIT | 33536 | 1 | — | 0480-tools-1.js |
| prSub | 33537 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33538 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33539 | 76 | — | 0480-tools-1.js |
| prAskIT | 33615 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33641 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33653 | 18 | — | 0480-tools-1.js |
| prHintIT | 33672 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33700 | 32 | — | 0480-tools-1.js |
| itGoName | 33848 | 6 | — | 0490-tools-2.js |
| itGo | 33854 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33859 | 23 | — | 0490-tools-2.js |
| openITIndex | 33882 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33896 | 13 | — | 0490-tools-2.js |
| prPrint | 33909 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33919 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34029 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34113 | 1 | — | 0490-tools-2.js |
| cardOf | 34122 | 1 | — | 0490-tools-2.js |
| levelName | 34123 | 1 | — | 0490-tools-2.js |
| openLearn | 34124 | 30 | — | 0490-tools-2.js |
| cardGraph | 34155 | 37 | — | 0490-tools-2.js |
| cardExample | 34196 | 18 | — | 0490-tools-2.js |
| cardSection | 34214 | 1 | — | 0490-tools-2.js |
| symLearned | 34231 | 1 | — | 0490-tools-2.js |
| symDictInto | 34232 | 25 | — | 0490-tools-2.js |
| symExample | 34261 | 7 | — | 0490-tools-2.js |
| symSlider | 34269 | 28 | — | 0490-tools-2.js |
| openSymCard | 34298 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34325 | 33 | — | 0490-tools-2.js |
| openCard | 34359 | 34 | — | 0490-tools-2.js |
| autoArgs | 34394 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34404 | 27 | — | 0490-tools-2.js |
| keyWhere | 34435 | 8 | — | 0490-tools-2.js |
| howShown | 34443 | 1 | — | 0490-tools-2.js |
| howGo | 34444 | 1 | — | 0490-tools-2.js |
| howRow | 34445 | 9 | — | 0490-tools-2.js |
| cardForLine | 34455 | 24 | — | 0490-tools-2.js |
| cardKeys | 34480 | 1 | — | 0490-tools-2.js |
| cardHow | 34485 | 7 | — | 0490-tools-2.js |
| lsE | 34493 | 1 | — | 0490-tools-2.js |
| lsS | 34494 | 1 | — | 0490-tools-2.js |
| ownText | 34496 | 1 | — | 0490-tools-2.js |
| lessonFill | 34507 | 10 | — | 0490-tools-2.js |
| prHow | 34519 | 1 | — | 0490-tools-2.js |
| unitSheet | 34522 | 10 | — | 0490-tools-2.js |
| newestLine | 34535 | 1 | — | 0490-tools-2.js |
| openToolId | 34536 | 1 | — | 0490-tools-2.js |
| open3dTry | 34537 | 7 | — | 0490-tools-2.js |
| needLine | 34544 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34545 | 36 | — | 0490-tools-2.js |
| openAppCard | 34581 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34600 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34605 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34613 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34625 | 8 | — | 0500-lists.js |
| openLists | 34633 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34643 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34710 | 2 | — | 0510-result-actions.js |
| copyActs | 34712 | 1 | — | 0510-result-actions.js |
| valueSheet | 34713 | 6 | — | 0510-result-actions.js |
| resultSheet | 34727 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34740 | 7 | — | 0510-result-actions.js |
| keepResult | 34754 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34928 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35136 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35178 | 1 | — | 0520-settings.js |
| updateChips | 35179 | 12 | — | 0520-settings.js |
| fitBar | 35199 | 6 | — | 0520-settings.js |
| fitEntry | 35224 | 25 | — | 0520-settings.js |
| fieldInSight | 35251 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35261 | 10 | — | 0520-settings.js |
| precisionOther | 35272 | 6 | — | 0520-settings.js |
| cycle | 35278 | 7 | — | 0520-settings.js |
| quickNow | 35289 | 1 | — | 0520-settings.js |
| quickSheet | 35290 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35312 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35334 | 5 | — | 0530-about.js |
| shareApp | 35340 | 6 | — | 0530-about.js |
| sendFeedback | 35348 | 9 | — | 0530-about.js |
| openAbout | 35357 | 51 | — | 0530-about.js |
| loadLicenses | 35409 | 10 | — | 0530-about.js |
| openLicenses | 35419 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35448 | 1 | — | 0540-pro.js |
| proPrompt | 35454 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35491 | 5 | — | 0540-pro.js |
| openTerms | 35499 | 1 | — | 0540-pro.js |
| cautionLine | 35505 | 4 | — | 0540-pro.js |
| joinSentences | 35510 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35515 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35527 | 1 | — | 0540-pro.js |
| PRO_LINE | 35529 | 24 | — | 0540-pro.js |
| PRO_INFO | 35554 | 32 | — | 0540-pro.js |
| proFeatures | 35590 | 7 | — | 0540-pro.js |
| proIco | 35620 | 6 | — | 0540-pro.js |
| freeFeatures | 35627 | 6 | — | 0540-pro.js |
| openPro | 35633 | 7 | — | 0540-pro.js |
| proStrip | 35644 | 18 | — | 0540-pro.js |
| fillPro | 35662 | 78 | — | 0540-pro.js |
| buyPro | 35740 | 4 | — | 0540-pro.js |
| restorePro | 35744 | 5 | — | 0540-pro.js |
| proChanged | 35750 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35766 | 30 | — | 0550-export.js |
| plainNumber | 35801 | 4 | — | 0550-export.js |
| clearHistImport | 35813 | 4 | histImport | 0550-export.js |
| importHistory | 35817 | 6 | histImport | 0550-export.js |
| csvContext | 35838 | 6 | — | 0550-export.js |
| readContext | 35844 | 13 | — | 0550-export.js |
| mapSnapshot | 35857 | 1 | — | 0550-export.js |
| fitFormOk | 35862 | 1 | — | 0550-export.js |
| histArith | 35863 | 1 | — | 0550-export.js |
| histValueOk | 35864 | 1 | — | 0550-export.js |
| saysExact | 35867 | 1 | — | 0550-export.js |
| keptValueOk | 35868 | 1 | — | 0550-export.js |
| histDec | 35876 | 1 | — | 0550-export.js |
| histKindCell | 35884 | 1 | — | 0550-export.js |
| histValueCell | 35892 | 1 | — | 0550-export.js |
| histSolFits | 35895 | 9 | — | 0550-export.js |
| histValueFits | 35907 | 21 | — | 0550-export.js |
| histToolFromFile | 35932 | 15 | — | 0550-export.js |
| exprForm | 35951 | 1 | — | 0550-export.js |
| histKeyExpr | 35952 | 1 | — | 0550-export.js |
| histFromComma | 35954 | 7 | — | 0550-export.js |
| histFromFile | 35965 | 6 | — | 0550-export.js |
| histExprFromFile | 35974 | 4 | — | 0550-export.js |
| histMinute | 35980 | 1 | — | 0550-export.js |
| histFileSame | 35993 | 23 | — | 0550-export.js |
| histAnswerKey | 36019 | 6 | — | 0550-export.js |
| histSameLine | 36028 | 2 | — | 0550-export.js |
| renumberRead | 36034 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36049 | 6 | — | 0550-export.js |
| parseHistoryFile | 36056 | 94 | — | 0550-export.js |
| histCsvKey | 36175 | 1 | — | 0550-export.js |
| readHistoryFile | 36184 | 85 | histPinned | 0550-export.js |
| historyFileText | 36273 | 1 | — | 0550-export.js |
| exportHistory | 36276 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36307 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36312 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36320 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36330 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36336 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36345 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36363 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36393 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36416 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36423 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36460 | 7 | — | 0570-back-pause.js |
| resetKeys | 36471 | 5 | — | 0570-back-pause.js |
| resetSheet | 36476 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36501 | 12 | — | 0570-back-pause.js |
| undoReady | 36515 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36519 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36521 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36524 | 7 | — | 0570-back-pause.js |
| resetAll | 36531 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36561 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36570 | 23 | — | 0570-back-pause.js |
| defsOf | 36593 | 1 | — | 0570-back-pause.js |
| namesGone | 36595 | 10 | — | 0570-back-pause.js |
| putBackLater | 36608 | 7 | — | 0570-back-pause.js |
| lostSheet | 36617 | 10 | — | 0570-back-pause.js |
| resetUndo | 36627 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36688 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36697 | 4 | — | 0570-back-pause.js |
| plainObj | 36701 | 1 | — | 0570-back-pause.js |
| keptInner | 36703 | 1 | — | 0570-back-pause.js |
| nameOk | 36705 | 1 | — | 0570-back-pause.js |
| textOk | 36706 | 1 | — | 0570-back-pause.js |
| defVarOk | 36707 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36708 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36711 | 2 | — | 0570-back-pause.js |
| backupValue | 36714 | 57 | — | 0570-back-pause.js |
| backupCheck | 36774 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36823 | 4 | — | 0570-back-pause.js |
| utf8Size | 36848 | 10 | — | 0570-back-pause.js |
| megabytes | 36858 | 1 | — | 0570-back-pause.js |
| groupedInt | 36859 | 1 | — | 0570-back-pause.js |
| backupOver | 36861 | 35 | — | 0570-back-pause.js |
| backupData | 36897 | 24 | — | 0570-back-pause.js |
| backupExport | 36921 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36958 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36972 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36990 | 13 | — | 0570-back-pause.js |
| backupArrived | 37004 | 7 | — | 0570-back-pause.js |
| backupSheet | 37012 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37042 | 1 | — | 0570-back-pause.js |
| defineEach | 37044 | 13 | — | 0570-back-pause.js |
| backupApply | 37057 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37108 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37109 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37142 | 3 | — | 0580-boot.js |
| activeSkin | 37145 | 1 | — | 0580-boot.js |
| skinFace | 37147 | 6 | — | 0580-boot.js |
| openSettingAt | 37154 | 8 | — | 0580-boot.js |
| openThemes | 37163 | 5 | — | 0580-boot.js |
| closeSkinTip | 37173 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37174 | 21 | skinTip | 0580-boot.js |
| tellBars | 37198 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37208 | 7 | — | 0580-boot.js |
| addKeyHint | 37216 | 4 | — | 0580-boot.js |
| syncKeyHints | 37220 | 6 | — | 0580-boot.js |
| fitKeyHints | 37228 | 13 | — | 0580-boot.js |
| applyTheme | 37242 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37273 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37297 | 19 | — | 0580-boot.js |
| chooseLanguage | 37319 | 5 | — | 0580-boot.js |
| langAutoLabel | 37325 | 5 | — | 0580-boot.js |
| langAutoNote | 37330 | 1 | — | 0580-boot.js |
| setLanguage | 37331 | 25 | — | 0580-boot.js |
| boot | 37380 | 29 | — | 0580-boot.js |
| startupMark | 37414 | 8 | — | 0580-boot.js |
| startEngine | 37422 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
